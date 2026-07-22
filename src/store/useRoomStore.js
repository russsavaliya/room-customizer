import { create } from "zustand";
import { FURNITURE_TYPES } from "../furnitureCatalog";
import { FLOOR_MATERIALS } from "../floorMaterials";
import { ROOM_THEMES } from "../themes";

// Room dimensions in meters. Exported so the Scene, furniture bounds-checking
// (later phases) and camera limits all agree on the same numbers.
export const ROOM_WIDTH = 6;
export const ROOM_DEPTH = 6;
export const ROOM_HEIGHT = 3;

// Shared by the Canvas's initial camera prop (App.jsx) and CameraRig's
// animated fly-back, so both agree on what "home" looks like.
export const DEFAULT_CAMERA_POSITION = [6, 5, 8];
export const DEFAULT_CAMERA_TARGET = [0, 1, 0];

const DEFAULT_WALL_COLOR = "#e8e2d6";
const DEFAULT_FLOOR_MATERIAL = FLOOR_MATERIALS[0]; // wood

function createDefaultWalls() {
  return {
    back: { color: DEFAULT_WALL_COLOR, visible: true },
    left: { color: DEFAULT_WALL_COLOR, visible: true },
    right: { color: DEFAULT_WALL_COLOR, visible: true },
    // Hidden by default so the default camera angle can see into the room
    // instead of staring at the inside of a wall. Still modeled as a real
    // wall in state so per-wall controls don't need a rewrite.
    front: { color: DEFAULT_WALL_COLOR, visible: false },
  };
}

function createDefaultFloor() {
  return {
    materialId: DEFAULT_FLOOR_MATERIAL.id,
    color: DEFAULT_FLOOR_MATERIAL.color,
    roughness: DEFAULT_FLOOR_MATERIAL.roughness,
    metalness: DEFAULT_FLOOR_MATERIAL.metalness,
  };
}

// New furniture spawns near room center, cycling through these offsets so
// clicking the same card repeatedly produces visibly separate items instead
// of a stack at the exact same point - purely a placement default, the user
// can drag items anywhere with TransformControls once Phase 3 lands.
const SPAWN_OFFSETS = [
  [0, 0],
  [1.8, 0],
  [-1.8, 0],
  [0, 1.8],
  [0, -1.8],
  [1.8, 1.8],
  [-1.8, 1.8],
  [1.8, -1.8],
  [-1.8, -1.8],
];

function nextSpawnPosition(existingCount) {
  const [x, z] = SPAWN_OFFSETS[existingCount % SPAWN_OFFSETS.length];
  return [x, 0, z];
}

export const useRoomStore = create((set, get) => ({
  walls: createDefaultWalls(),
  // color/roughness/metalness stand in for an actual texture (none available
  // procedurally) - materialId is null once a custom color overrides a preset,
  // so no preset swatch stays highlighted as "active" over a color it no
  // longer matches.
  floor: createDefaultFloor(),
  ceilingVisible: false,

  // Bumped whenever the camera should animate back to the default framing
  // (theme switch, reset) - CameraRig watches this and lerps toward it.
  cameraResetSignal: 0,

  resetRoom: () =>
    set((state) => ({
      walls: createDefaultWalls(),
      floor: createDefaultFloor(),
      furniture: [],
      selectedId: null,
      activeThemeId: null,
      cameraResetSignal: state.cameraResetSignal + 1,
    })),

  setWallColor: (wallKey, color) =>
    set((state) => ({
      walls: { ...state.walls, [wallKey]: { ...state.walls[wallKey], color } },
    })),

  setFloorMaterial: (materialId) => {
    const preset = FLOOR_MATERIALS.find((entry) => entry.id === materialId);
    if (!preset) return;
    set({
      floor: {
        materialId: preset.id,
        color: preset.color,
        roughness: preset.roughness,
        metalness: preset.metalness,
      },
    });
  },

  setFloorColor: (color) =>
    set((state) => ({ floor: { ...state.floor, color, materialId: null } })),

  // Currently applied theme, purely so the toolbar can highlight which
  // preset (if any) matches the room's current state.
  activeThemeId: null,

  applyTheme: (themeId) => {
    const theme = ROOM_THEMES.find((entry) => entry.id === themeId);
    if (!theme) return;

    const floorPreset = FLOOR_MATERIALS.find((entry) => entry.id === theme.floorMaterialId);

    set((state) => ({
      walls: {
        back: { ...state.walls.back, color: theme.walls.back },
        left: { ...state.walls.left, color: theme.walls.left },
        right: { ...state.walls.right, color: theme.walls.right },
        front: { ...state.walls.front, color: theme.walls.front },
      },
      floor: floorPreset
        ? {
            materialId: floorPreset.id,
            color: floorPreset.color,
            roughness: floorPreset.roughness,
            metalness: floorPreset.metalness,
          }
        : state.floor,
      furniture: theme.furniture.map((item) => ({ ...item, id: crypto.randomUUID() })),
      selectedId: null,
      activeThemeId: theme.id,
      cameraResetSignal: state.cameraResetSignal + 1,
    }));
  },

  // Array of { id, type, position: [x,y,z], rotation: [x,y,z], scale, color }
  furniture: [],

  addFurniture: (type) => {
    const catalogEntry = FURNITURE_TYPES.find((entry) => entry.type === type);
    if (!catalogEntry) return;

    const furniture = get().furniture;
    const newItem = {
      id: crypto.randomUUID(),
      type,
      position: nextSpawnPosition(furniture.length),
      rotation: [0, 0, 0],
      scale: 1,
      color: catalogEntry.defaultColor,
    };

    set({ furniture: [...furniture, newItem] });
  },

  // Currently selected furniture id (null = nothing selected) and which
  // TransformControls gizmo is showing for it.
  selectedId: null,
  transformMode: "translate", // 'translate' | 'rotate'

  selectItem: (id) => set({ selectedId: id }),

  // Releasing a TransformControls drag over the floor can register as a
  // floor click a tick later (R3F's click synthesis and the gizmo's native
  // drag handling don't always agree on where the "up" landed), which would
  // otherwise deselect the item right after moving it. `suppressDeselectUntil`
  // is a short window - opened for the drag's duration plus a brief grace
  // period after mouseup - during which deselect requests are ignored.
  suppressDeselectUntil: 0,
  beginTransform: () => set({ suppressDeselectUntil: Infinity }),
  endTransform: () => set({ suppressDeselectUntil: Date.now() + 300 }),

  deselectItem: () => {
    if (Date.now() < get().suppressDeselectUntil) return;
    set({ selectedId: null });
  },

  setTransformMode: (mode) => set({ transformMode: mode }),

  updateFurniture: (id, patch) =>
    set((state) => ({
      furniture: state.furniture.map((item) => (item.id === id ? { ...item, ...patch } : item)),
    })),

  removeFurniture: (id) =>
    set((state) => ({
      furniture: state.furniture.filter((item) => item.id !== id),
      selectedId: state.selectedId === id ? null : state.selectedId,
    })),

  duplicateFurniture: (id) => {
    const original = get().furniture.find((item) => item.id === id);
    if (!original) return;

    // Offset slightly so the copy is visibly distinct from the original
    // instead of sitting exactly on top of it.
    const clone = {
      ...original,
      id: crypto.randomUUID(),
      position: [original.position[0] + 0.4, original.position[1], original.position[2] + 0.4],
    };

    set((state) => ({
      furniture: [...state.furniture, clone],
      selectedId: clone.id,
    }));
  },
}));

import { motion } from "framer-motion";
import { useRoomStore } from "../store/useRoomStore";
import { FLOOR_MATERIALS } from "../floorMaterials";
import CustomColorSwatch from "./CustomColorSwatch";

const WALL_COLOR_PRESETS = [
  "#f2f0ea", // warm white
  "#e4e2dc", // cool light gray
  "#d9cbb8", // sand
  "#c9a394", // dusty rose accent
  "#a3b7c9", // dusty blue accent
  "#2f333a", // charcoal accent
];

// Only the three visible walls get a control - the front wall exists in
// state (see useRoomStore) but is hidden by default so the camera can see
// into the room, and coloring a wall you can't see would just be confusing.
const WALL_KEYS = [
  { key: "back", label: "Back Wall" },
  { key: "left", label: "Left Wall" },
  { key: "right", label: "Right Wall" },
];

/**
 * Toolbar popover for room-level customization: per-wall color and floor
 * material. Kept separate from the per-item PropertiesPanel, which only
 * deals with whatever furniture piece is currently selected.
 */
export default function RoomPanel() {
  const walls = useRoomStore((state) => state.walls);
  const setWallColor = useRoomStore((state) => state.setWallColor);
  const floor = useRoomStore((state) => state.floor);
  const setFloorMaterial = useRoomStore((state) => state.setFloorMaterial);
  const setFloorColor = useRoomStore((state) => state.setFloorColor);

  return (
    <motion.div
      initial={{ opacity: 0, y: -8 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -8 }}
      transition={{ duration: 0.2, ease: "easeOut" }}
      className="absolute right-0 top-full mt-2 w-80 rounded-2xl border border-white/10 bg-black/80 p-4 shadow-2xl shadow-black/40 backdrop-blur-xl"
    >
      <p className="mb-3 text-xs font-medium text-white/50">Walls</p>
      <div className="flex flex-col gap-3">
        {WALL_KEYS.map(({ key, label }) => (
          <div key={key} className="flex items-center justify-between gap-3">
            <span className="text-xs text-white/70">{label}</span>
            <div className="flex items-center gap-1.5">
              {WALL_COLOR_PRESETS.map((preset) => (
                <button
                  key={preset}
                  type="button"
                  onClick={() => setWallColor(key, preset)}
                  style={{ backgroundColor: preset }}
                  className={`h-5 w-5 rounded-full ring-2 transition-transform hover:scale-110 ${
                    walls[key].color === preset ? "ring-white" : "ring-white/10"
                  }`}
                  aria-label={`Set ${label} color ${preset}`}
                />
              ))}
              <CustomColorSwatch
                value={walls[key].color}
                onChange={(color) => setWallColor(key, color)}
                className="h-5 w-5"
              />
            </div>
          </div>
        ))}
      </div>

      <div className="my-4 h-px bg-white/10" />

      <p className="mb-3 text-xs font-medium text-white/50">Floor</p>
      <div className="grid grid-cols-4 gap-2">
        {FLOOR_MATERIALS.map((material) => (
          <button
            key={material.id}
            type="button"
            onClick={() => setFloorMaterial(material.id)}
            className={`flex flex-col items-center gap-1.5 rounded-lg border px-2 py-2 text-[11px] font-medium transition-colors ${
              floor.materialId === material.id
                ? "border-indigo-400/50 bg-indigo-400/15 text-indigo-200"
                : "border-white/10 bg-white/5 text-white/60 hover:bg-white/10"
            }`}
          >
            <span
              className="h-6 w-6 rounded-full ring-1 ring-white/10"
              style={{ backgroundColor: material.color }}
            />
            {material.label}
          </button>
        ))}
      </div>
      <div className="mt-2 flex items-center justify-between gap-3">
        <span className="text-xs text-white/70">Custom color</span>
        <CustomColorSwatch value={floor.color} onChange={setFloorColor} className="h-5 w-5" />
      </div>
    </motion.div>
  );
}

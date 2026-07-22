// Room theme presets: each one sets wall colors, a floor material, and
// replaces the current furniture with a pre-arranged set. Furniture
// positions/rotations account for each component's local orientation - e.g.
// a bed's headboard sits at local -Z, so rotation [0,0,0] puts the headboard
// against the back wall (world z = -3); rotating 180deg would face it the
// wrong way. See Room.jsx's normal-direction comment for the same convention
// applied to walls.
export const ROOM_THEMES = [
  {
    id: "cozy-bedroom",
    label: "Cozy Bedroom",
    walls: { back: "#c9a394", left: "#eee0cf", right: "#eee0cf", front: "#eee0cf" },
    floorMaterialId: "carpet",
    furniture: [
      { type: "bed", position: [0, 0, -1.9], rotation: [0, 0, 0], scale: 1, color: "#e3c9b3" },
      { type: "lamp", position: [1.3, 0, -2.3], rotation: [0, 0, 0], scale: 1, color: "#f2d9a8" },
      {
        type: "bookshelf",
        position: [-2.8, 0, -0.5],
        rotation: [0, Math.PI / 2, 0],
        scale: 1,
        color: "#6b4a34",
      },
      {
        type: "chair",
        position: [-2.0, 0, 1.0],
        rotation: [0, (Math.PI * 3) / 4, 0],
        scale: 1,
        color: "#8a6a52",
      },
    ],
  },
  {
    id: "modern-living-room",
    label: "Modern Living Room",
    walls: { back: "#2f333a", left: "#e4e2dc", right: "#e4e2dc", front: "#e4e2dc" },
    floorMaterialId: "wood",
    furniture: [
      { type: "tvstand", position: [0, 0, -2.7], rotation: [0, 0, 0], scale: 1, color: "#2b2b2f" },
      { type: "sofa", position: [0, 0, 0.9], rotation: [0, Math.PI, 0], scale: 1, color: "#5c7c93" },
      { type: "table", position: [0, 0, -0.1], rotation: [0, 0, 0], scale: 1, color: "#3d3d3d" },
      {
        type: "chair",
        position: [-1.5, 0, -0.1],
        rotation: [0, Math.PI / 2, 0],
        scale: 1,
        color: "#8a5a50",
      },
      {
        type: "chair",
        position: [1.5, 0, -0.1],
        rotation: [0, -Math.PI / 2, 0],
        scale: 1,
        color: "#8a5a50",
      },
      {
        type: "bookshelf",
        position: [2.8, 0, -1.5],
        rotation: [0, -Math.PI / 2, 0],
        scale: 1,
        color: "#403428",
      },
    ],
  },
  {
    id: "minimalist-office",
    label: "Minimalist Office",
    walls: { back: "#f1f0ec", left: "#f1f0ec", right: "#f1f0ec", front: "#f1f0ec" },
    floorMaterialId: "concrete",
    furniture: [
      { type: "table", position: [-0.5, 0, -2.65], rotation: [0, 0, 0], scale: 1, color: "#c9b28f" },
      { type: "chair", position: [-0.5, 0, -1.9], rotation: [0, Math.PI, 0], scale: 1, color: "#33333a" },
      {
        type: "bookshelf",
        position: [2.8, 0, -1.0],
        rotation: [0, -Math.PI / 2, 0],
        scale: 1,
        color: "#c9c2b3",
      },
      { type: "lamp", position: [0.7, 0, -2.6], rotation: [0, 0, 0], scale: 1, color: "#e8e4da" },
    ],
  },
];

// Plain data catalog - no Three.js/React imports here on purpose. The
// Zustand store needs this for default colors/labels but must stay
// renderer-agnostic; the mapping from `type` to an actual R3F component
// lives separately in Scene/furniture/index.js so the store never has to
// import Three.js.
// ringRadius: rough footprint radius (meters) used only to size the floor
// selection ring in Scene/SelectionOutline.jsx - not a precise bounding box,
// just enough so the glow roughly hugs each item's silhouette.
export const FURNITURE_TYPES = [
  { type: "bed", label: "Bed", defaultColor: "#8fa8c9", ringRadius: 1.1 },
  { type: "sofa", label: "Sofa", defaultColor: "#5c7c93", ringRadius: 0.95 },
  { type: "table", label: "Table", defaultColor: "#a97c50", ringRadius: 0.65 },
  { type: "chair", label: "Chair", defaultColor: "#6b5a4a", ringRadius: 0.32 },
  { type: "bookshelf", label: "Bookshelf", defaultColor: "#7a5636", ringRadius: 0.5 },
  { type: "tvstand", label: "TV Stand", defaultColor: "#33333a", ringRadius: 0.72 },
  { type: "lamp", label: "Lamp", defaultColor: "#e8d9a8", ringRadius: 0.25 },
];

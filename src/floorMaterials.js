// Floor presets - plain data (color + roughness/metalness), no textures since
// none are available procedurally. Roughness/metalness variation is what
// stands in for "wood vs tile vs carpet" per the brief.
export const FLOOR_MATERIALS = [
  { id: "wood", label: "Wood", color: "#8a5a34", roughness: 0.55, metalness: 0.06 },
  { id: "tile", label: "Tile", color: "#d7d2c8", roughness: 0.2, metalness: 0.1 },
  { id: "carpet", label: "Carpet", color: "#6b5d54", roughness: 0.95, metalness: 0 },
  { id: "concrete", label: "Concrete", color: "#9a9a94", roughness: 0.75, metalness: 0.02 },
];

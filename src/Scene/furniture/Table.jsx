const LEG_COLOR = "#241a12";

const LEG_POSITIONS = [
  [-0.54, -0.29],
  [0.54, -0.29],
  [-0.54, 0.29],
  [0.54, 0.29],
];

/**
 * A four-legged table. The tabletop takes the item's color with a slight
 * sheen (low metalness) for a polished-wood look; legs stay a fixed dark
 * wood tone.
 */
export default function Table({ color = "#a97c50" }) {
  return (
    <group>
      {LEG_POSITIONS.map(([x, z]) => (
        <mesh key={`${x}-${z}`} position={[x, 0.36, z]} castShadow>
          <cylinderGeometry args={[0.03, 0.03, 0.72, 12]} />
          <meshStandardMaterial color={LEG_COLOR} roughness={0.6} metalness={0.1} />
        </mesh>
      ))}

      {/* Tabletop */}
      <mesh position={[0, 0.75, 0]} castShadow receiveShadow>
        <boxGeometry args={[1.2, 0.06, 0.7]} />
        <meshStandardMaterial color={color} roughness={0.45} metalness={0.08} />
      </mesh>
    </group>
  );
}

const LEG_COLOR = "#241a12";

const LEG_POSITIONS = [
  [-0.19, -0.19],
  [0.19, -0.19],
  [-0.19, 0.19],
  [0.19, 0.19],
];

/**
 * A simple four-legged chair with a seat and backrest, both carrying the
 * item's chosen color.
 */
export default function Chair({ color = "#6b5a4a" }) {
  return (
    <group>
      {LEG_POSITIONS.map(([x, z]) => (
        <mesh key={`${x}-${z}`} position={[x, 0.225, z]} castShadow>
          <cylinderGeometry args={[0.025, 0.025, 0.45, 12]} />
          <meshStandardMaterial color={LEG_COLOR} roughness={0.6} metalness={0.1} />
        </mesh>
      ))}

      {/* Seat */}
      <mesh position={[0, 0.465, 0]} castShadow receiveShadow>
        <boxGeometry args={[0.42, 0.05, 0.42]} />
        <meshStandardMaterial color={color} roughness={0.8} />
      </mesh>

      {/* Backrest */}
      <mesh position={[0, 0.685, -0.19]} castShadow receiveShadow>
        <boxGeometry args={[0.42, 0.4, 0.05]} />
        <meshStandardMaterial color={color} roughness={0.8} />
      </mesh>
    </group>
  );
}

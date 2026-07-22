const LEG_COLOR = "#2b2119";

const LEG_POSITIONS = [
  [-0.82, -0.32],
  [0.82, -0.32],
  [-0.82, 0.32],
  [0.82, 0.32],
];

/**
 * A three-seat sofa: legs, a seat cushion, a backrest and two armrests, all
 * upholstered in the item's chosen color (fabric-like roughness, no
 * metalness). Origin sits at floor level, centered on the footprint.
 */
export default function Sofa({ color = "#5c7c93" }) {
  return (
    <group>
      {LEG_POSITIONS.map(([x, z]) => (
        <mesh key={`${x}-${z}`} position={[x, 0.03, z]} castShadow>
          <cylinderGeometry args={[0.03, 0.035, 0.06, 12]} />
          <meshStandardMaterial color={LEG_COLOR} roughness={0.5} metalness={0.2} />
        </mesh>
      ))}

      {/* Seat cushion */}
      <mesh position={[0, 0.235, 0]} castShadow receiveShadow>
        <boxGeometry args={[1.8, 0.35, 0.75]} />
        <meshStandardMaterial color={color} roughness={0.95} />
      </mesh>

      {/* Backrest */}
      <mesh position={[0, 0.66, -0.47]} castShadow receiveShadow>
        <boxGeometry args={[1.8, 0.5, 0.2]} />
        <meshStandardMaterial color={color} roughness={0.95} />
      </mesh>

      {/* Armrests */}
      <mesh position={[-0.85, 0.5, -0.05]} castShadow receiveShadow>
        <boxGeometry args={[0.2, 0.5, 1.05]} />
        <meshStandardMaterial color={color} roughness={0.95} />
      </mesh>
      <mesh position={[0.85, 0.5, -0.05]} castShadow receiveShadow>
        <boxGeometry args={[0.2, 0.5, 1.05]} />
        <meshStandardMaterial color={color} roughness={0.95} />
      </mesh>
    </group>
  );
}

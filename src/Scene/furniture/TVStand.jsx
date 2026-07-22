const LEG_COLOR = "#1c1c1f";
const SCREEN_COLOR = "#0a0e14";

const LEG_POSITIONS = [
  [-0.62, -0.15],
  [0.62, -0.15],
  [-0.62, 0.15],
  [0.62, 0.15],
];

/**
 * A low media console with a flat-screen TV standing on top so the piece
 * reads clearly as a "TV stand" rather than a plain box. The cabinet takes
 * the item's color; the screen stays a fixed dark tone with a faint
 * emissive tint suggesting it's powered on.
 */
export default function TVStand({ color = "#33333a" }) {
  return (
    <group>
      {LEG_POSITIONS.map(([x, z]) => (
        <mesh key={`${x}-${z}`} position={[x, 0.06, z]} castShadow>
          <cylinderGeometry args={[0.02, 0.02, 0.12, 8]} />
          <meshStandardMaterial color={LEG_COLOR} roughness={0.4} metalness={0.6} />
        </mesh>
      ))}

      {/* Cabinet */}
      <mesh position={[0, 0.345, 0]} castShadow receiveShadow>
        <boxGeometry args={[1.4, 0.45, 0.4]} />
        <meshStandardMaterial color={color} roughness={0.4} metalness={0.1} />
      </mesh>

      {/* TV bezel */}
      <mesh position={[0, 0.9, -0.1]} castShadow>
        <boxGeometry args={[1.0, 0.58, 0.04]} />
        <meshStandardMaterial color="#111111" roughness={0.5} metalness={0.2} />
      </mesh>

      {/* Screen */}
      <mesh position={[0, 0.9, -0.079]}>
        <planeGeometry args={[0.92, 0.5]} />
        <meshStandardMaterial
          color={SCREEN_COLOR}
          emissive="#1a2a3a"
          emissiveIntensity={0.4}
          roughness={0.2}
          metalness={0.1}
        />
      </mesh>
    </group>
  );
}

const FRAME_COLOR = "#3d2b1f"; // walnut-ish wood, fixed regardless of the item's chosen color
const PILLOW_COLOR = "#f5f1e6";

const LEG_POSITIONS = [
  [-0.72, -0.9],
  [0.72, -0.9],
  [-0.72, 0.9],
  [0.72, 0.9],
];

/**
 * A double bed built from stacked boxes. Origin (0,0,0) sits at floor level,
 * centered on the bed's footprint - PlacedFurniture only positions/rotates/
 * scales the whole group, it never needs to know this component's internal
 * layout.
 *
 * Only the mattress + headboard (the largest visible surfaces) take the
 * item's `color` prop; the frame and legs stay a fixed wood tone since the
 * store only tracks one color per item.
 */
export default function Bed({ color = "#8fa8c9" }) {
  return (
    <group>
      {/* Feet */}
      {LEG_POSITIONS.map(([x, z]) => (
        <mesh key={`${x}-${z}`} position={[x, 0.04, z]} castShadow>
          <cylinderGeometry args={[0.04, 0.04, 0.08, 12]} />
          <meshStandardMaterial color={FRAME_COLOR} roughness={0.6} metalness={0.1} />
        </mesh>
      ))}

      {/* Frame/base */}
      <mesh position={[0, 0.205, 0]} castShadow receiveShadow>
        <boxGeometry args={[1.6, 0.25, 2.0]} />
        <meshStandardMaterial color={FRAME_COLOR} roughness={0.75} metalness={0.05} />
      </mesh>

      {/* Headboard */}
      <mesh position={[0, 0.45, -1.04]} castShadow receiveShadow>
        <boxGeometry args={[1.6, 0.9, 0.08]} />
        <meshStandardMaterial color={color} roughness={0.85} />
      </mesh>

      {/* Mattress + bedding */}
      <mesh position={[0, 0.44, 0]} castShadow receiveShadow>
        <boxGeometry args={[1.52, 0.22, 1.94]} />
        <meshStandardMaterial color={color} roughness={0.95} />
      </mesh>

      {/* Pillows */}
      <mesh position={[-0.38, 0.61, -0.75]} castShadow receiveShadow>
        <boxGeometry args={[0.55, 0.12, 0.38]} />
        <meshStandardMaterial color={PILLOW_COLOR} roughness={0.9} />
      </mesh>
      <mesh position={[0.38, 0.61, -0.75]} castShadow receiveShadow>
        <boxGeometry args={[0.55, 0.12, 0.38]} />
        <meshStandardMaterial color={PILLOW_COLOR} roughness={0.9} />
      </mesh>
    </group>
  );
}

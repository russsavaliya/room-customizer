import * as THREE from "three";

/**
 * A single flat wall panel.
 *
 * Walls are built from PlaneGeometry rather than boxes: a plane is one
 * surface instead of six, so there's no risk of the "outside" faces
 * z-fighting or catching light we don't want. `rotation` is what points the
 * plane's normal into the room (see the placements chosen in Room.jsx) -
 * DoubleSide keeps it visible from both sides so a wrong-way normal never
 * shows up as an invisible wall while we tune positions.
 */
export default function Wall({ position, rotation, size, color, visible = true }) {
  if (!visible) return null;

  return (
    <mesh position={position} rotation={rotation} receiveShadow>
      <planeGeometry args={size} />
      <meshStandardMaterial color={color} roughness={0.9} metalness={0} side={THREE.DoubleSide} />
    </mesh>
  );
}

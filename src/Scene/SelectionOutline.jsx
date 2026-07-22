import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { useRoomStore } from "../store/useRoomStore";
import { FURNITURE_TYPES } from "../furnitureCatalog";

const RING_COLOR = "#6d8cff";

/**
 * Selection highlight. Furniture is built from several separate meshes per
 * item (box + cylinders, etc.), and drei's <Outlines> only works attached to
 * a single mesh's geometry - it can't outline a whole compound group. So
 * instead of an outline, this draws a soft glowing ring on the floor under
 * whichever item is selected: one visual that works identically regardless
 * of how many parts a furniture piece is made of.
 */
export default function SelectionOutline() {
  const furniture = useRoomStore((state) => state.furniture);
  const selectedId = useRoomStore((state) => state.selectedId);
  const groupRef = useRef(null);

  const selectedItem = furniture.find((item) => item.id === selectedId);
  const catalogEntry = selectedItem && FURNITURE_TYPES.find((entry) => entry.type === selectedItem.type);

  useFrame(({ clock }) => {
    if (!groupRef.current) return;
    const pulse = 1 + Math.sin(clock.elapsedTime * 3) * 0.06;
    groupRef.current.scale.setScalar(pulse);
  });

  if (!selectedItem || !catalogEntry) return null;

  const radius = catalogEntry.ringRadius * selectedItem.scale;

  return (
    <group
      ref={groupRef}
      position={[selectedItem.position[0], 0.012, selectedItem.position[2]]}
      rotation={[-Math.PI / 2, 0, 0]}
    >
      <mesh>
        <ringGeometry args={[radius, radius + 0.03, 48]} />
        <meshBasicMaterial color={RING_COLOR} transparent opacity={0.9} toneMapped={false} />
      </mesh>
      <mesh>
        <ringGeometry args={[radius + 0.03, radius + 0.14, 48]} />
        <meshBasicMaterial color={RING_COLOR} transparent opacity={0.22} toneMapped={false} />
      </mesh>
    </group>
  );
}

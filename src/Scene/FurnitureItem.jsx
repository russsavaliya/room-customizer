import { useCallback } from "react";
import { useRoomStore } from "../store/useRoomStore";
import { FURNITURE_COMPONENTS } from "./furniture";

/**
 * One placed furniture item: positions/rotates/scales itself from store
 * data and reports its live Three.js group up to PlacedFurniture (via
 * `registerRef`) so the parent can attach <TransformControls> to whichever
 * item is currently selected.
 *
 * The ref callback is wrapped in useCallback keyed on `item.id` so it keeps
 * the same identity across re-renders of this instance (id never changes
 * for a mounted item) - without that, React would treat every re-render as
 * "ref changed" and re-fire register/unregister on every drag frame while
 * this item is being moved.
 */
export default function FurnitureItem({ item, registerRef }) {
  const selectItem = useRoomStore((state) => state.selectItem);

  const handleRef = useCallback((node) => registerRef(item.id, node), [item.id, registerRef]);

  const Component = FURNITURE_COMPONENTS[item.type];
  if (!Component) return null;

  return (
    <group
      ref={handleRef}
      position={item.position}
      rotation={item.rotation}
      scale={item.scale}
      onClick={(event) => {
        event.stopPropagation();
        selectItem(item.id);
      }}
      onPointerOver={(event) => {
        event.stopPropagation();
        document.body.style.cursor = "pointer";
      }}
      onPointerOut={() => {
        document.body.style.cursor = "auto";
      }}
    >
      <Component color={item.color} />
    </group>
  );
}

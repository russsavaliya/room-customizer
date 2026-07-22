import { useCallback, useState } from "react";
import { TransformControls } from "@react-three/drei";
import { useRoomStore } from "../store/useRoomStore";
import FurnitureItem from "./FurnitureItem";
import SelectionOutline from "./SelectionOutline";

/**
 * Renders every item in the furniture store plus the selection ring and the
 * transform gizmo for whichever one is selected.
 */
export default function PlacedFurniture() {
  const furniture = useRoomStore((state) => state.furniture);
  const selectedId = useRoomStore((state) => state.selectedId);
  const transformMode = useRoomStore((state) => state.transformMode);
  const updateFurniture = useRoomStore((state) => state.updateFurniture);
  const beginTransform = useRoomStore((state) => state.beginTransform);
  const endTransform = useRoomStore((state) => state.endTransform);

  // id -> live Three.js group, populated as each FurnitureItem mounts. This
  // lives in state (not a plain ref) so PlacedFurniture re-renders once a
  // freshly-selected item's group actually exists - that matters right after
  // "duplicate", which selects the new item the instant it's created, before
  // its group has had a chance to mount.
  const [objectMap, setObjectMap] = useState({});

  const registerRef = useCallback((id, node) => {
    setObjectMap((prev) => {
      if (prev[id] === node) return prev;
      const next = { ...prev };
      if (node) next[id] = node;
      else delete next[id];
      return next;
    });
  }, []);

  // Fires continuously while the gizmo is being dragged - mirror the live
  // transform back into the store so the properties panel and the rest of
  // the app stay in sync with what's on screen.
  const handleObjectChange = useCallback(() => {
    const object = objectMap[selectedId];
    if (!object) return;
    updateFurniture(selectedId, {
      position: object.position.toArray(),
      rotation: [object.rotation.x, object.rotation.y, object.rotation.z],
    });
  }, [objectMap, selectedId, updateFurniture]);

  const selectedObject = selectedId ? objectMap[selectedId] : null;

  return (
    <>
      {furniture.map((item) => (
        <FurnitureItem key={item.id} item={item} registerRef={registerRef} />
      ))}

      <SelectionOutline />

      {selectedObject && (
        <TransformControls
          object={selectedObject}
          mode={transformMode}
          size={0.8}
          onObjectChange={handleObjectChange}
          onMouseDown={beginTransform}
          onMouseUp={endTransform}
        />
      )}
    </>
  );
}

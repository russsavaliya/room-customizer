import * as THREE from "three";
import { ROOM_WIDTH, ROOM_DEPTH, ROOM_HEIGHT, useRoomStore } from "../store/useRoomStore";
import Wall from "./Wall";

/**
 * The shell of the room: floor, four walls, and an optional ceiling.
 *
 * Plane normals are controlled entirely through rotation, so here's the
 * convention used for every panel below (all rotations point the front
 * face *into* the room):
 *   - Floor:   rotateX(-90deg)  -> normal points up   (+Y)
 *   - Ceiling: rotateX(+90deg)  -> normal points down (-Y)
 *   - Back wall (z = -depth/2):  no rotation          -> normal points +Z (inward)
 *   - Front wall (z = +depth/2): rotateY(180deg)       -> normal points -Z (inward)
 *   - Left wall (x = -width/2):  rotateY(+90deg)       -> normal points +X (inward)
 *   - Right wall (x = +width/2): rotateY(-90deg)       -> normal points -X (inward)
 */
export default function Room() {
  const walls = useRoomStore((state) => state.walls);
  const floor = useRoomStore((state) => state.floor);
  const ceilingVisible = useRoomStore((state) => state.ceilingVisible);
  const deselectItem = useRoomStore((state) => state.deselectItem);

  return (
    <group>
      {/* Floor - clicking it deselects, since it's the "empty space" of the room */}
      <mesh
        rotation={[-Math.PI / 2, 0, 0]}
        receiveShadow
        onClick={(event) => {
          event.stopPropagation();
          deselectItem();
        }}
      >
        <planeGeometry args={[ROOM_WIDTH, ROOM_DEPTH]} />
        <meshStandardMaterial color={floor.color} roughness={floor.roughness} metalness={floor.metalness} />
      </mesh>

      {/* Ceiling - open by default, toggleable later so the camera never gets trapped looking at a lid */}
      {ceilingVisible && (
        <mesh position={[0, ROOM_HEIGHT, 0]} rotation={[Math.PI / 2, 0, 0]} receiveShadow>
          <planeGeometry args={[ROOM_WIDTH, ROOM_DEPTH]} />
          <meshStandardMaterial color="#f5f5f0" roughness={0.95} side={THREE.DoubleSide} />
        </mesh>
      )}

      <Wall
        visible={walls.back.visible}
        color={walls.back.color}
        position={[0, ROOM_HEIGHT / 2, -ROOM_DEPTH / 2]}
        rotation={[0, 0, 0]}
        size={[ROOM_WIDTH, ROOM_HEIGHT]}
      />
      <Wall
        visible={walls.front.visible}
        color={walls.front.color}
        position={[0, ROOM_HEIGHT / 2, ROOM_DEPTH / 2]}
        rotation={[0, Math.PI, 0]}
        size={[ROOM_WIDTH, ROOM_HEIGHT]}
      />
      <Wall
        visible={walls.left.visible}
        color={walls.left.color}
        position={[-ROOM_WIDTH / 2, ROOM_HEIGHT / 2, 0]}
        rotation={[0, Math.PI / 2, 0]}
        size={[ROOM_DEPTH, ROOM_HEIGHT]}
      />
      <Wall
        visible={walls.right.visible}
        color={walls.right.color}
        position={[ROOM_WIDTH / 2, ROOM_HEIGHT / 2, 0]}
        rotation={[0, -Math.PI / 2, 0]}
        size={[ROOM_DEPTH, ROOM_HEIGHT]}
      />
    </group>
  );
}

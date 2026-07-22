import { ROOM_WIDTH, ROOM_DEPTH } from "../store/useRoomStore";

/**
 * Lighting rig for the room. The directional light's shadow camera is a box
 * (not a perspective frustum), so its left/right/top/bottom bounds must be
 * sized to the room or shadows get clipped/pixelated - padded a little
 * beyond ROOM_WIDTH/ROOM_DEPTH here so shadows don't crop at the walls.
 */
export default function Lights() {
  const shadowBoundsX = ROOM_WIDTH / 2 + 1;
  const shadowBoundsZ = ROOM_DEPTH / 2 + 1;

  return (
    <>
      <ambientLight intensity={0.45} />

      <directionalLight
        castShadow
        position={[5, 8, 4]}
        intensity={1.3}
        shadow-mapSize={[2048, 2048]}
        shadow-camera-near={0.5}
        shadow-camera-far={20}
        shadow-camera-left={-shadowBoundsX}
        shadow-camera-right={shadowBoundsX}
        shadow-camera-top={shadowBoundsZ}
        shadow-camera-bottom={-shadowBoundsZ}
        shadow-bias={-0.0004}
      />

      {/* Cheap sky/ground color bounce so shadowed areas don't read as flat black */}
      <hemisphereLight args={["#dce8ff", "#3a3226", 0.35]} />
    </>
  );
}

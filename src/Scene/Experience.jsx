import { OrbitControls, Environment, ContactShadows } from "@react-three/drei";
import Lights from "./Lights";
import Room from "./Room";
import PlacedFurniture from "./PlacedFurniture";
import CameraRig from "./CameraRig";
import { DEFAULT_CAMERA_TARGET } from "../store/useRoomStore";

/**
 * Everything that lives inside the <Canvas>. Kept separate from App.jsx so
 * the 3D scene graph and the 2D UI chrome (sidebar/toolbar, added in later
 * phases) don't get tangled together.
 */
export default function Experience() {
  return (
    <>
      {/* Flat color background instead of transparent canvas, softened by fog so the
          room doesn't look like it's floating in a void past its open walls/ceiling */}
      <color attach="background" args={["#1a1d24"]} />
      <fog attach="fog" args={["#1a1d24", 14, 28]} />

      <Lights />

      {/* Provides soft image-based reflections/ambient fill on top of the direct lights.
          background={false} keeps the HDRI itself invisible - it only relights the scene. */}
      <Environment preset="apartment" background={false} />

      <Room />
      <PlacedFurniture />

      {/* Soft contact-shadow blobs under furniture - much cheaper than adding
          real shadow casters for every small object, and reads as grounding/AO */}
      <ContactShadows position={[0, 0.005, 0]} opacity={0.55} scale={12} blur={2} far={3} />

      <CameraRig />

      <OrbitControls
        makeDefault
        target={DEFAULT_CAMERA_TARGET}
        enableDamping
        dampingFactor={0.08}
        // Keep the camera from diving under the floor or flipping to a bird's-eye view
        minPolarAngle={0.2}
        maxPolarAngle={Math.PI / 2.15}
        // Keep the camera from zooming through a wall or out into the fog
        minDistance={4}
        maxDistance={14}
      />
    </>
  );
}

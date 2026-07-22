import { Suspense, useRef } from "react";
import { Canvas } from "@react-three/fiber";
import { AnimatePresence } from "framer-motion";
import Experience from "./Scene/Experience";
import Sidebar from "./UI/Sidebar";
import PropertiesPanel from "./UI/PropertiesPanel";
import Toolbar from "./UI/Toolbar";
import LoadingScreen from "./UI/LoadingScreen";
import { useRoomStore, DEFAULT_CAMERA_POSITION } from "./store/useRoomStore";

/**
 * Top-level layout: the 3D <Canvas> plus UI chrome overlaid on top. `shadows`
 * on the Canvas turns on the WebGL renderer's shadow map globally -
 * individual meshes/lights still opt in via castShadow/receiveShadow.
 */
export default function App() {
  const furniture = useRoomStore((state) => state.furniture);
  const selectedId = useRoomStore((state) => state.selectedId);
  const deselectItem = useRoomStore((state) => state.deselectItem);
  const selectedItem = furniture.find((item) => item.id === selectedId) ?? null;

  // Set once the renderer exists (Canvas's onCreated), read later by the
  // Export button which lives outside the Canvas and has no other way to
  // reach the WebGL context.
  const canvasElRef = useRef(null);

  const handleExport = () => {
    const canvasEl = canvasElRef.current;
    if (!canvasEl) return;
    const link = document.createElement("a");
    link.href = canvasEl.toDataURL("image/png");
    link.download = `room-design-${Date.now()}.png`;
    link.click();
  };

  return (
    <div className="relative h-screen w-screen bg-[#0b0d12]">
      <Canvas
        shadows
        camera={{ position: DEFAULT_CAMERA_POSITION, fov: 45, near: 0.1, far: 100 }}
        // preserveDrawingBuffer keeps the last-rendered frame in the WebGL
        // buffer after compositing - without it, toDataURL() can capture a
        // blank frame since the browser is free to clear the buffer right
        // after it's drawn to the screen.
        gl={{ antialias: true, preserveDrawingBuffer: true }}
        onCreated={(state) => {
          canvasElRef.current = state.gl.domElement;
        }}
        // Fires when a click hits no object at all (e.g. through the open
        // front wall/ceiling) - the floor mesh itself handles its own click
        // in Room.jsx since a floor click *does* hit an object.
        onPointerMissed={() => deselectItem()}
      >
        <Suspense fallback={null}>
          <Experience />
        </Suspense>
      </Canvas>

      <Toolbar onExport={handleExport} />

      <Sidebar />

      <AnimatePresence>{selectedItem && <PropertiesPanel item={selectedItem} />}</AnimatePresence>

      <LoadingScreen />
    </div>
  );
}

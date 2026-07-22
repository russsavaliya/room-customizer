import { useProgress } from "@react-three/drei";
import { motion, AnimatePresence } from "framer-motion";

/**
 * Full-screen loading overlay shown while the scene's suspended resources
 * (currently just the Environment HDRI) are still fetching. `useProgress`
 * reads Three.js's shared default LoadingManager, so this works without any
 * manual wiring to whatever ends up using useLoader/Suspense in the scene.
 */
export default function LoadingScreen() {
  const { active, progress } = useProgress();

  return (
    <AnimatePresence>
      {active && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.5, ease: "easeInOut" }}
          className="fixed inset-0 z-50 flex flex-col items-center justify-center gap-4 bg-[#0b0d12]"
        >
          <div className="relative h-14 w-14">
            <div className="absolute inset-0 rounded-full border-2 border-white/10" />
            <motion.div
              className="absolute inset-0 rounded-full border-2 border-transparent border-t-indigo-400"
              animate={{ rotate: 360 }}
              transition={{ duration: 0.9, repeat: Infinity, ease: "linear" }}
            />
          </div>
          <p className="text-xs font-medium tracking-wide text-white/50">
            Loading room… {Math.round(progress)}%
          </p>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

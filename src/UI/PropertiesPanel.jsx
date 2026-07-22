import { motion } from "framer-motion";
import { useRoomStore } from "../store/useRoomStore";
import { FURNITURE_TYPES } from "../furnitureCatalog";
import { MoveIcon, RotateIcon, DuplicateIcon, DeleteIcon, CloseIcon } from "./icons";
import CustomColorSwatch from "./CustomColorSwatch";

// Curated swatches instead of a default browser color input - the native
// picker is still available (see the conic-gradient swatch below) but stays
// tucked behind our own styling.
const COLOR_PRESETS = [
  "#8fa8c9",
  "#c97c6d",
  "#5c7c93",
  "#a97c50",
  "#3d3d3d",
  "#e8d9a8",
  "#6b8f71",
  "#8a5a7c",
  "#d9c2a6",
  "#2c2c30",
];

/**
 * Floating properties panel for the selected furniture item. Mounted/
 * unmounted by App.jsx based on selection, so the enter/exit transitions
 * here are driven by the parent's <AnimatePresence>.
 */
export default function PropertiesPanel({ item }) {
  const updateFurniture = useRoomStore((state) => state.updateFurniture);
  const removeFurniture = useRoomStore((state) => state.removeFurniture);
  const duplicateFurniture = useRoomStore((state) => state.duplicateFurniture);
  const deselectItem = useRoomStore((state) => state.deselectItem);
  const transformMode = useRoomStore((state) => state.transformMode);
  const setTransformMode = useRoomStore((state) => state.setTransformMode);

  const label = FURNITURE_TYPES.find((entry) => entry.type === item.type)?.label ?? item.type;

  return (
    <motion.aside
      initial={{ opacity: 0, scale: 0.96, y: 12 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.96, y: 12 }}
      transition={{ duration: 0.25, ease: "easeOut" }}
      className="fixed inset-x-0 bottom-0 z-30 max-h-[75vh] w-full overflow-y-auto rounded-t-2xl border-t border-white/10 bg-[#101218]/95 shadow-2xl shadow-black/40 backdrop-blur-xl md:inset-x-auto md:bottom-auto md:right-4 md:top-20 md:z-10 md:max-h-none md:w-72 md:rounded-2xl md:border md:bg-black/40"
    >
      <div className="flex items-center justify-between border-b border-white/10 px-5 py-4">
        <h2 className="text-sm font-semibold tracking-wide text-white">{label}</h2>
        <button
          type="button"
          onClick={deselectItem}
          className="rounded-lg p-1 text-white/50 transition-colors hover:bg-white/10 hover:text-white"
          aria-label="Deselect"
        >
          <CloseIcon className="h-4 w-4" />
        </button>
      </div>

      <div className="flex flex-col gap-5 p-5">
        <div>
          <p className="mb-2 text-xs font-medium text-white/50">Gizmo</p>
          <div className="grid grid-cols-2 gap-2">
            <button
              type="button"
              onClick={() => setTransformMode("translate")}
              className={`flex items-center justify-center gap-2 rounded-lg border px-3 py-2 text-xs font-medium transition-colors ${
                transformMode === "translate"
                  ? "border-indigo-400/50 bg-indigo-400/15 text-indigo-200"
                  : "border-white/10 bg-white/5 text-white/60 hover:bg-white/10"
              }`}
            >
              <MoveIcon className="h-4 w-4" /> Move
            </button>
            <button
              type="button"
              onClick={() => setTransformMode("rotate")}
              className={`flex items-center justify-center gap-2 rounded-lg border px-3 py-2 text-xs font-medium transition-colors ${
                transformMode === "rotate"
                  ? "border-indigo-400/50 bg-indigo-400/15 text-indigo-200"
                  : "border-white/10 bg-white/5 text-white/60 hover:bg-white/10"
              }`}
            >
              <RotateIcon className="h-4 w-4" /> Rotate
            </button>
          </div>
        </div>

        <div>
          <div className="mb-2 flex items-center justify-between">
            <p className="text-xs font-medium text-white/50">Scale</p>
            <span className="text-xs text-white/40">{item.scale.toFixed(2)}x</span>
          </div>
          <input
            type="range"
            min={0.5}
            max={2}
            step={0.05}
            value={item.scale}
            onChange={(event) => updateFurniture(item.id, { scale: parseFloat(event.target.value) })}
            className="h-1.5 w-full cursor-pointer appearance-none rounded-full bg-white/10 accent-indigo-400"
          />
        </div>

        <div>
          <p className="mb-2 text-xs font-medium text-white/50">Color</p>
          <div className="grid grid-cols-6 gap-2">
            {COLOR_PRESETS.map((preset) => (
              <button
                key={preset}
                type="button"
                onClick={() => updateFurniture(item.id, { color: preset })}
                style={{ backgroundColor: preset }}
                className={`h-7 w-7 rounded-full ring-2 transition-transform hover:scale-110 ${
                  item.color === preset ? "ring-white" : "ring-white/10"
                }`}
                aria-label={`Set color ${preset}`}
              />
            ))}
            <CustomColorSwatch
              value={item.color}
              onChange={(color) => updateFurniture(item.id, { color })}
            />
          </div>
        </div>

        <div className="grid grid-cols-2 gap-2 pt-1">
          <button
            type="button"
            onClick={() => duplicateFurniture(item.id)}
            className="flex items-center justify-center gap-2 rounded-lg border border-white/10 bg-white/5 px-3 py-2 text-xs font-medium text-white/80 transition-colors hover:bg-white/10 hover:text-white"
          >
            <DuplicateIcon className="h-4 w-4" /> Duplicate
          </button>
          <button
            type="button"
            onClick={() => removeFurniture(item.id)}
            className="flex items-center justify-center gap-2 rounded-lg border border-red-400/20 bg-red-500/10 px-3 py-2 text-xs font-medium text-red-300 transition-colors hover:bg-red-500/20 hover:text-red-200"
          >
            <DeleteIcon className="h-4 w-4" /> Delete
          </button>
        </div>
      </div>
    </motion.aside>
  );
}

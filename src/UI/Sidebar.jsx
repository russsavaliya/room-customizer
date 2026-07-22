import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FURNITURE_TYPES } from "../furnitureCatalog";
import { FURNITURE_ICONS, SofaIcon } from "./furnitureIcons";
import { CloseIcon } from "./icons";
import { useRoomStore } from "../store/useRoomStore";

function FurnitureGrid({ onSelect }) {
  return (
    <div className="grid grid-cols-2 gap-3 overflow-y-auto p-4">
      {FURNITURE_TYPES.map(({ type, label }) => {
        const Icon = FURNITURE_ICONS[type];
        return (
          <motion.button
            key={type}
            type="button"
            onClick={() => onSelect(type)}
            whileHover={{ scale: 1.05, y: -2 }}
            whileTap={{ scale: 0.96 }}
            transition={{ type: "spring", stiffness: 400, damping: 20 }}
            className="flex flex-col items-center gap-2 rounded-xl border border-white/10 bg-white/5 p-3 text-white/80 shadow-black/20 transition-colors hover:border-white/20 hover:bg-white/10 hover:text-white hover:shadow-lg"
          >
            <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-indigo-400/10 text-indigo-300">
              <Icon className="h-5 w-5" />
            </span>
            <span className="text-xs font-medium">{label}</span>
          </motion.button>
        );
      })}
    </div>
  );
}

/**
 * Furniture library. Desktop keeps the fixed left panel from earlier phases;
 * below the `md` breakpoint that panel is hidden and replaced with a FAB +
 * bottom drawer instead, since there isn't room for a permanent side column
 * on a phone-sized viewport.
 */
export default function Sidebar() {
  const addFurniture = useRoomStore((state) => state.addFurniture);
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleSelect = (type) => {
    addFurniture(type);
    setMobileOpen(false);
  };

  return (
    <>
      <motion.aside
        initial={{ x: -32, opacity: 0 }}
        animate={{ x: 0, opacity: 1 }}
        transition={{ duration: 0.45, ease: "easeOut" }}
        className="absolute left-4 top-20 bottom-4 z-10 hidden w-72 flex-col overflow-hidden rounded-2xl border border-white/10 bg-black/40 shadow-2xl shadow-black/40 backdrop-blur-xl md:flex"
      >
        <div className="border-b border-white/10 px-5 py-4">
          <h2 className="text-sm font-semibold tracking-wide text-white">Furniture</h2>
          <p className="mt-0.5 text-xs text-white/45">Click an item to add it to the room</p>
        </div>
        <FurnitureGrid onSelect={handleSelect} />
      </motion.aside>

      <button
        type="button"
        onClick={() => setMobileOpen(true)}
        className="fixed bottom-4 left-4 z-20 flex h-12 w-12 items-center justify-center rounded-full border border-white/10 bg-black/60 text-white shadow-2xl backdrop-blur-xl md:hidden"
        aria-label="Open furniture library"
      >
        <SofaIcon className="h-5 w-5" />
      </button>

      <AnimatePresence>
        {mobileOpen && (
          <div className="md:hidden">
            <motion.div
              key="backdrop"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-30 bg-black/60"
              onClick={() => setMobileOpen(false)}
            />
            <motion.div
              key="drawer"
              initial={{ y: "100%" }}
              animate={{ y: 0 }}
              exit={{ y: "100%" }}
              transition={{ duration: 0.3, ease: "easeOut" }}
              className="fixed inset-x-0 bottom-0 z-30 flex max-h-[70vh] flex-col rounded-t-2xl border-t border-white/10 bg-[#101218]/95 backdrop-blur-xl"
            >
              <div className="flex items-center justify-between border-b border-white/10 px-5 py-4">
                <div>
                  <h2 className="text-sm font-semibold text-white">Furniture</h2>
                  <p className="text-xs text-white/45">Tap an item to add it</p>
                </div>
                <button
                  type="button"
                  onClick={() => setMobileOpen(false)}
                  className="rounded-lg p-1 text-white/50 transition-colors hover:bg-white/10 hover:text-white"
                  aria-label="Close furniture library"
                >
                  <CloseIcon className="h-4 w-4" />
                </button>
              </div>
              <FurnitureGrid onSelect={handleSelect} />
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </>
  );
}

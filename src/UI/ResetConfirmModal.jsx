import { motion } from "framer-motion";

/**
 * Centered confirmation modal for the destructive "Reset Room" action -
 * clears every placed item and all customization, so it gets a real
 * confirm step instead of firing immediately on click.
 */
export default function ResetConfirmModal({ onConfirm, onCancel }) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.15 }}
      className="fixed inset-0 z-40 flex items-center justify-center bg-black/60 backdrop-blur-sm"
      onClick={onCancel}
    >
      <motion.div
        initial={{ opacity: 0, scale: 0.95, y: 8 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.95, y: 8 }}
        transition={{ duration: 0.2, ease: "easeOut" }}
        onClick={(event) => event.stopPropagation()}
        className="w-80 rounded-2xl border border-white/10 bg-[#14161c] p-5 shadow-2xl"
      >
        <h3 className="text-sm font-semibold text-white">Reset room?</h3>
        <p className="mt-1.5 text-xs leading-relaxed text-white/60">
          This clears every piece of furniture and restores the default walls and floor. This
          can't be undone.
        </p>
        <div className="mt-4 flex justify-end gap-2">
          <button
            type="button"
            onClick={onCancel}
            className="rounded-lg border border-white/10 bg-white/5 px-3 py-2 text-xs font-medium text-white/70 transition-colors hover:bg-white/10 hover:text-white"
          >
            Cancel
          </button>
          <button
            type="button"
            onClick={onConfirm}
            className="rounded-lg bg-red-500/90 px-3 py-2 text-xs font-medium text-white transition-colors hover:bg-red-500"
          >
            Reset Room
          </button>
        </div>
      </motion.div>
    </motion.div>
  );
}

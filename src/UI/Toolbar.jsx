import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useRoomStore } from "../store/useRoomStore";
import { ROOM_THEMES } from "../themes";
import {
  ChevronDownIcon,
  PaletteIcon,
  LayoutIcon,
  DownloadIcon,
  ResetIcon,
  MusicIcon,
  MusicOffIcon,
} from "./icons";
import RoomPanel from "./RoomPanel";
import ResetConfirmModal from "./ResetConfirmModal";
import { toggleAmbientSound } from "../audio/ambientSound";

const toolbarButtonClass = (active) =>
  `flex items-center gap-2 rounded-lg border px-2.5 py-2 text-xs font-medium transition-colors ${
    active
      ? "border-indigo-400/50 bg-indigo-400/15 text-indigo-200"
      : "border-white/10 bg-white/5 text-white/80 hover:bg-white/10 hover:text-white"
  }`;

/**
 * Top toolbar: app title, room theme presets, wall/floor customization,
 * ambient sound toggle, screenshot export, and reset. Button labels collapse
 * to icon-only below the `sm` breakpoint so the bar fits on a phone screen.
 */
export default function Toolbar({ onExport }) {
  const activeThemeId = useRoomStore((state) => state.activeThemeId);
  const applyTheme = useRoomStore((state) => state.applyTheme);
  const resetRoom = useRoomStore((state) => state.resetRoom);

  const [themeMenuOpen, setThemeMenuOpen] = useState(false);
  const [roomPanelOpen, setRoomPanelOpen] = useState(false);
  const [resetConfirmOpen, setResetConfirmOpen] = useState(false);
  const [musicOn, setMusicOn] = useState(false);
  const [exportToastVisible, setExportToastVisible] = useState(false);
  const containerRef = useRef(null);

  const activeTheme = ROOM_THEMES.find((theme) => theme.id === activeThemeId);

  // Close either popover on an outside click, like any standard menu/dropdown.
  useEffect(() => {
    function handlePointerDown(event) {
      if (containerRef.current && !containerRef.current.contains(event.target)) {
        setThemeMenuOpen(false);
        setRoomPanelOpen(false);
      }
    }
    document.addEventListener("pointerdown", handlePointerDown);
    return () => document.removeEventListener("pointerdown", handlePointerDown);
  }, []);

  const handleExportClick = () => {
    onExport();
    setExportToastVisible(true);
    setTimeout(() => setExportToastVisible(false), 2000);
  };

  return (
    <>
      <motion.header
        initial={{ y: -24, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.4, ease: "easeOut" }}
        className="absolute inset-x-4 top-4 z-20 flex h-14 items-center justify-between gap-2 rounded-2xl border border-white/10 bg-black/40 px-3 shadow-2xl shadow-black/40 backdrop-blur-xl sm:px-4"
      >
        <span className="hidden shrink-0 text-sm font-semibold tracking-wide text-white sm:inline">
          Room Customizer
        </span>

        <div
          ref={containerRef}
          className="flex flex-1 items-center justify-end gap-1.5 overflow-x-auto sm:flex-none sm:gap-2"
        >
          <div className="relative shrink-0">
            <button
              type="button"
              onClick={() => {
                setThemeMenuOpen((open) => !open);
                setRoomPanelOpen(false);
              }}
              className={toolbarButtonClass(themeMenuOpen)}
            >
              <LayoutIcon className="h-4 w-4" />
              <span className="hidden sm:inline">{activeTheme ? activeTheme.label : "Room Theme"}</span>
              <ChevronDownIcon className="h-3.5 w-3.5" />
            </button>

            <AnimatePresence>
              {themeMenuOpen && (
                <motion.div
                  initial={{ opacity: 0, y: -8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.2, ease: "easeOut" }}
                  className="absolute right-0 top-full mt-2 w-64 rounded-2xl border border-white/10 bg-black/80 p-2 shadow-2xl shadow-black/40 backdrop-blur-xl"
                >
                  {ROOM_THEMES.map((theme) => (
                    <button
                      key={theme.id}
                      type="button"
                      onClick={() => {
                        applyTheme(theme.id);
                        setThemeMenuOpen(false);
                      }}
                      className={`flex w-full items-center gap-3 rounded-lg px-3 py-2 text-left text-xs font-medium transition-colors ${
                        activeThemeId === theme.id
                          ? "bg-indigo-400/15 text-indigo-200"
                          : "text-white/70 hover:bg-white/10 hover:text-white"
                      }`}
                    >
                      <span
                        className="h-4 w-4 shrink-0 rounded-full ring-1 ring-white/20"
                        style={{ backgroundColor: theme.walls.back }}
                      />
                      {theme.label}
                    </button>
                  ))}
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          <div className="relative shrink-0">
            <button
              type="button"
              onClick={() => {
                setRoomPanelOpen((open) => !open);
                setThemeMenuOpen(false);
              }}
              className={toolbarButtonClass(roomPanelOpen)}
            >
              <PaletteIcon className="h-4 w-4" />
              <span className="hidden sm:inline">Room</span>
              <ChevronDownIcon className="h-3.5 w-3.5" />
            </button>

            <AnimatePresence>{roomPanelOpen && <RoomPanel />}</AnimatePresence>
          </div>

          <button
            type="button"
            onClick={() => setMusicOn(toggleAmbientSound())}
            className={`shrink-0 ${toolbarButtonClass(musicOn)}`}
            aria-label={musicOn ? "Mute ambient music" : "Play ambient music"}
          >
            {musicOn ? <MusicIcon className="h-4 w-4" /> : <MusicOffIcon className="h-4 w-4" />}
          </button>

          <button
            type="button"
            onClick={handleExportClick}
            className={`shrink-0 ${toolbarButtonClass(false)}`}
          >
            <DownloadIcon className="h-4 w-4" />
            <span className="hidden sm:inline">Export</span>
          </button>

          <button
            type="button"
            onClick={() => setResetConfirmOpen(true)}
            className="shrink-0 flex items-center gap-2 rounded-lg border border-red-400/20 bg-red-500/10 px-2.5 py-2 text-xs font-medium text-red-300 transition-colors hover:bg-red-500/20 hover:text-red-200"
          >
            <ResetIcon className="h-4 w-4" />
            <span className="hidden sm:inline">Reset</span>
          </button>
        </div>
      </motion.header>

      <AnimatePresence>
        {exportToastVisible && (
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 12 }}
            transition={{ duration: 0.2 }}
            className="fixed bottom-6 left-1/2 z-40 -translate-x-1/2 rounded-full border border-white/10 bg-black/80 px-4 py-2 text-xs text-white shadow-2xl backdrop-blur-xl"
          >
            Screenshot saved
          </motion.div>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {resetConfirmOpen && (
          <ResetConfirmModal
            onCancel={() => setResetConfirmOpen(false)}
            onConfirm={() => {
              resetRoom();
              setResetConfirmOpen(false);
            }}
          />
        )}
      </AnimatePresence>
    </>
  );
}

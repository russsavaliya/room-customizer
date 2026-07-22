// Native <input type="color"> hidden underneath our own swatch styling -
// keeps a full color picker available (for anything a preset palette
// doesn't cover) without ever showing the browser's default color input UI.
// Shared by PropertiesPanel (furniture color) and RoomPanel (wall/floor color).
export default function CustomColorSwatch({ value, onChange, className = "h-7 w-7" }) {
  return (
    <label
      className={`relative ${className} cursor-pointer overflow-hidden rounded-full ring-2 ring-white/10 transition-transform hover:scale-110`}
    >
      <span
        className="absolute inset-0"
        style={{
          background:
            "conic-gradient(from 90deg, #f43f5e, #f59e0b, #84cc16, #06b6d4, #6366f1, #d946ef, #f43f5e)",
        }}
      />
      <input
        type="color"
        value={value}
        onChange={(event) => onChange(event.target.value)}
        className="absolute inset-0 h-full w-full cursor-pointer opacity-0"
      />
    </label>
  );
}

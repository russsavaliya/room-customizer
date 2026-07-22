// Same hand-drawn line-icon approach as furnitureIcons.jsx, just for the
// properties panel's action buttons instead of the furniture library.
const strokeProps = {
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.5,
  strokeLinecap: "round",
  strokeLinejoin: "round",
};

export function MoveIcon(props) {
  return (
    <svg viewBox="0 0 24 24" {...props}>
      <path {...strokeProps} d="M12 2v20M2 12h20" />
      <path {...strokeProps} d="M12 2l-3 3M12 2l3 3M12 22l-3-3M12 22l3-3M2 12l3-3M2 12l3 3M22 12l-3-3M22 12l-3 3" />
    </svg>
  );
}

export function RotateIcon(props) {
  return (
    <svg viewBox="0 0 24 24" {...props}>
      <path {...strokeProps} d="M4 12a8 8 0 1 1 3 6.2" />
      <path {...strokeProps} d="M4 17v-4h4" />
    </svg>
  );
}

export function DuplicateIcon(props) {
  return (
    <svg viewBox="0 0 24 24" {...props}>
      <path {...strokeProps} d="M8 8h11v11H8z" />
      <path {...strokeProps} d="M5 16V5h11" />
    </svg>
  );
}

export function DeleteIcon(props) {
  return (
    <svg viewBox="0 0 24 24" {...props}>
      <path {...strokeProps} d="M4 7h16" />
      <path {...strokeProps} d="M9 7V4h6v3M6 7l1 13h10l1-13" />
      <path {...strokeProps} d="M10 11v6M14 11v6" />
    </svg>
  );
}

export function CloseIcon(props) {
  return (
    <svg viewBox="0 0 24 24" {...props}>
      <path {...strokeProps} d="M5 5l14 14M19 5L5 19" />
    </svg>
  );
}

export function ChevronDownIcon(props) {
  return (
    <svg viewBox="0 0 24 24" {...props}>
      <path {...strokeProps} d="M5 8l7 8 7-8" />
    </svg>
  );
}

export function PaletteIcon(props) {
  return (
    <svg viewBox="0 0 24 24" {...props}>
      <path
        {...strokeProps}
        d="M12 3a9 8 0 1 0 0 16c1 0 1.5-.5 1.5-1.3 0-.4-.2-.7-.4-1-.2-.3-.4-.6-.4-1 0-.8.6-1.4 1.4-1.4H16a4 4 0 0 0 4-4c0-4-3.6-7.3-8-7.3z"
      />
      <circle cx="7.5" cy="10.5" r="1" fill="currentColor" stroke="none" />
      <circle cx="10.5" cy="7" r="1" fill="currentColor" stroke="none" />
      <circle cx="14.5" cy="7.5" r="1" fill="currentColor" stroke="none" />
    </svg>
  );
}

export function LayoutIcon(props) {
  return (
    <svg viewBox="0 0 24 24" {...props}>
      <path {...strokeProps} d="M4 5h16v14H4z" />
      <path {...strokeProps} d="M4 10h16" />
      <path {...strokeProps} d="M9 10v9" />
    </svg>
  );
}

export function DownloadIcon(props) {
  return (
    <svg viewBox="0 0 24 24" {...props}>
      <path {...strokeProps} d="M12 3v13" />
      <path {...strokeProps} d="M7 11l5 5 5-5" />
      <path {...strokeProps} d="M4 19h16" />
    </svg>
  );
}

export function ResetIcon(props) {
  return (
    <svg viewBox="0 0 24 24" {...props}>
      <path {...strokeProps} d="M4 4v6h6" />
      <path {...strokeProps} d="M4.5 13a8 8 0 1 0 2.3-7.5L4 10" />
    </svg>
  );
}

export function MusicIcon(props) {
  return (
    <svg viewBox="0 0 24 24" {...props}>
      <path {...strokeProps} d="M9 18V5l11-2v13" />
      <circle cx="6" cy="18" r="3" {...strokeProps} />
      <circle cx="17" cy="16" r="3" {...strokeProps} />
    </svg>
  );
}

export function MusicOffIcon(props) {
  return (
    <svg viewBox="0 0 24 24" {...props}>
      <path {...strokeProps} d="M9 18V5l11-2v13" />
      <circle cx="6" cy="18" r="3" {...strokeProps} />
      <circle cx="17" cy="16" r="3" {...strokeProps} />
      <path {...strokeProps} d="M3 3l18 18" />
    </svg>
  );
}

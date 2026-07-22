// Minimal line-art icons for the furniture library cards. Hand-drawn (no
// icon package) since these just need to be quick, recognizable silhouettes
// that inherit the card's text color via `currentColor`.
const strokeProps = {
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.5,
  strokeLinecap: "round",
  strokeLinejoin: "round",
};

export function BedIcon(props) {
  return (
    <svg viewBox="0 0 24 24" {...props}>
      <path {...strokeProps} d="M3 18v-6a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v6" />
      <path {...strokeProps} d="M3 18v2M21 18v2" />
      <path {...strokeProps} d="M5 10V7a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v3" />
      <path {...strokeProps} d="M5 13h5v-2.5a1.5 1.5 0 0 0-1.5-1.5H6.5A1.5 1.5 0 0 0 5 10.5z" />
    </svg>
  );
}

export function SofaIcon(props) {
  return (
    <svg viewBox="0 0 24 24" {...props}>
      <path {...strokeProps} d="M5 12V9a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v3" />
      <path {...strokeProps} d="M4 12h16v4a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1z" />
      <path {...strokeProps} d="M4 12a1.5 1.5 0 0 0-1.5 1.5V16M20 12a1.5 1.5 0 0 1 1.5 1.5V16" />
      <path {...strokeProps} d="M5 17v2M19 17v2" />
    </svg>
  );
}

export function TableIcon(props) {
  return (
    <svg viewBox="0 0 24 24" {...props}>
      <path {...strokeProps} d="M3 8h18v3H3z" />
      <path {...strokeProps} d="M5 11v7M19 11v7" />
    </svg>
  );
}

export function ChairIcon(props) {
  return (
    <svg viewBox="0 0 24 24" {...props}>
      <path {...strokeProps} d="M7 4v7M7 4h9" />
      <path {...strokeProps} d="M7 11h9V4" />
      <path {...strokeProps} d="M6 11h11v4H6z" />
      <path {...strokeProps} d="M7 15v5M16 15v5" />
    </svg>
  );
}

export function BookshelfIcon(props) {
  return (
    <svg viewBox="0 0 24 24" {...props}>
      <path {...strokeProps} d="M4 3h16v18H4z" />
      <path {...strokeProps} d="M4 9h16M4 15h16" />
      <path {...strokeProps} d="M7 5v4M9.5 5v4M13 5v4M17 5v4" />
    </svg>
  );
}

export function TVStandIcon(props) {
  return (
    <svg viewBox="0 0 24 24" {...props}>
      <path {...strokeProps} d="M4 4h16v10H4z" />
      <path {...strokeProps} d="M3 16h18v4H3z" />
      <path {...strokeProps} d="M8 20v-1M16 20v-1" />
    </svg>
  );
}

export function LampIcon(props) {
  return (
    <svg viewBox="0 0 24 24" {...props}>
      <path {...strokeProps} d="M9 3h6l2 5H7z" />
      <path {...strokeProps} d="M12 8v11" />
      <path {...strokeProps} d="M8 21h8" />
    </svg>
  );
}

export const FURNITURE_ICONS = {
  bed: BedIcon,
  sofa: SofaIcon,
  table: TableIcon,
  chair: ChairIcon,
  bookshelf: BookshelfIcon,
  tvstand: TVStandIcon,
  lamp: LampIcon,
};

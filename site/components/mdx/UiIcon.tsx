/**
 * `<UiIcon name="…" />` — a small inline icon for naming a control that has no text label,
 * drawn to match the real control (not a look-alike Unicode character). Inline SVG in
 * `currentColor`, 1em, so it follows the surrounding text in both themes and inside bold.
 *
 *   safari-menu — Safari's page menu button next to the address on iPhone (iOS 26+): three
 *                 left-aligned lines, the last one shorter. Traced from a simulator capture
 *                 (iPhone 18 Pro, iOS 27.2). Not ☰ (U+2630), whose lines are all equal.
 */
const ICONS: Record<string, { label: string; svg: React.ReactNode }> = {
  'safari-menu': {
    label: 'Safari menu button',
    svg: (
      <g stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" fill="none">
        <path d="M3.5 6.5h13" />
        <path d="M3.5 10.5h13" />
        <path d="M3.5 14.5h8.5" />
      </g>
    ),
  },
};

export function UiIcon({ name }: { name: string }) {
  const icon = ICONS[name];
  if (!icon) return null;
  return (
    <svg
      className="ym-ui-icon"
      viewBox="0 0 20 20"
      width="1.15em"
      height="1.15em"
      role="img"
      aria-label={icon.label}
    >
      <title>{icon.label}</title>
      {icon.svg}
    </svg>
  );
}

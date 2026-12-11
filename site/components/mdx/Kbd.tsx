import type { HTMLAttributes } from 'react';

/**
 * `<Kbd>` key cap for MDX — the "Shortcut Icons" key caps from the Yarmill GUI
 * Library 1.5 (Figma node 4069:5811), bordered variant.
 *
 * Text keys (K, Ctrl, Delete, Win…) render as mono uppercase text. Symbol keys
 * render the library's own 12px glyph SVG (public/images/kbd/*.svg) as a CSS
 * mask, so the glyph takes the key cap's text color in both themes. Authors
 * write `<Kbd>⌘</Kbd>` in MDX (a literal `<kbd>` bypasses the component map).
 */
const GLYPHS: Record<string, { file: string; label: string }> = {
  '⌘': { file: 'cmd', label: 'Command' },
  '⌫': { file: 'backspace', label: 'Delete' },
  '↵': { file: 'enter', label: 'Enter' },
  '⇧': { file: 'shift', label: 'Shift' },
  '␣': { file: 'space', label: 'Space' },
};

export function Kbd({ children, ...props }: HTMLAttributes<HTMLElement>) {
  const glyph = typeof children === 'string' ? GLYPHS[children.trim()] : undefined;
  if (!glyph) return <kbd {...props}>{children}</kbd>;
  return (
    <kbd {...props} data-glyph="" aria-label={glyph.label} title={glyph.label}>
      <span
        className="ym-kbd-glyph"
        aria-hidden="true"
        style={{ ['--ym-kbd-src' as string]: `url(/images/kbd/${glyph.file}.svg)` }}
      />
    </kbd>
  );
}

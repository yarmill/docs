import { Children, isValidElement, type ReactElement, type ReactNode } from 'react';
import { ZoomImage } from './ZoomImage';
import { UiIcon } from './UiIcon';

/**
 * Product-screenshot frame with Linear-style click-to-zoom.
 *
 * The image's `src`/`alt` are read from the MDX child element's props, then
 * rendered through <ZoomImage>, which reproduces Linear's FLIP zoom (the image
 * grows from its in-page box to a centered, viewport-fitted size on a
 * page-colored canvas). The caption stays put — only the image zooms.
 */
function findImageProps(node: ReactNode): { src: string; alt: string } | null {
  let found: { src: string; alt: string } | null = null;
  Children.forEach(node, (child) => {
    if (found || !isValidElement(child)) return;
    // <video> (and its <source> children) is rendered natively, not through ZoomImage
    if (child.type === 'video') return;
    const el = child as ReactElement<{ src?: unknown; alt?: unknown; children?: ReactNode }>;
    if (typeof el.props.src === 'string' && el.props.src) {
      found = { src: el.props.src, alt: typeof el.props.alt === 'string' ? el.props.alt : '' };
      return;
    }
    if (el.props.children) {
      const inner = findImageProps(el.props.children);
      if (inner) found = inner;
    }
  });
  return found;
}

/**
 * Captions are plain strings in MDX (JS expressions in props are stripped), so an inline
 * <UiIcon> is written as a token: caption="Safari → [[safari-menu]] → Share".
 */
function renderCaption(caption: ReactNode): ReactNode {
  if (typeof caption !== 'string' || !caption.includes('[[')) return caption;
  return caption.split(/\[\[([a-z0-9-]+)\]\]/).map((part, i) =>
    i % 2 ? <UiIcon key={i} name={part} /> : part,
  );
}

export function Frame({
  caption,
  bleed,
  variant,
  children,
}: {
  caption?: ReactNode;
  /**
   * Edges where the screenshot is a crop and the real screen continues:
   * "top" | "right" | "bottom" | "left" (space-separated), or "all".
   * Those edges lose the frame's inset so the image runs to the edge instead
   * of floating inset on all four sides.
   */
  bleed?: string;
  /**
   * "marketing" gives the lead figure the brand-indigo backdrop — the version
   * of the image that also works for a changelog post or an announcement.
   */
  variant?: 'marketing';
  children?: ReactNode;
}) {
  const image = findImageProps(children);

  return (
    <figure className="ym-frame">
      <div className="ym-frame-media" data-bleed={bleed} data-variant={variant}>
        {image ? <ZoomImage src={image.src} alt={image.alt} /> : children}
      </div>
      {caption ? <figcaption className="ym-frame-caption">{renderCaption(caption)}</figcaption> : null}
    </figure>
  );
}

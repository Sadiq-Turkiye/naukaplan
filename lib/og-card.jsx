import { ImageResponse } from 'next/og';

/* One social card design, shared by every route that renders an
   opengraph-image. Mirrors the palette and the three-square module motif in
   globals.css so a shared link looks like the page it points at.
   Satori (which renders these) supports a flexbox subset only — every element
   below needs an explicit display value. */
const RED = '#b82025';
const INK = '#1a1616';
const PAPER = '#faf8f7';
const LINE = '#e7e3e0';
const GREY = '#6f6a68';

export const OG_SIZE = { width: 1200, height: 630 };
export const OG_CONTENT_TYPE = 'image/png';

export function ogCard({ eyebrow, title, description }) {
  return new ImageResponse(
    (
      <div style={{ width: '100%', height: '100%', display: 'flex', alignItems: 'center', background: PAPER, color: INK, padding: 80, fontFamily: 'Arial, sans-serif', position: 'relative' }}>
        <div style={{ position: 'absolute', inset: 32, border: `1px solid ${LINE}`, display: 'flex' }} />

        <div style={{ display: 'flex', flexDirection: 'column', maxWidth: 830 }}>
          <span style={{ color: RED, fontSize: 22, letterSpacing: 5 }}>{eyebrow.toUpperCase()}</span>
          <strong style={{ fontSize: title.length > 34 ? 66 : 84, lineHeight: 1.05, letterSpacing: -3, marginTop: 34 }}>{title}</strong>
          <span style={{ color: GREY, fontSize: 26, marginTop: 28, maxWidth: 720, lineHeight: 1.4 }}>{description}</span>
        </div>

        {/* Three squares from the hero module grid. */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 16, marginLeft: 'auto' }}>
          <div style={{ display: 'flex', gap: 16 }}>
            <div style={{ width: 92, height: 92, background: RED }} />
            <div style={{ width: 92, height: 92, border: `2px solid ${INK}` }} />
          </div>
          <div style={{ display: 'flex', gap: 16 }}>
            <div style={{ width: 44, height: 44, background: INK }} />
            <div style={{ width: 92, height: 92, border: `2px solid ${RED}` }} />
          </div>
        </div>
      </div>
    ),
    OG_SIZE,
  );
}

/** Trims a lede to something that fits the card without overflowing. */
export function ogBlurb(text, max = 150) {
  if (text.length <= max) return text;
  const cut = text.slice(0, max);
  return `${cut.slice(0, cut.lastIndexOf(' '))}…`;
}

import { ImageResponse } from 'next/og';

export const alt = 'Naukaplan — let’s talk';
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';
export const dynamic = 'force-static';

/* Brand palette, mirrored from globals.css so the card matches the page. */
const RED = '#b82025';
const INK = '#1a1616';
const PAPER = '#faf8f7';
const LINE = '#e7e3e0';

export default function Image() {
  return new ImageResponse(
    <div style={{ width: '100%', height: '100%', display: 'flex', alignItems: 'center', background: PAPER, color: INK, padding: 80, fontFamily: 'Arial, sans-serif', position: 'relative' }}>
      <div style={{ position: 'absolute', inset: 32, border: `1px solid ${LINE}` }} />
      <div style={{ display: 'flex', flexDirection: 'column', maxWidth: 830 }}>
        <span style={{ color: RED, fontSize: 22, letterSpacing: 5 }}>NAUKAPLAN · ENGINEERING ENQUIRIES</span>
        <strong style={{ fontSize: 88, lineHeight: 1.02, letterSpacing: -4, marginTop: 35 }}>let’s talk</strong>
        <span style={{ color: '#6f6a68', fontSize: 26, marginTop: 30, maxWidth: 700 }}>Tell us what you’re working on. We’ll route it to the right engineering discipline and get back to you fast.</span>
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
    </div>,
    size,
  );
}

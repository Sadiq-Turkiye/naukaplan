import { useEffect, useId, useRef } from 'react';
import { BORDER_PROBES, borderOcclusionPath } from '@/lib/ptx-border-occlusion';

const RIM = '#a62436';

// The supplied video starts 46.87 source pixels below the back corner. Extend
// the static platform into a 64px top allowance without scaling its equipment.
// Coordinates were fitted to the unchanged rim at 0, 2 and 6 seconds.
export default function SystemUpperEdge({ className, videoRef }) {
  const id = useId();
  const topClip = `${id}-top`;
  const borderMask = `${id}-border`;
  const movingMask = useRef(null);

  useEffect(() => {
    const video = videoRef.current;
    const probes = BORDER_PROBES.map(probe => {
      const canvas = document.createElement('canvas');
      canvas.width = probe.width;
      canvas.height = probe.height;
      return { ...probe, context: canvas.getContext('2d', { willReadFrequently: true }) };
    });
    let frameId;
    let stopped = false;
    let lastTime = -1;
    const draw = source => {
      const paths = probes.map(probe => {
        const context = probe.context;
        context.drawImage(source, probe.x, probe.y, probe.width, probe.height, 0, 0, probe.width, probe.height);
        return borderOcclusionPath(context.getImageData(0, 0, probe.width, probe.height).data, probe);
      });
      movingMask.current?.setAttribute('d', paths.join(''));
    };
    const update = () => {
      if (stopped) return;
      if (video.readyState >= 2 && video.currentTime !== lastTime) {
        draw(video);
        lastTime = video.currentTime;
      }
      frameId = video.requestVideoFrameCallback ? video.requestVideoFrameCallback(update) : requestAnimationFrame(update);
    };
    const poster = new Image();
    poster.onload = () => { if (!stopped && video.readyState < 2) draw(poster); };
    poster.src = video.poster;
    update();
    return () => {
      stopped = true;
      poster.onload = null;
      if (video.cancelVideoFrameCallback) video.cancelVideoFrameCallback(frameId);
      else cancelAnimationFrame(frameId);
    };
  }, [videoRef]);

  return (
    <svg
      className={className}
      viewBox="0 -64 1748 1064"
      width="1748"
      height="1064"
      aria-hidden="true"
      focusable="false"
      data-system-upper-edge
    >
      <defs>
        <clipPath id={topClip}>
          <rect x="0" y="-64" width="1748" height="64" />
        </clipPath>
        <mask id={borderMask} maskUnits="userSpaceOnUse" x="0" y="-64" width="1748" height="1064" style={{ maskType: 'luminance' }}>
          <rect x="0" y="-64" width="1748" height="1064" fill="white" />
          <path d="M251.5 300H263.5V322H251.5Z" fill="black" />
          <path ref={movingMask} data-system-border-occlusion d="M264 292L326 256V280L264 316Z" fill="black" />
        </mask>
      </defs>

      <g clipPath={`url(#${topClip})`}>
        <path d="M 780 5.01 L 869.556 -46.872 L 960 5.31 Z" fill="#c7c7c2" />
        <path d="M 818 5.77 L 866.75 -22.38 L 915.5 5.77 Z" fill="#efefea" />
        <path
          d="M 818 5.77 L 866.75 -22.38 L 915.5 5.77"
          fill="none"
          stroke="#54544f"
          strokeWidth="4"
          strokeLinejoin="miter"
        />
        {/* Only the chimney cap lies above the supplied image; its roof and
            building remain entirely in the original animation. */}
        <path d="M 851 -1.3 L 855 -3.6 L 859 -1.3 L 855 1 Z" fill="#819491" />
        <path d="M 851 -1.3 L 855 1 L 855 3 L 851 0.7 Z" fill="#a1a9a1" />
        <path d="M 855 1 L 859 -1.3 L 859 0.7 L 855 3 Z" fill="#b2b7aa" />
      </g>

      {/* Finish the two side corners and remove the cropped cyan end caps. */}
      <path d="M97.25 398.81L108 392.60V405.02Z M1736.3 453.16L1724 446.06V460.23Z" fill="#c7c7c2" />
      {/* One registered red stroke bridges every former white rear-edge gap.
          Foreground cutouts follow the decoded video frame, including seeks. */}
      <path
        data-system-red-perimeter
        d="M115 409.05L97.25 398.81L869.556 -46.872L1736.3 453.16L1718 463.68"
        fill="none"
        stroke={RIM}
        strokeWidth="4"
        strokeLinejoin="miter"
        mask={`url(#${borderMask})`}
      />
    </svg>
  );
}

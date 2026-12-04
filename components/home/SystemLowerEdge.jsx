const BACKGROUND = '#f4f2ee';

// The supplied crop stops at y=866. Its static ground edges continue to this
// intersection, measured against the full original scene and three video frames.
const FRONT_EDGE = 'M 905.08 865 L 962.46 898.1 L 1020.04 865';

export default function SystemLowerEdge({ className }) {
  return (
    <svg
      className={className}
      viewBox="0 0 1748 1000"
      width="1748"
      height="1000"
      aria-hidden="true"
      focusable="false"
      data-system-lower-edge
    >
      <rect x="0" y="866" width="1748" height="134" fill={BACKGROUND} />
      <path d={`${FRONT_EDGE} Z`} fill="#c7c7c2" />
      <path
        d={FRONT_EDGE}
        fill="none"
        stroke="#a62436"
        strokeWidth="4"
        strokeLinejoin="miter"
      />

      {/* Restore only the cropped static captions, in their original ground
          projection. The transform registers the full 1600px source to the crop. */}
      <g
        transform="matrix(1.146917 0 0 1.146813 0.256944 -49.132935)"
        fontFamily="Arial, Helvetica, sans-serif"
        fontSize="12"
      >
        <g transform="matrix(0.8660254 0.5 -0.8660254 0.5 550 790)">
          <rect x="-10" y="-15" width="102" height="21" fill={BACKGROUND} />
          <text
            x="-7"
            y="-2"
            fill="#555653"
            textLength="85"
            lengthAdjust="spacingAndGlyphs"
          >
            Biogenic Residues
          </text>
        </g>

        <g
          transform="matrix(0.8660254 0.5 -0.8660254 0.5 700 800)"
          fill="#b9b9b6"
        >
          <rect x="-9" y="-45" width="124" height="100" fill={BACKGROUND} />
          <text x="-4" y="-30" textLength="86" lengthAdjust="spacingAndGlyphs">
            CARBON SOURCES
          </text>
          <text x="-4" y="-6" textLength="111" lengthAdjust="spacingAndGlyphs">
            Direct Air Capture (DAC)
          </text>
          <text x="-4" y="12" textLength="86" lengthAdjust="spacingAndGlyphs">
            Biogenic Residues
          </text>
          <text x="-4" y="30" textLength="94" lengthAdjust="spacingAndGlyphs">
            Carbon Capture and
          </text>
          <text x="-4" y="46" textLength="111" lengthAdjust="spacingAndGlyphs">
            Use from Industry (CCU)
          </text>
        </g>

        <g
          transform="matrix(0.8660254 -0.5 0.8660254 0.5 900 820)"
          fill="#b9b9b6"
        >
          <rect x="-43" y="-19" width="100" height="49" fill={BACKGROUND} />
          <g fill="none" stroke="currentColor" color="#b9b9b6" strokeWidth="1.2">
            <path d="M -39 -6 H -4" strokeDasharray="1 3" />
            <path d="M -39 9 H -4" strokeDasharray="7 5" />
            <path d="M -39 23 Q -35 19 -31 23 T -23 23 T -15 23 T -7 23" />
          </g>
          <text x="4" y="-6" textLength="47" lengthAdjust="spacingAndGlyphs">
            electricity
          </text>
          <text x="4" y="9" textLength="48" lengthAdjust="spacingAndGlyphs">
            molecules
          </text>
          <text x="4" y="24" textLength="26" lengthAdjust="spacingAndGlyphs">
            water
          </text>
        </g>
      </g>
    </svg>
  );
}

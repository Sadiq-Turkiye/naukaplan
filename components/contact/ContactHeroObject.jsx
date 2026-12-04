export default function ContactHeroObject() {
  return (
    <div className="contact-hero-object" aria-hidden="true">
      <svg viewBox="0 0 620 430" role="presentation">
        <defs>
          <linearGradient id="contact-object-front" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#ce3035" />
            <stop offset="1" stopColor="#a9181d" />
          </linearGradient>
          <linearGradient id="contact-object-paper" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#ffffff" />
            <stop offset="1" stopColor="#f2ece9" />
          </linearGradient>
        </defs>

        <ellipse className="contact-object-floor" cx="327" cy="354" rx="190" ry="24" />

        <g className="contact-object-stack contact-object-stack-back">
          <rect x="143" y="96" width="286" height="190" rx="5" />
        </g>
        <g className="contact-object-stack contact-object-stack-mid">
          <rect x="174" y="103" width="286" height="190" rx="5" />
        </g>

        <g className="contact-object-module">
          <path className="contact-object-top" d="M192 132 228 102h268l-36 30Z" />
          <path className="contact-object-side" d="m460 132 36-30v184l-36 30Z" />
          <rect className="contact-object-front" x="192" y="132" width="268" height="184" rx="5" />
          <path className="contact-object-shine" d="M192 132h268v42L192 249Z" />

          <g className="contact-object-envelope">
            <rect x="255" y="174" width="142" height="88" rx="3" />
            <path d="m259 179 67 47 67-47" />
            <path d="m258 257 49-43m87 43-49-43" />
          </g>

          <text className="contact-object-label" x="326" y="291" textAnchor="middle">PROJECT ENQUIRY</text>
        </g>

        <g className="contact-object-chip contact-object-chip-phone">
          <rect x="117" y="269" width="66" height="66" rx="5" />
          <path d="m138 286-6 6c-1 1-1 3 0 5 6 11 13 18 24 24 2 1 4 1 5 0l6-6-10-7-5 5c-6-3-10-7-13-13l5-5-6-9Z" />
        </g>

        <g className="contact-object-chip contact-object-chip-email">
          <rect x="451" y="73" width="58" height="58" rx="5" />
          <path d="M466 91h28a2 2 0 0 1 2 2v19a2 2 0 0 1-2 2h-28a2 2 0 0 1-2-2V93a2 2 0 0 1 2-2Z" />
          <path d="m466 94 14 10 14-10" />
        </g>
      </svg>
    </div>
  );
}

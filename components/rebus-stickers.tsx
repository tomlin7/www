"use client";

export function StickerOvalStamp({
  top = "@tomlin7",
  bottom = "SYS · ENG",
  color = "#2563eb",
}: {
  top?: string;
  bottom?: string;
  color?: string;
}) {
  return (
    <span
      className="rebus-sticker rebus-oval-stamp"
      style={{
        borderColor: color,
        color,
      }}
      aria-hidden="true"
    >
      <span>{top}</span>
      <small>{bottom}</small>
    </span>
  );
}

export function StickerTicket({
  top = "VALURA.AI",
  bottom = "CTO OFFICE",
}: {
  top?: string;
  bottom?: string;
}) {
  return (
    <span className="rebus-sticker rebus-ticket-svg" aria-hidden="true">
      <svg viewBox="0 0 116 48" fill="none">
        <path
          d="M6 4H110V17C106 17 103 20 103 24C103 28 106 31 110 31V44H6V31C10 31 13 28 13 24C13 20 10 17 6 17V4Z"
          fill="#ff6b4a"
          stroke="#121212"
          strokeWidth="2"
        />
        <line
          x1="24"
          y1="8"
          x2="24"
          y2="40"
          stroke="#121212"
          strokeWidth="1.2"
          strokeDasharray="3 3"
        />
        <text
          x="65"
          y="22"
          textAnchor="middle"
          fill="#121212"
          fontSize="11"
          fontWeight="800"
          fontFamily="monospace"
        >
          {top}
        </text>
        <text
          x="65"
          y="34"
          textAnchor="middle"
          fill="#121212"
          fontSize="7.5"
          fontWeight="700"
          fontFamily="monospace"
        >
          {bottom}
        </text>
      </svg>
    </span>
  );
}

export function StickerChili() {
  return (
    <span className="rebus-sticker rebus-chili-svg" aria-hidden="true">
      <svg viewBox="0 0 88 46" fill="none">
        {/* White die-cut sticker border */}
        <path
          d="M12 24C24 33 52 31 68 13C72 9 76 13 73 19C62 39 28 43 9 32C4 29 7 20 12 24Z"
          fill="#dc2626"
          stroke="#ffffff"
          strokeWidth="6"
          strokeLinejoin="round"
        />
        {/* Chili body */}
        <path
          d="M12 24C24 33 52 31 68 13C72 9 76 13 73 19C62 39 28 43 9 32C4 29 7 20 12 24Z"
          fill="url(#chiliGrad)"
        />
        {/* Gloss highlight */}
        <path
          d="M23 28C36 30 51 26 62 16"
          stroke="rgba(255,255,255,0.45)"
          strokeWidth="2.5"
          strokeLinecap="round"
        />
        {/* Stem */}
        <path
          d="M68 13C70 6 77 4 82 6"
          stroke="#15803d"
          strokeWidth="3.5"
          strokeLinecap="round"
        />
        <defs>
          <linearGradient id="chiliGrad" x1="10" y1="22" x2="74" y2="24" gradientUnits="userSpaceOnUse">
            <stop stopColor="#b91c1c" />
            <stop offset="0.5" stopColor="#ef4444" />
            <stop offset="1" stopColor="#dc2626" />
          </linearGradient>
        </defs>
      </svg>
    </span>
  );
}

export function StickerTerminalChip() {
  return (
    <span className="rebus-sticker rebus-chip-svg" aria-hidden="true">
      <svg viewBox="0 0 64 52" fill="none">
        {/* Die-cut white backing */}
        <rect x="6" y="4" width="52" height="44" rx="10" fill="#121212" stroke="#ffffff" strokeWidth="4" />
        <rect x="6" y="4" width="52" height="44" rx="10" fill="#121212" />
        {/* Pins */}
        <line x1="18" y1="0" x2="18" y2="4" stroke="#121212" strokeWidth="3" />
        <line x1="32" y1="0" x2="32" y2="4" stroke="#121212" strokeWidth="3" />
        <line x1="46" y1="0" x2="46" y2="4" stroke="#121212" strokeWidth="3" />
        <line x1="18" y1="48" x2="18" y2="52" stroke="#121212" strokeWidth="3" />
        <line x1="32" y1="48" x2="32" y2="52" stroke="#121212" strokeWidth="3" />
        <line x1="46" y1="48" x2="46" y2="52" stroke="#121212" strokeWidth="3" />
        {/* Prompt */}
        <path d="M18 20L27 26L18 32" stroke="#34d399" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
        <line x1="31" y1="32" x2="44" y2="32" stroke="#34d399" strokeWidth="3" strokeLinecap="round" />
      </svg>
    </span>
  );
}

export function StickerBarcode() {
  return (
    <span className="rebus-sticker rebus-barcode-sticker" aria-hidden="true">
      <svg viewBox="0 0 68 34" fill="none">
        <rect x="2" y="2" width="3" height="30" fill="#121212" />
        <rect x="8" y="2" width="1.5" height="30" fill="#121212" />
        <rect x="12" y="2" width="4" height="30" fill="#121212" />
        <rect x="19" y="2" width="2" height="30" fill="#121212" />
        <rect x="24" y="2" width="5" height="30" fill="#121212" />
        <rect x="32" y="2" width="2" height="30" fill="#121212" />
        <rect x="37" y="2" width="3.5" height="30" fill="#121212" />
        <rect x="43" y="2" width="1.5" height="30" fill="#121212" />
        <rect x="48" y="2" width="4" height="30" fill="#121212" />
        <rect x="55" y="2" width="2" height="30" fill="#121212" />
        <rect x="60" y="2" width="3" height="30" fill="#121212" />
      </svg>
    </span>
  );
}

export function StickerCascade() {
  return (
    <span className="rebus-sticker rebus-cascade-sticker" aria-hidden="true">
      <svg viewBox="0 0 72 44" fill="none">
        <rect x="2" y="2" width="24" height="24" fill="#f4f1ea" stroke="#121212" strokeWidth="1.6" />
        <rect x="11" y="6" width="24" height="24" fill="#f4f1ea" stroke="#121212" strokeWidth="1.6" />
        <rect x="20" y="10" width="24" height="24" fill="#f4f1ea" stroke="#121212" strokeWidth="1.6" />
        <rect x="29" y="14" width="24" height="24" fill="#fde047" stroke="#121212" strokeWidth="1.6" />
      </svg>
    </span>
  );
}

export function StickerQuorum() {
  return (
    <span className="rebus-sticker rebus-quorum-sticker" aria-hidden="true">
      <svg viewBox="0 0 54 44" fill="none">
        <line x1="27" y1="10" x2="11" y2="33" stroke="#121212" strokeWidth="2.2" />
        <line x1="27" y1="10" x2="43" y2="33" stroke="#121212" strokeWidth="2.2" />
        <line x1="11" y1="33" x2="43" y2="33" stroke="#121212" strokeWidth="2.2" />
        <circle cx="27" cy="10" r="6" fill="#6366f1" stroke="#ffffff" strokeWidth="2" />
        <circle cx="11" cy="33" r="6" fill="#121212" stroke="#ffffff" strokeWidth="2" />
        <circle cx="43" cy="33" r="6" fill="#121212" stroke="#ffffff" strokeWidth="2" />
      </svg>
    </span>
  );
}

export function StickerVinyl() {
  return (
    <span className="rebus-sticker rebus-vinyl-svg" aria-hidden="true">
      <svg viewBox="0 0 48 48" fill="none">
        <circle cx="24" cy="24" r="21" fill="#121212" stroke="#ffffff" strokeWidth="3" />
        <circle cx="24" cy="24" r="15" stroke="rgba(255,255,255,0.18)" strokeWidth="1" />
        <circle cx="24" cy="24" r="10" stroke="rgba(255,255,255,0.18)" strokeWidth="1" />
        <circle cx="24" cy="24" r="7" fill="#fb7185" />
        <circle cx="24" cy="24" r="2.2" fill="#f4f1ea" />
      </svg>
    </span>
  );
}

export function StickerCoffee() {
  return (
    <span className="rebus-sticker rebus-coffee-svg" aria-hidden="true">
      <svg viewBox="0 0 52 52" fill="none">
        <path
          d="M12 18H36V32C36 38.6274 30.6274 44 24 44C17.3726 44 12 38.6274 12 32V18Z"
          fill="#ffffff"
          stroke="#121212"
          strokeWidth="2.5"
        />
        <path
          d="M36 21H40C42.7614 21 45 23.2386 45 26C45 28.7614 42.7614 31 40 31H36"
          stroke="#121212"
          strokeWidth="2.5"
        />
        <rect x="15" y="21" width="18" height="4" rx="2" fill="#78350f" />
        <path d="M19 12C19 9 21 8 21 6" stroke="#121212" strokeWidth="2" strokeLinecap="round" />
        <path d="M27 12C27 9 29 8 29 6" stroke="#121212" strokeWidth="2" strokeLinecap="round" />
      </svg>
    </span>
  );
}

export function StickerPackageBox() {
  return (
    <span className="rebus-sticker rebus-box-svg" aria-hidden="true">
      <svg viewBox="0 0 52 52" fill="none">
        <polygon points="26,6 46,16 26,26 6,16" fill="#e6c28b" stroke="#121212" strokeWidth="2" strokeLinejoin="round" />
        <polygon points="6,16 26,26 26,46 6,36" fill="#d4a363" stroke="#121212" strokeWidth="2" strokeLinejoin="round" />
        <polygon points="46,16 26,26 26,46 46,36" fill="#b88446" stroke="#121212" strokeWidth="2" strokeLinejoin="round" />
        <polygon points="20,13 31,18.5 26,21 15,15.5" fill="#ef4444" />
      </svg>
    </span>
  );
}

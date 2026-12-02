"use client";

export function BohoArchesHero({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 260 320"
      fill="none"
      className={className}
      aria-hidden="true"
    >
      {/* Golden Sun */}
      <circle cx="54" cy="64" r="28" fill="#d98a2b" />
      {/* Terracotta Arch */}
      <path
        d="M110 270 V140 C110 98 144 64 186 64 C228 64 260 98 260 140 V270 Z"
        fill="#c26a48"
      />
      {/* Sage Arch */}
      <path
        d="M28 300 V172 C28 134 58 104 96 104 C134 104 164 134 164 172 V300 Z"
        fill="#949a7f"
      />
      {/* Ochre Arch */}
      <path
        d="M92 316 V218 C92 184 120 156 154 156 C188 156 216 184 216 218 V316 Z"
        fill="#dda363"
      />
      {/* Top-Right Botanical Silhouette */}
      <path
        d="M258 8 C222 36 188 64 158 104 M236 28 C210 26 190 36 178 48 M218 46 C202 64 196 82 198 98 M200 66 C176 62 158 70 146 84"
        stroke="#1e1b18"
        strokeWidth="12"
        strokeLinecap="round"
      />
      {/* Bottom-Left Botanical Silhouette */}
      <path
        d="M12 314 C36 270 58 228 74 184 M34 278 C16 262 10 242 14 222 M48 248 C70 244 88 252 102 266 M62 216 C42 204 34 186 38 168"
        stroke="#1e1b18"
        strokeWidth="11"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function BohoBotanicalVase({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 220 260"
      fill="none"
      className={className}
      aria-hidden="true"
    >
      <rect x="20" y="16" width="180" height="224" fill="#e6d7c3" />
      {/* Clay Vase */}
      <path
        d="M114 190 C90 190 78 212 88 232 C94 242 134 242 140 232 C150 212 138 190 114 190 Z"
        fill="#5c5346"
      />
      <rect x="104" y="176" width="20" height="18" rx="4" fill="#5c5346" />
      {/* Sweeping Matisse Leaves */}
      <path
        d="M114 178 C110 130 88 78 44 38 C76 42 104 64 114 104 C122 66 152 38 186 30 C166 74 138 122 118 178 Z"
        fill="#b99374"
      />
      <path
        d="M112 152 C84 128 52 122 26 134 C54 152 84 156 112 152 Z"
        fill="#b99374"
      />
      <path
        d="M118 144 C148 118 180 114 202 128 C176 146 146 150 118 144 Z"
        fill="#b99374"
      />
      <path
        d="M112 110 C82 92 54 88 32 96 C58 114 86 116 112 110 Z"
        fill="#b99374"
      />
    </svg>
  );
}

export function BohoLinocutSun({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 220 240"
      fill="none"
      className={className}
      aria-hidden="true"
    >
      {/* Rainbow Arch */}
      <path
        d="M28 96 V56 C28 36 44 22 62 22 C80 22 96 36 96 56 V96"
        stroke="#4f8e4a"
        strokeWidth="7"
        strokeLinecap="round"
      />
      <path
        d="M42 96 V58 C42 44 52 36 62 36 C72 36 82 44 82 58 V96"
        stroke="#4f8e4a"
        strokeWidth="6"
        strokeLinecap="round"
      />
      {/* Starburst Sun */}
      <path
        d="M96 100 L106 122 L128 110 L120 134 L144 140 L122 152 L134 174 L110 166 L100 188 L90 166 L66 174 L78 152 L56 140 L80 134 L72 110 L94 122 Z"
        fill="#4f8e4a"
      />
      {/* Botanical Leaves */}
      <path
        d="M148 190 C148 150 168 122 196 106 C192 144 174 172 148 190 Z"
        fill="#4f8e4a"
      />
      <path
        d="M44 208 C38 172 22 148 18 122 C44 142 54 172 44 208 Z"
        fill="#4f8e4a"
      />
      <path
        d="M142 30 C162 46 184 52 204 42 C188 70 168 82 142 82 Z"
        fill="#4f8e4a"
      />
    </svg>
  );
}

export function BohoHorizonSun({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 240 200"
      fill="none"
      className={className}
      aria-hidden="true"
    >
      {/* Wavy Marigold Rays */}
      <path
        d="M36 96 C26 70 28 46 38 26 C52 44 58 68 58 96 Z"
        fill="#e29a32"
      />
      <path
        d="M72 88 C66 60 72 34 86 16 C96 36 98 62 94 88 Z"
        fill="#e29a32"
      />
      <path
        d="M114 82 C112 52 118 26 126 10 C136 28 138 54 134 82 Z"
        fill="#e29a32"
      />
      <path
        d="M154 88 C158 60 166 36 180 20 C186 42 182 66 174 88 Z"
        fill="#e29a32"
      />
      <path
        d="M188 96 C198 72 208 54 222 40 C222 62 214 82 204 98 Z"
        fill="#e29a32"
      />
      {/* Burnt Sienna Half-Sun */}
      <path
        d="M66 116 C66 86 90 64 120 64 C150 64 174 86 174 116 Z"
        fill="#7f2b14"
      />
      {/* Deep Forest Green Botanical Waves */}
      <path
        d="M34 124 C66 122 96 134 116 156 C92 144 62 142 34 142 Z"
        fill="#2d5a42"
      />
      <path
        d="M206 124 C174 122 144 134 124 156 C148 144 178 142 206 142 Z"
        fill="#2d5a42"
      />
      <path
        d="M42 152 C74 150 100 162 116 184 C92 172 66 170 42 170 Z"
        fill="#2d5a42"
      />
      <path
        d="M198 152 C166 150 140 162 124 184 C148 172 174 170 198 170 Z"
        fill="#2d5a42"
      />
    </svg>
  );
}

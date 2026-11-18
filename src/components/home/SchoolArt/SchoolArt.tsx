import s from "./SchoolArt.module.scss";

// Hand-drawn illustration: a whitewashed school on the Tangier coast with the Cape Spartel lighthouse,
// the Strait with the Spanish hills far away, a Moroccan flag, a palm tree and children arriving.
// Everything moves gently (clouds, waves, flag, palm, boat, gulls, lighthouse light) and stops when the
// visitor prefers reduced motion. No downloaded asset: it is all SVG.
export function SchoolArt({ label }: { label: string }) {
  return (
    <svg className={s.art} viewBox="0 0 400 400" role="img" aria-label={label} preserveAspectRatio="xMidYMid slice">
      <defs>
        <linearGradient id="sa-sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#cfe3e6" />
          <stop offset="1" stopColor="#f7efe0" />
        </linearGradient>
        <linearGradient id="sa-sea" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#7fb4b8" />
          <stop offset="1" stopColor="#4f9099" />
        </linearGradient>
      </defs>

      <rect width="400" height="400" fill="url(#sa-sky)" />

      {/* sun */}
      <g className={s.sun}>
        <circle cx="318" cy="66" r="38" fill="#f0b556" opacity=".28" />
        <circle cx="318" cy="66" r="24" fill="#f0b556" />
      </g>

      {/* clouds */}
      <g className={s.cloudA} fill="#fff" opacity=".92">
        <ellipse cx="86" cy="62" rx="32" ry="11" />
        <ellipse cx="110" cy="54" rx="22" ry="12" />
        <ellipse cx="64" cy="58" rx="18" ry="9" />
      </g>
      <g className={s.cloudB} fill="#fff" opacity=".8">
        <ellipse cx="224" cy="104" rx="26" ry="9" />
        <ellipse cx="244" cy="98" rx="18" ry="10" />
      </g>

      {/* distant Spanish coast across the Strait */}
      <path d="M170 238 C196 222 214 230 236 220 C262 210 290 226 320 216 C350 208 372 222 400 218 V240 H170Z" fill="#b8cfc9" opacity=".75" />

      {/* sea */}
      <rect x="0" y="236" width="400" height="86" fill="url(#sa-sea)" />
      <g className={s.waves} fill="none" stroke="#fff" strokeWidth="2" strokeLinecap="round" opacity=".6">
        <path d="M-40 258 q12 -7 24 0 t24 0 t24 0 t24 0 t24 0 t24 0 t24 0 t24 0 t24 0 t24 0 t24 0 t24 0 t24 0 t24 0 t24 0 t24 0 t24 0 t24 0" />
        <path d="M-20 278 q12 -7 24 0 t24 0 t24 0 t24 0 t24 0 t24 0 t24 0 t24 0 t24 0 t24 0 t24 0 t24 0 t24 0 t24 0 t24 0 t24 0 t24 0 t24 0" />
        <path d="M-60 298 q12 -7 24 0 t24 0 t24 0 t24 0 t24 0 t24 0 t24 0 t24 0 t24 0 t24 0 t24 0 t24 0 t24 0 t24 0 t24 0 t24 0 t24 0 t24 0" />
      </g>

      {/* sailing boat */}
      <g className={s.boat}>
        <path d="M300 262 h40 l-8 10 h-24z" fill="#0e3b2e" />
        <path d="M320 262 V228 L338 258z" fill="#fff" />
        <path d="M318 262 V234 L304 258z" fill="#f0b556" />
      </g>

      {/* Cape Spartel lighthouse on its headland */}
      <path d="M0 330 V292 C14 284 30 280 48 286 C70 294 82 312 94 330Z" fill="#c9b894" />
      <path d="M0 330 V306 C20 300 40 302 60 316 L74 330Z" fill="#a89a74" opacity=".55" />
      <g>
        <rect x="42" y="226" width="22" height="64" fill="#fff" />
        <rect x="42" y="248" width="22" height="10" fill="#d8912a" />
        <rect x="44" y="214" width="18" height="14" fill="#fff" stroke="#d8c8a6" />
        <rect x="46" y="217" width="14" height="8" fill="#f0b556" className={s.lamp} />
        <path d="M40 214 L53 202 L66 214Z" fill="#8a3b2e" />
        <polygon className={s.beam} points="62,221 140,198 140,244" fill="#f0b556" opacity=".35" />
        <path d="M46 240 q2 -6 4 0 v10 h-4z M56 240 q2 -6 4 0 v10 h-4z" fill="#d8c8a6" />
      </g>

      {/* ground and path */}
      <rect x="0" y="318" width="400" height="82" fill="#efe0c0" />
      <rect x="0" y="318" width="400" height="14" fill="#9fb98a" />
      <path d="M176 400 L194 332 H236 L254 400Z" fill="#fbf4e4" />

      {/* school */}
      <g>
        {/* side wings */}
        <rect x="104" y="258" width="62" height="74" fill="#fff" />
        <rect x="262" y="258" width="62" height="74" fill="#fff" />
        <rect x="104" y="252" width="62" height="8" fill="#0e3b2e" />
        <rect x="262" y="252" width="62" height="8" fill="#0e3b2e" />
        {/* wing windows: horseshoe-ish arches */}
        {[114, 138, 272, 296].map((x) => (
          <g key={x}>
            <path d={`M${x} 304 v-22 q0 -12 9 -12 q9 0 9 12 v22z`} fill="#0e3b2e" />
            <path d={`M${x + 3} 304 v-20 q0 -8 6 -8 q6 0 6 8 v20z`} fill="#cfe3e6" />
          </g>
        ))}
        {/* central block */}
        <rect x="166" y="224" width="96" height="108" fill="#fff" />
        <rect x="262" y="224" width="6" height="108" fill="#efe6d4" />
        {/* green tile roof */}
        <path d="M158 226 L214 190 L270 226Z" fill="#0e3b2e" />
        <path d="M172 226 L214 198 L256 226" fill="none" stroke="#14503f" strokeWidth="3" />
        {/* tower */}
        <rect x="200" y="160" width="28" height="34" fill="#fff" />
        <path d="M196 162 L214 144 L232 162Z" fill="#0e3b2e" />
        <path d="M206 186 v-14 q0 -6 8 -6 q8 0 8 6 v14z" fill="#0e3b2e" />
        {/* flag */}
        <rect x="213" y="116" width="2" height="30" fill="#6b4a2a" />
        <g className={s.flag}>
          <path d="M215 118 h28 q-3 6 0 12 q3 6 0 10 h-28z" fill="#c1272d" />
          <path d="M229 125 l1.8 5.4 h5.6 l-4.5 3.3 1.7 5.3 -4.6 -3.3 -4.6 3.3 1.7 -5.3 -4.5 -3.3 h5.6z" fill="none" stroke="#0e3b2e" strokeWidth="1.1" />
        </g>
        {/* sign */}
        <rect x="186" y="236" width="56" height="16" rx="3" fill="#0e3b2e" />
        <text x="214" y="248" textAnchor="middle" fontFamily="var(--font-jakarta), sans-serif" fontWeight="800" fontSize="11" letterSpacing="1.5" fill="#fff">IBSG</text>
        {/* big door: Moroccan horseshoe arch */}
        <path d="M194 332 V288 C186 281 188 266 199 262 C206 259 210 258 214 254 C218 258 222 259 229 262 C240 266 242 281 234 288 V332Z" fill="#0e3b2e" />
        <path d="M199 332 V290 C193 284 194 272 202 268 C208 266 211 264 214 261 C217 264 220 266 226 268 C234 272 235 284 229 290 V332Z" fill="#14503f" stroke="#d8912a" strokeWidth="2" />
        <line x1="214" y1="264" x2="214" y2="332" stroke="#d8912a" strokeWidth="1.5" />
        <circle cx="208" cy="304" r="1.8" fill="#f0b556" />
        <circle cx="220" cy="304" r="1.8" fill="#f0b556" />
        {/* steps */}
        <rect x="188" y="332" width="52" height="5" fill="#e9dcc0" />
      </g>

      {/* crenellated wall in front, the Moroccan rampart motif */}
      <g fill="#fffaf0" stroke="#e5d8bb" strokeWidth="1">
        <path d="M0 346 V334 h12 l6 -8 l6 8 h12 l6 -8 l6 8 h12 l6 -8 l6 8 h12 l6 -8 l6 8 h12 l6 -8 l6 8 h4 V346Z" />
        <path d="M268 346 V334 h12 l6 -8 l6 8 h12 l6 -8 l6 8 h12 l6 -8 l6 8 h12 l6 -8 l6 8 h12 V346Z" />
      </g>

      {/* palm tree */}
      <g>
        <path d="M356 346 C352 320 354 296 360 272" fill="none" stroke="#7a5a3a" strokeWidth="6" strokeLinecap="round" />
        <g className={s.palm}>
          <path d="M360 272 C338 262 322 268 312 282" fill="none" stroke="#3f7a4a" strokeWidth="5" strokeLinecap="round" />
          <path d="M360 272 C346 250 332 246 318 250" fill="none" stroke="#4f8f58" strokeWidth="5" strokeLinecap="round" />
          <path d="M360 272 C366 248 380 240 396 244" fill="none" stroke="#3f7a4a" strokeWidth="5" strokeLinecap="round" />
          <path d="M360 272 C382 262 394 270 400 284" fill="none" stroke="#4f8f58" strokeWidth="5" strokeLinecap="round" />
          <path d="M360 272 C356 250 358 236 366 226" fill="none" stroke="#3f7a4a" strokeWidth="5" strokeLinecap="round" />
        </g>
      </g>

      {/* children arriving */}
      {[
        { x: 192, c: "#d8912a", b: "#0e3b2e", d: "0s" },
        { x: 214, c: "#c1272d", b: "#d8912a", d: ".35s" },
        { x: 236, c: "#2e7d6b", b: "#c1272d", d: ".7s" },
      ].map((k) => (
        <g key={k.x} className={s.kid} style={{ animationDelay: k.d }}>
          <circle cx={k.x} cy="354" r="5.5" fill="#e9c9a0" />
          <path d={`M${k.x - 5.5} 354 a5.5 5.5 0 0 1 11 -1 q-5 -3 -11 1z`} fill="#3a2a1e" />
          <rect x={k.x - 5} y="360" width="10" height="16" rx="3" fill={k.c} />
          <rect x={k.x + 3} y="361" width="5" height="11" rx="2" fill={k.b} />
          <rect x={k.x - 4} y="376" width="3" height="8" fill="#3a2a1e" />
          <rect x={k.x + 1} y="376" width="3" height="8" fill="#3a2a1e" />
        </g>
      ))}

      {/* gulls */}
      <g className={s.gullA} fill="none" stroke="#fff" strokeWidth="2" strokeLinecap="round">
        <path d="M150 120 q6 -8 12 0 q6 -8 12 0" />
      </g>
      <g className={s.gullB} fill="none" stroke="#fff" strokeWidth="2" strokeLinecap="round">
        <path d="M250 150 q5 -6 10 0 q5 -6 10 0" />
      </g>
    </svg>
  );
}

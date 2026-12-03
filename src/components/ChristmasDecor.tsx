import type { CSSProperties } from 'react'

// Festival decoration: Santa's catamaran, pulled by reindeer, flies across dropping gifts, snow falls,
// lights twinkle under the header and a tree glows in the corner.
// Pure CSS animation, no JavaScript. Hidden for people who ask their device to reduce motion.

const DOTS = 46
const FLAKES = 18
const BULBS = 64
const BULB_COLORS = ['#ff3b3b', '#2ee26b', '#ffd23f', '#3fa9ff', '#ff6bd6']

// Fixed pseudo-random numbers so the server and every visitor get the same layout
function rand(i: number, n: number) {
  return (((Math.sin(i * 12.9898 + n * 78.233) * 43758.5453) % 1) + 1) % 1
}

function fall(i: number, seed: number) {
  return {
    left: `${(rand(i + seed, 1) * 100).toFixed(2)}%`,
    duration: 8 + rand(i + seed, 3) * 10,
    delay: -rand(i + seed, 4) * 18,
    drift: Math.round((rand(i + seed, 5) - 0.5) * 120),
    opacity: 0.55 + rand(i + seed, 6) * 0.4,
  }
}

function fallStyle(f: ReturnType<typeof fall>, size: number): CSSProperties {
  return {
    left: f.left,
    width: size,
    height: size,
    opacity: f.opacity,
    animationDuration: `${f.duration.toFixed(1)}s`,
    animationDelay: `${f.delay.toFixed(1)}s`,
    ['--drift' as string]: `${f.drift}px`,
  }
}

function Snowflake() {
  return (
    <svg viewBox="-10 -10 20 20" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round">
      {[0, 60, 120].map((r) => (
        <g key={r} transform={`rotate(${r})`}>
          <line x1="0" y1="-9" x2="0" y2="9" />
          <path d="M-2.6 -6.4 L0 -4 L2.6 -6.4 M-2.6 6.4 L0 4 L2.6 6.4" fill="none" />
        </g>
      ))}
    </svg>
  )
}

function Reindeer({ x, delay, nose }: { x: number; delay: string; nose?: boolean }) {
  const d = { animationDelay: delay }
  return (
    <g transform={`translate(${x} 0)`}>
      <g className="xmas-bob" style={d}>
        <g stroke="#6b4320" strokeWidth="3.2" strokeLinecap="round">
          <line className="xmas-leg-a" style={d} x1="10" y1="52" x2="6" y2="68" />
          <line className="xmas-leg-b" style={d} x1="15" y1="53" x2="13" y2="69" />
          <line className="xmas-leg-b" style={d} x1="34" y1="53" x2="38" y2="69" />
          <line className="xmas-leg-a" style={d} x1="39" y1="52" x2="45" y2="67" />
        </g>
        <ellipse cx="3" cy="44" rx="4" ry="3" fill="#f5efe6" />
        <ellipse cx="24" cy="47" rx="22" ry="9.5" fill="#8b5a2b" />
        <ellipse cx="26" cy="51" rx="13" ry="4" fill="#c79a6b" />
        <path d="M38 44 L47 28 L54 31 L46 48 Z" fill="#8b5a2b" />
        <ellipse cx="54" cy="28" rx="8.5" ry="6" fill="#8b5a2b" />
        <ellipse cx="60" cy="30" rx="4.5" ry="3.6" fill="#a8723f" />
        <circle cx="53" cy="25.5" r="1.4" fill="#1d1208" />
        <path d="M47 24 l-5 -4 l4 0 z" fill="#6b4320" />
        <g stroke="#5a3718" strokeWidth="2.2" strokeLinecap="round" fill="none">
          <path d="M50 22 L46 10 M47.5 14 L42 11 M46.8 12 L48 6" />
          <path d="M55 22 L57 9 M56.4 13 L62 10 M57 10 L55 5" />
        </g>
        {/* harness with bells */}
        <path d="M43 43 Q47 46 51 41" stroke="#c8102e" strokeWidth="3" fill="none" />
        <path d="M14 40 L14 55" stroke="#c8102e" strokeWidth="3" />
        <circle cx="47" cy="46" r="2.2" fill="#f2c230" />
        <circle cx="14" cy="56" r="2" fill="#f2c230" />
        {nose ? (
          <circle className="xmas-nose" cx="64" cy="29.5" r="3.2" fill="#ff2a2a" />
        ) : (
          <circle cx="64" cy="29.5" r="2.2" fill="#2a1a0c" />
        )}
      </g>
    </g>
  )
}

const DEER = [228, 288, 348, 408, 468]
// Spray droplets behind the stern
const SPRAY = [
  [-2, 70, 3],
  [-10, 62, 2.2],
  [-6, 78, 2],
  [-16, 72, 1.6],
  [2, 60, 1.6],
]
const SPARKS = [
  [10, 48, 6],
  [26, 30, 4],
  [20, 70, 3.5],
  [0, 62, 3],
  [36, 58, 2.5],
  [4, 34, 2.5],
]

function star(x: number, y: number, s: number) {
  const k = s * 0.35
  return `M${x} ${y - s} L${x + k} ${y - k} L${x + s} ${y} L${x + k} ${y + k} L${x} ${y + s} L${x - k} ${y + k} L${x - s} ${y} L${x - k} ${y - k} Z`
}

function Catamaran() {
  return (
    <svg viewBox="-20 0 565 92" className="xmas-svg" aria-hidden="true" focusable="false">
      {/* sea spray and sparkles trailing behind */}
      <g fill="#cfe8ff">
        {SPRAY.map(([x, y, r], i) => (
          <circle
            key={i}
            className="xmas-spark"
            style={{ animationDelay: `${i * 0.15}s` }}
            cx={x}
            cy={y}
            r={r}
          />
        ))}
      </g>
      <g fill="#ffd54a">
        {SPARKS.map(([x, y, s], i) => (
          <path
            key={i}
            className="xmas-spark"
            style={{ animationDelay: `${i * 0.2 + 0.1}s` }}
            d={star(x - 14, y, s)}
          />
        ))}
      </g>

      {/* reins from the bow to the reindeer */}
      <path
        d="M206 52 Q218 44 248 46 Q278 50 308 46 Q338 42 368 46 Q398 50 428 46 Q458 42 488 46"
        stroke="#7a1a1a"
        strokeWidth="1.6"
        fill="none"
      />

      <g className="xmas-sleigh">
        {/* gift sack on the cabin roof */}
        <path d="M48 40 Q44 14 62 10 Q80 12 76 40 Z" fill="#7b5230" />
        <path d="M58 11 q4 -6 8 0" stroke="#5a3a1e" strokeWidth="2" fill="none" />
        <rect x="51" y="22" width="9" height="9" rx="1" fill="#2e8b57" />
        <rect x="54.6" y="22" width="1.8" height="9" fill="#f2c230" />
        <g transform="rotate(12 68 22)">
          <rect x="63" y="17" width="9" height="9" rx="1" fill="#3fa9ff" />
          <rect x="66.6" y="17" width="1.8" height="9" fill="#fff" />
        </g>

        {/* upper deck and bridge */}
        <path
          d="M82 40 L88 27 L138 27 Q149 28 156 40 Z"
          fill="#ffffff"
          stroke="#c9d6e6"
          strokeWidth="1"
        />
        <path d="M93 30 L136 30 Q143 31 148 37 L91 37 Z" fill="#1d2b45" />
        <path
          d="M112 27 L112 14 M105 16 L119 16"
          stroke="#8a97ab"
          strokeWidth="1.8"
          strokeLinecap="round"
        />
        <path d="M112 14 L124 10 L112 8 Z" fill="#d62828" />

        {/* main cabin */}
        <path
          d="M36 56 L42 40 L160 40 Q177 41 188 56 Z"
          fill="#ffffff"
          stroke="#c9d6e6"
          strokeWidth="1"
        />
        <path d="M48 44 L159 44 Q170 45 177 52 L46 52 Z" fill="#1d2b45" />
        {[56, 72, 88, 104, 120, 136, 152].map((x) => (
          <path key={x} d={`M${x} 44 L${x - 1} 52`} stroke="#ffffff" strokeWidth="1" opacity=".5" />
        ))}
        {/* lights along the cabin roof */}
        {[48, 64, 80, 96, 112, 128, 144, 158].map((x, i) => (
          <circle
            key={x}
            className="xmas-blink"
            style={{ animationDelay: `${(i % 5) * 0.25}s` }}
            cx={x}
            cy="40"
            r="1.8"
            fill={BULB_COLORS[i % BULB_COLORS.length]}
          />
        ))}

        {/* far hull of the catamaran, peeking out behind */}
        <path d="M16 60 L196 60 L216 56 Q208 77 188 82 L26 82 Q16 80 14 71 Z" fill="#dfe7f1" />
        {/* hull */}
        <path
          d="M6 56 L192 56 L212 51 Q204 72 184 77 L18 77 Q8 75 6 66 Z"
          fill="#ffffff"
          stroke="#c9d6e6"
          strokeWidth="1"
        />
        <path d="M8 63 L198 63 L208 58" stroke="#1e4fa3" strokeWidth="3.2" fill="none" />
        <path d="M24 75 Q110 70 184 73" stroke="#f2c230" strokeWidth="2" fill="none" />
        <text
          x="40"
          y="71.5"
          fontSize="8.5"
          fontWeight="800"
          fontStyle="italic"
          fill="#e0001b"
          letterSpacing="1"
          fontFamily="Arial, Helvetica, sans-serif"
        >
          LOMPRAYAH
        </text>
        {/* wreath on the bow */}
        <circle cx="194" cy="66" r="4.2" fill="none" stroke="#1f7a3f" strokeWidth="2.4" />
        <circle cx="194" cy="70" r="1.3" fill="#d62828" />

        {/* Santa on the rear deck */}
        <g transform="translate(-62 4)">
          <path d="M78 52 Q76 30 92 28 Q106 30 104 52 Z" fill="#d62828" />
          <rect x="78" y="44" width="26" height="4" fill="#2b2b2b" />
          <rect x="88" y="43.5" width="6" height="5" fill="#f2c230" />
          <g className="xmas-wave">
            <path
              d="M100 34 Q110 26 114 18"
              stroke="#d62828"
              strokeWidth="6"
              strokeLinecap="round"
              fill="none"
            />
            <circle cx="114.5" cy="16.5" r="3.6" fill="#f5efe6" />
          </g>
          <circle cx="92" cy="22" r="7.5" fill="#f6c9a5" />
          <path d="M84 22 Q85 36 92 37 Q99 36 100 22 Q96 27 92 27 Q88 27 84 22 Z" fill="#ffffff" />
          <circle cx="89.5" cy="20.5" r="1" fill="#2b1a10" />
          <circle cx="95" cy="20.5" r="1" fill="#2b1a10" />
          <circle cx="92.3" cy="23.5" r="1.6" fill="#e9967a" />
          <path d="M83 17 Q90 2 104 8 L98 16 Z" fill="#d62828" />
          <rect x="82" y="14.5" width="20" height="4.5" rx="2.2" fill="#ffffff" />
          <circle cx="105" cy="8.5" r="3.4" fill="#ffffff" />
        </g>
        {/* rail around the rear deck */}
        <path
          d="M6 50 L36 50 M10 50 L10 56 M18 50 L18 56 M26 50 L26 56 M34 50 L34 56"
          stroke="#8a97ab"
          strokeWidth="1.2"
        />
      </g>

      {DEER.map((x, i) => (
        <Reindeer
          key={x}
          x={x}
          delay={`${-(DEER.length - 1 - i) * 0.12}s`}
          nose={i === DEER.length - 1}
        />
      ))}
    </svg>
  )
}

function Gift({
  color,
  ribbon,
  delay,
  left,
}: {
  color: string
  ribbon: string
  delay: string
  left: string
}) {
  return (
    <svg viewBox="0 0 20 20" className="xmas-gift" style={{ animationDelay: delay, left }}>
      <rect x="2" y="6" width="16" height="13" rx="1.5" fill={color} />
      <rect x="1" y="4" width="18" height="4" rx="1" fill={color} />
      <rect x="9" y="4" width="2.4" height="15" fill={ribbon} />
      <path d="M10 4 Q5 -1 6 3 Q7 5 10 4 Q15 -1 14 3 Q13 5 10 4" fill={ribbon} />
    </svg>
  )
}

const BALLS: [number, number, number][] = [
  [40, 40, 0],
  [60, 52, 1],
  [32, 66, 2],
  [52, 76, 3],
  [72, 88, 4],
  [26, 92, 0],
  [46, 100, 1],
  [64, 110, 2],
  [20, 116, 3],
  [82, 118, 4],
]

function Tree() {
  return (
    <svg viewBox="0 0 100 150" className="xmas-tree" aria-hidden="true" focusable="false">
      <rect x="43" y="124" width="14" height="16" fill="#6b4320" />
      <path d="M50 14 L82 62 L18 62 Z" fill="#1f7a3f" />
      <path d="M50 34 L90 94 L10 94 Z" fill="#1a6b37" />
      <path d="M50 58 L98 128 L2 128 Z" fill="#155c2f" />
      <path
        d="M26 58 Q50 70 74 56 M18 90 Q50 104 84 88 M10 122 Q50 136 92 120"
        stroke="#f2c230"
        strokeWidth="2"
        fill="none"
      />
      {BALLS.map(([x, y, c], i) => (
        <circle
          key={i}
          className="xmas-blink"
          style={{ animationDelay: `${(i % 5) * 0.3}s` }}
          cx={x}
          cy={y}
          r="4"
          fill={BULB_COLORS[c]}
        />
      ))}
      <path className="xmas-star" d={star(50, 12, 12)} fill="#ffd23f" />
      {/* presents under the tree */}
      <rect x="6" y="128" width="22" height="18" rx="2" fill="#d62828" />
      <rect x="15.5" y="128" width="3" height="18" fill="#f2c230" />
      <rect x="70" y="132" width="24" height="14" rx="2" fill="#3fa9ff" />
      <rect x="80.5" y="132" width="3" height="14" fill="#ffffff" />
    </svg>
  )
}

// String of twinkling bulbs hung along the bottom edge of the header
export function ChristmasLights() {
  return (
    <div className="xmas-lights" aria-hidden="true">
      <style>{LIGHTS_CSS}</style>
      {Array.from({ length: BULBS }, (_, i) => (
        <svg key={i} viewBox="0 0 36 22">
          <path d="M0 1 Q18 9 36 1" stroke="#3b3b3b" strokeWidth="1.2" fill="none" />
          <rect x="15.5" y="4.5" width="5" height="4" rx="1" fill="#555" />
          <ellipse
            className="xmas-bulb"
            style={{
              animationDelay: `${((i * 7) % 10) * 0.18}s`,
              color: BULB_COLORS[i % BULB_COLORS.length],
            }}
            cx="18"
            cy="13.5"
            rx="4"
            ry="6"
            fill="currentColor"
          />
        </svg>
      ))}
    </div>
  )
}

export function ChristmasDecor() {
  return (
    <div className="xmas" aria-hidden="true">
      <style>{CSS}</style>
      <div className="xmas-snow">
        {Array.from({ length: DOTS }, (_, i) => (
          <span
            key={`d${i}`}
            className="xmas-dot"
            style={fallStyle(fall(i, 0), 3 + Math.round(rand(i, 2) * 5))}
          />
        ))}
        {Array.from({ length: FLAKES }, (_, i) => (
          <span
            key={`f${i}`}
            className="xmas-flake"
            style={fallStyle(fall(i, 100), 12 + Math.round(rand(i, 7) * 12))}
          >
            <Snowflake />
          </span>
        ))}
      </div>
      <div className="xmas-flight">
        <div className="xmas-arc">
          <Catamaran />
          <Gift color="#d62828" ribbon="#f2c230" delay="0s" left="12%" />
          <Gift color="#2e8b57" ribbon="#ffffff" delay="1.1s" left="16%" />
          <Gift color="#3fa9ff" ribbon="#ffd23f" delay="2.2s" left="10%" />
        </div>
      </div>
      <Tree />
    </div>
  )
}

const LIGHTS_CSS = `
.xmas-lights{position:absolute;left:0;right:0;top:100%;height:22px;display:flex;overflow:hidden;pointer-events:none}
.xmas-lights svg{flex:none;width:36px;height:22px}
.xmas-bulb{animation:xmas-bulb 1.8s ease-in-out infinite;filter:drop-shadow(0 0 5px currentColor)}
@keyframes xmas-bulb{0%,100%{opacity:1}50%{opacity:.35}}
@media (prefers-reduced-motion:reduce){.xmas-bulb{animation:none}}
`

const CSS = `
.xmas{position:fixed;inset:0;z-index:30;pointer-events:none;overflow:hidden}
.xmas-snow>span{position:absolute;top:-30px;animation-name:xmas-fall;animation-timing-function:linear;animation-iteration-count:infinite}
.xmas-dot{border-radius:9999px;background:#a9c6ea;box-shadow:0 0 4px rgba(120,160,210,.6)}
.xmas-flake{color:#9dbbe4}
.xmas-flake svg{display:block;width:100%;height:100%;animation:xmas-spin 6s linear infinite}
.dark .xmas-dot{background:#fff;box-shadow:0 0 5px rgba(255,255,255,.7)}
.dark .xmas-flake{color:#fff}
@keyframes xmas-fall{from{transform:translate3d(0,0,0)}to{transform:translate3d(var(--drift),calc(100vh + 40px),0)}}
@keyframes xmas-spin{to{transform:rotate(360deg)}}

.xmas-flight{position:absolute;top:84px;left:0;width:100%;
  animation:xmas-fly 20s linear 1s infinite;transform:translateX(-540px)}
.xmas-arc{position:relative;width:max-content;animation:xmas-arc 20s ease-in-out 1s infinite}
.xmas-svg{display:block;width:340px;height:auto;filter:drop-shadow(0 6px 8px rgba(0,0,0,.2))}
@media (min-width:768px){.xmas-flight{top:90px}.xmas-svg{width:580px}}
@keyframes xmas-fly{0%{transform:translateX(-540px)}60%,100%{transform:translateX(calc(100vw + 40px))}}
@keyframes xmas-arc{0%{transform:translateY(24px) rotate(-3deg)}30%{transform:translateY(0) rotate(0)}
  60%,100%{transform:translateY(-10px) rotate(-3deg)}}

.xmas-gift{position:absolute;top:55%;width:18px;height:18px;opacity:0;animation:xmas-drop 3.3s ease-in infinite}
@media (min-width:768px){.xmas-gift{width:24px;height:24px}}
@keyframes xmas-drop{0%{opacity:0;transform:translate(0,0) rotate(0)}8%{opacity:1}
  70%{opacity:1}100%{opacity:0;transform:translate(-40px,260px) rotate(-200deg)}}

.xmas-bob{animation:xmas-bob .6s ease-in-out infinite}
@keyframes xmas-bob{0%,100%{transform:translateY(0)}50%{transform:translateY(-3px)}}
.xmas-leg-a,.xmas-leg-b{transform-box:fill-box;transform-origin:50% 0}
.xmas-leg-a{animation:xmas-leg .6s ease-in-out infinite}
.xmas-leg-b{animation:xmas-leg .6s ease-in-out infinite reverse}
@keyframes xmas-leg{0%,100%{transform:rotate(28deg)}50%{transform:rotate(-28deg)}}
.xmas-nose{animation:xmas-nose 1.2s ease-in-out infinite;filter:drop-shadow(0 0 5px #ff4d4d)}
@keyframes xmas-nose{0%,100%{opacity:1}50%{opacity:.55}}
.xmas-sleigh{animation:xmas-bob 1.2s ease-in-out infinite}
.xmas-wave{transform-box:fill-box;transform-origin:0% 100%;animation:xmas-wave .9s ease-in-out infinite}
@keyframes xmas-wave{0%,100%{transform:rotate(-12deg)}50%{transform:rotate(14deg)}}
.xmas-spark{transform-box:fill-box;transform-origin:center;animation:xmas-spark 1.2s ease-in-out infinite}
@keyframes xmas-spark{0%,100%{opacity:0;transform:scale(.5)}50%{opacity:1;transform:scale(1.15)}}
.xmas-blink{animation:xmas-blink 1.5s ease-in-out infinite}
@keyframes xmas-blink{0%,100%{opacity:1}50%{opacity:.3}}

.xmas-tree{position:absolute;left:14px;bottom:10px;width:96px;height:auto;display:none;
  filter:drop-shadow(0 6px 10px rgba(0,0,0,.25))}
@media (min-width:1024px){.xmas-tree{display:block}}
.xmas-star{transform-box:fill-box;transform-origin:center;animation:xmas-star 2s ease-in-out infinite;
  filter:drop-shadow(0 0 6px #ffd23f)}
@keyframes xmas-star{0%,100%{transform:scale(1) rotate(0)}50%{transform:scale(1.18) rotate(8deg)}}

@media (prefers-reduced-motion:reduce){.xmas{display:none}}
`

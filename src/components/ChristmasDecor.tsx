import type { CSSProperties } from 'react'

// Festival decoration: Santa's sleigh and reindeer fly across now and then, with light snow.
// Pure CSS animation, no JavaScript. Hidden for people who ask their device to reduce motion.

const FLAKES = 28

// Fixed pseudo-random spread so the server and every visitor get the same flakes
function flake(i: number) {
  const r = (n: number) => (((Math.sin(i * 12.9898 + n * 78.233) * 43758.5453) % 1) + 1) % 1
  return {
    left: `${(r(1) * 100).toFixed(2)}%`,
    size: 3 + Math.round(r(2) * 5),
    duration: 9 + r(3) * 9,
    delay: -r(4) * 18,
    drift: Math.round((r(5) - 0.5) * 80),
    opacity: 0.45 + r(6) * 0.45,
  }
}

function Reindeer({ x, delay, nose }: { x: number; delay: string; nose?: boolean }) {
  return (
    <g transform={`translate(${x} 0)`}>
      <g className="xmas-bob" style={{ animationDelay: delay }}>
        {/* legs: back pair, then front pair, swinging opposite ways */}
        <g stroke="#6b4320" strokeWidth="3.2" strokeLinecap="round">
          <line
            className="xmas-leg-a"
            style={{ animationDelay: delay }}
            x1="10"
            y1="52"
            x2="6"
            y2="68"
          />
          <line
            className="xmas-leg-b"
            style={{ animationDelay: delay }}
            x1="15"
            y1="53"
            x2="13"
            y2="69"
          />
          <line
            className="xmas-leg-b"
            style={{ animationDelay: delay }}
            x1="34"
            y1="53"
            x2="38"
            y2="69"
          />
          <line
            className="xmas-leg-a"
            style={{ animationDelay: delay }}
            x1="39"
            y1="52"
            x2="45"
            y2="67"
          />
        </g>
        {/* tail */}
        <ellipse cx="3" cy="44" rx="4" ry="3" fill="#f5efe6" />
        {/* body */}
        <ellipse cx="24" cy="47" rx="22" ry="9.5" fill="#8b5a2b" />
        <ellipse cx="26" cy="51" rx="13" ry="4" fill="#c79a6b" />
        {/* neck and head */}
        <path d="M38 44 L47 28 L54 31 L46 48 Z" fill="#8b5a2b" />
        <ellipse cx="54" cy="28" rx="8.5" ry="6" fill="#8b5a2b" />
        <ellipse cx="60" cy="30" rx="4.5" ry="3.6" fill="#a8723f" />
        <circle cx="53" cy="25.5" r="1.4" fill="#1d1208" />
        <path d="M47 24 l-5 -4 l4 0 z" fill="#6b4320" />
        {/* antlers */}
        <g stroke="#5a3718" strokeWidth="2.2" strokeLinecap="round" fill="none">
          <path d="M50 22 L46 10 M47.5 14 L42 11 M46.8 12 L48 6" />
          <path d="M55 22 L57 9 M56.4 13 L62 10 M57 10 L55 5" />
        </g>
        {/* collar with a bell */}
        <path d="M43 43 Q47 46 51 41" stroke="#c8102e" strokeWidth="3" fill="none" />
        <circle cx="47" cy="46" r="2.2" fill="#f2c230" />
        {nose ? (
          <circle className="xmas-nose" cx="64" cy="29.5" r="3" fill="#ff2a2a" />
        ) : (
          <circle cx="64" cy="29.5" r="2.2" fill="#2a1a0c" />
        )}
      </g>
    </g>
  )
}

function Sleigh() {
  return (
    <svg viewBox="0 0 330 90" className="xmas-svg" aria-hidden="true" focusable="false">
      {/* sparkles trailing behind */}
      <g fill="#ffd54a">
        <path
          className="xmas-spark"
          style={{ animationDelay: '0s' }}
          d="M8 50 l2 5 5 2 -5 2 -2 5 -2 -5 -5 -2 5 -2z"
        />
        <path
          className="xmas-spark"
          style={{ animationDelay: '.4s' }}
          d="M24 34 l1.5 4 4 1.5 -4 1.5 -1.5 4 -1.5 -4 -4 -1.5 4 -1.5z"
        />
        <path
          className="xmas-spark"
          style={{ animationDelay: '.8s' }}
          d="M18 70 l1.2 3 3 1.2 -3 1.2 -1.2 3 -1.2 -3 -3 -1.2 3 -1.2z"
        />
      </g>

      {/* reins */}
      <path
        d="M128 52 Q170 40 205 46 Q240 52 262 44"
        stroke="#7a1a1a"
        strokeWidth="1.6"
        fill="none"
      />

      <g className="xmas-sleigh">
        {/* gift sack */}
        <path d="M44 46 Q40 22 58 18 Q74 20 70 46 Z" fill="#7b5230" />
        <path d="M54 19 q4 -6 8 0" stroke="#5a3a1e" strokeWidth="2" fill="none" />
        <rect x="47" y="30" width="9" height="9" rx="1" fill="#2e8b57" />
        <rect x="50.6" y="30" width="1.8" height="9" fill="#f2c230" />

        {/* Santa */}
        <g>
          <path d="M78 52 Q76 30 92 28 Q106 30 104 52 Z" fill="#d62828" />
          <rect x="78" y="44" width="26" height="4" fill="#2b2b2b" />
          <rect x="88" y="43.5" width="6" height="5" fill="#f2c230" />
          {/* waving arm */}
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
          {/* face, beard, hat */}
          <circle cx="92" cy="22" r="7.5" fill="#f6c9a5" />
          <path d="M84 22 Q85 36 92 37 Q99 36 100 22 Q96 27 92 27 Q88 27 84 22 Z" fill="#ffffff" />
          <circle cx="89.5" cy="20.5" r="1" fill="#2b1a10" />
          <circle cx="95" cy="20.5" r="1" fill="#2b1a10" />
          <circle cx="92.3" cy="23.5" r="1.6" fill="#e9967a" />
          <path d="M83 17 Q90 2 104 8 L98 16 Z" fill="#d62828" />
          <rect x="82" y="14.5" width="20" height="4.5" rx="2.2" fill="#ffffff" />
          <circle cx="105" cy="8.5" r="3.4" fill="#ffffff" />
        </g>

        {/* sleigh body */}
        <path
          d="M38 46 L128 46 Q136 46 134 56 Q130 70 110 70 L52 70 Q40 70 38 58 Z"
          fill="#b5121b"
        />
        <path d="M40 50 L130 50" stroke="#f2c230" strokeWidth="2" />
        <path
          d="M60 58 q6 -6 12 0 q6 6 12 0 q6 -6 12 0"
          stroke="#f2c230"
          strokeWidth="1.6"
          fill="none"
        />
        {/* runner */}
        <path
          d="M44 78 L126 78 Q140 78 142 66"
          stroke="#d4a017"
          strokeWidth="3.4"
          fill="none"
          strokeLinecap="round"
        />
        <path d="M60 70 L58 78 M110 70 L112 78" stroke="#d4a017" strokeWidth="2.6" />
      </g>

      <Reindeer x={186} delay="-.18s" />
      <Reindeer x={252} delay="0s" nose />
    </svg>
  )
}

export function ChristmasDecor() {
  return (
    <div className="xmas" aria-hidden="true">
      <style>{CSS}</style>
      <div className="xmas-snow">
        {Array.from({ length: FLAKES }, (_, i) => {
          const f = flake(i)
          return (
            <span
              key={i}
              style={
                {
                  left: f.left,
                  width: f.size,
                  height: f.size,
                  opacity: f.opacity,
                  animationDuration: `${f.duration.toFixed(1)}s`,
                  animationDelay: `${f.delay.toFixed(1)}s`,
                  '--drift': `${f.drift}px`,
                } as CSSProperties
              }
            />
          )
        })}
      </div>
      <div className="xmas-flight">
        <div className="xmas-arc">
          <Sleigh />
        </div>
      </div>
    </div>
  )
}

const CSS = `
.xmas{position:fixed;inset:0;z-index:30;pointer-events:none;overflow:hidden}
.xmas-snow span{position:absolute;top:-12px;border-radius:9999px;background:#a9c6ea;
  box-shadow:0 0 4px rgba(120,160,210,.6);animation-name:xmas-fall;animation-timing-function:linear;animation-iteration-count:infinite}
.dark .xmas-snow span{background:#fff;box-shadow:0 0 5px rgba(255,255,255,.7)}
@keyframes xmas-fall{from{transform:translate3d(0,0,0)}to{transform:translate3d(var(--drift),105vh,0)}}

.xmas-flight{position:absolute;top:66px;left:0;width:100%;
  animation:xmas-fly 32s linear 2s infinite;transform:translateX(-280px)}
.xmas-arc{animation:xmas-arc 32s ease-in-out 2s infinite}
.xmas-svg{display:block;width:190px;height:auto;filter:drop-shadow(0 6px 8px rgba(0,0,0,.18))}
@media (min-width:768px){.xmas-flight{top:70px}.xmas-svg{width:260px}}
@keyframes xmas-fly{0%{transform:translateX(-280px)}50%,100%{transform:translateX(calc(100vw + 40px))}}
@keyframes xmas-arc{0%{transform:translateY(10px) rotate(-3deg)}25%{transform:translateY(0) rotate(0)}
  50%,100%{transform:translateY(-6px) rotate(-3deg)}}

.xmas-bob{animation:xmas-bob .6s ease-in-out infinite}
@keyframes xmas-bob{0%,100%{transform:translateY(0)}50%{transform:translateY(-3px)}}
.xmas-leg-a,.xmas-leg-b{transform-box:fill-box;transform-origin:50% 0}
.xmas-leg-a{animation:xmas-leg .6s ease-in-out infinite}
.xmas-leg-b{animation:xmas-leg .6s ease-in-out infinite reverse}
@keyframes xmas-leg{0%,100%{transform:rotate(28deg)}50%{transform:rotate(-28deg)}}
.xmas-nose{animation:xmas-nose 1.2s ease-in-out infinite;filter:drop-shadow(0 0 4px #ff4d4d)}
@keyframes xmas-nose{0%,100%{opacity:1}50%{opacity:.55}}
.xmas-sleigh{animation:xmas-bob 1.2s ease-in-out infinite}
.xmas-wave{transform-box:fill-box;transform-origin:0% 100%;animation:xmas-wave .9s ease-in-out infinite}
@keyframes xmas-wave{0%,100%{transform:rotate(-12deg)}50%{transform:rotate(14deg)}}
.xmas-spark{animation:xmas-spark 1.2s ease-in-out infinite}
@keyframes xmas-spark{0%,100%{opacity:0;transform:scale(.6)}50%{opacity:1;transform:scale(1)}}
.xmas-spark{transform-box:fill-box;transform-origin:center}

@media (prefers-reduced-motion:reduce){.xmas{display:none}}
`

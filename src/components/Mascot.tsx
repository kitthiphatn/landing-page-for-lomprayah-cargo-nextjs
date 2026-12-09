'use client'

import { useEffect, useState } from 'react'

export type MascotLabels = {
  greeting: string
  sub: string
  contact: string
  close: string
  open: string
  line: string
  phone: string
  facebook: string
  track: string
}

export type MascotContact = {
  phone?: string | null
  lineUrl?: string | null
  facebookUrl?: string | null
}

const KEY = 'lp-mascot-hidden'
const NAVY = '#14284b'
const RED = '#d7192d'

// The Lomprayah robot: white helmet head, navy headphones, striped LOMPRAYAH jersey
function Robot({ hat, compact = false }: { hat: boolean; compact?: boolean }) {
  return (
    <svg
      viewBox={compact ? '22 0 156 128' : '0 0 200 262'}
      className="block h-full w-full overflow-visible"
      aria-hidden="true"
    >
      <defs>
        <radialGradient id="lpm-shell" cx="38%" cy="30%" r="75%">
          <stop offset="0" stopColor="#ffffff" />
          <stop offset="0.7" stopColor="#eef2f7" />
          <stop offset="1" stopColor="#cdd6e2" />
        </radialGradient>
        <radialGradient id="lpm-face" cx="45%" cy="35%" r="70%">
          <stop offset="0" stopColor="#ffffff" />
          <stop offset="1" stopColor="#f1ede6" />
        </radialGradient>
        <radialGradient id="lpm-cup" cx="35%" cy="30%" r="80%">
          <stop offset="0" stopColor="#2c4a80" />
          <stop offset="1" stopColor={NAVY} />
        </radialGradient>
      </defs>

      {!compact && (
        <g className="lpm-body">
          <ellipse
            cx="100"
            cy="252"
            rx="46"
            ry="7"
            fill="#081430"
            opacity="0.18"
            className="lpm-shadow"
          />
          {/* legs */}
          <g>
            <rect
              x="72"
              y="188"
              width="24"
              height="44"
              rx="11"
              fill="url(#lpm-shell)"
              stroke="#c5cfdc"
            />
            <rect
              x="104"
              y="188"
              width="24"
              height="44"
              rx="11"
              fill="url(#lpm-shell)"
              stroke="#c5cfdc"
            />
            <rect x="72" y="200" width="24" height="6" fill={NAVY} />
            <rect x="104" y="200" width="24" height="6" fill={NAVY} />
            <rect x="72" y="207" width="24" height="3" fill={RED} />
            <rect x="104" y="207" width="24" height="3" fill={RED} />
            <ellipse cx="82" cy="238" rx="17" ry="10" fill={NAVY} />
            <ellipse cx="118" cy="238" rx="17" ry="10" fill={NAVY} />
            <ellipse cx="78" cy="234" rx="7" ry="3" fill="#fff" opacity="0.25" />
            <ellipse cx="114" cy="234" rx="7" ry="3" fill="#fff" opacity="0.25" />
          </g>
          {/* left arm, holding still */}
          <g>
            <rect
              x="40"
              y="132"
              width="20"
              height="50"
              rx="10"
              fill="url(#lpm-shell)"
              stroke="#c5cfdc"
              transform="rotate(14 50 136)"
            />
            <rect x="40" y="146" width="20" height="5" fill={NAVY} transform="rotate(14 50 136)" />
            <rect x="40" y="152" width="20" height="3" fill={RED} transform="rotate(14 50 136)" />
            <circle cx="40" cy="186" r="11" fill="#fff" stroke="#c5cfdc" />
          </g>
          {/* torso: striped jersey */}
          <path
            d="M62 132 Q62 120 76 120 L124 120 Q138 120 138 132 L140 186 Q140 196 128 196 L72 196 Q60 196 60 186 Z"
            fill="url(#lpm-shell)"
            stroke="#c5cfdc"
          />
          <path d="M61 160 L139 160 L139.5 172 L60.5 172 Z" fill={NAVY} />
          <path d="M60.5 174 L139.5 174 L139.7 179 L60.3 179 Z" fill={RED} />
          <path d="M60.3 181 L139.7 181 L139.8 185 L60.2 185 Z" fill={NAVY} />
          <path
            d="M84 120 L100 134 L116 120"
            fill="none"
            stroke={NAVY}
            strokeWidth="4"
            strokeLinejoin="round"
          />
          <text
            x="100"
            y="152"
            textAnchor="middle"
            fontFamily="Arial, Helvetica, sans-serif"
            fontSize="11.5"
            fontWeight="800"
            fontStyle="italic"
            fill={NAVY}
          >
            LOMPRAYAH
          </text>
          {/* right arm, waving from the shoulder */}
          <g className="lpm-wave">
            <rect
              x="136"
              y="96"
              width="20"
              height="46"
              rx="10"
              fill="url(#lpm-shell)"
              stroke="#c5cfdc"
              transform="rotate(50 146 138)"
            />
            <rect
              x="136"
              y="112"
              width="20"
              height="5"
              fill={NAVY}
              transform="rotate(50 146 138)"
            />
            <rect x="136" y="118" width="20" height="3" fill={RED} transform="rotate(50 146 138)" />
            <circle cx="180" cy="110" r="12" fill="#fff" stroke="#c5cfdc" />
          </g>
          <rect x="86" y="112" width="28" height="12" rx="5" fill={NAVY} />
        </g>
      )}

      <g className="lpm-head">
        {/* antenna */}
        <rect x="96" y="6" width="8" height="16" rx="4" fill="#dfe5ee" stroke="#c5cfdc" />
        <circle cx="100" cy="6" r="5" fill={RED} className="lpm-led" />
        {/* helmet */}
        <rect
          x="40"
          y="18"
          width="120"
          height="100"
          rx="48"
          fill="url(#lpm-shell)"
          stroke="#c5cfdc"
        />
        {/* forehead band */}
        <path d="M48 46 Q100 28 152 46 L154 56 Q100 40 46 56 Z" fill={NAVY} />
        <path d="M60 46 Q100 34 140 46" stroke="#3b82f6" strokeWidth="2.5" fill="none" />
        {/* face screen */}
        <rect x="55" y="54" width="90" height="58" rx="28" fill="url(#lpm-face)" />
        {/* brows */}
        <path
          d="M72 66 q9 -6 17 0"
          stroke="#2a2420"
          strokeWidth="3"
          fill="none"
          strokeLinecap="round"
        />
        <path
          d="M111 66 q9 -6 17 0"
          stroke="#2a2420"
          strokeWidth="3"
          fill="none"
          strokeLinecap="round"
        />
        {/* eyes */}
        <g className="lpm-eyes">
          <ellipse cx="81" cy="81" rx="9" ry="11" fill="#1d1b24" />
          <ellipse cx="119" cy="81" rx="9" ry="11" fill="#1d1b24" />
          <circle cx="84" cy="76" r="3.6" fill="#fff" />
          <circle cx="122" cy="76" r="3.6" fill="#fff" />
          <circle cx="78" cy="86" r="1.6" fill="#fff" opacity="0.8" />
          <circle cx="116" cy="86" r="1.6" fill="#fff" opacity="0.8" />
        </g>
        {/* cheeks */}
        <ellipse cx="67" cy="96" rx="7" ry="4" fill="#ff8aa0" opacity="0.45" />
        <ellipse cx="133" cy="96" rx="7" ry="4" fill="#ff8aa0" opacity="0.45" />
        {/* smile */}
        <path d="M89 95 Q100 109 111 95 Z" fill="#7a1f2b" />
        <path d="M94 101 Q100 106 106 101 Q100 98 94 101 Z" fill="#ff6b81" />
        {/* headphones */}
        <path
          d="M44 70 C40 14 160 14 156 70"
          stroke={NAVY}
          strokeWidth="8"
          fill="none"
          strokeLinecap="round"
        />
        <ellipse cx="38" cy="78" rx="14" ry="19" fill="url(#lpm-cup)" />
        <ellipse cx="162" cy="78" rx="14" ry="19" fill="url(#lpm-cup)" />
        <ellipse cx="36" cy="78" rx="6" ry="10" fill="#e8edf5" />
        <ellipse cx="164" cy="78" rx="6" ry="10" fill="#e8edf5" />
        {hat && (
          <g>
            <path d="M54 34 Q78 -18 150 4 Q128 8 146 34 Z" fill="#d7192d" />
            <path d="M118 8 Q140 -4 156 12 Q146 6 136 14 Z" fill="#b01226" />
            <rect x="48" y="28" width="104" height="14" rx="7" fill="#fff" stroke="#e3e7ee" />
            <circle cx="158" cy="14" r="9" fill="#fff" stroke="#e3e7ee" />
          </g>
        )}
      </g>
    </svg>
  )
}

export function Mascot({
  labels,
  contact,
  locale,
  hat = false,
}: {
  labels: MascotLabels
  contact?: MascotContact | null
  locale: string
  hat?: boolean
}) {
  // null until mounted so the server render and the first client render agree
  const [hidden, setHidden] = useState<boolean | null>(null)
  const [menu, setMenu] = useState(false)
  // The greeting tucks itself away after a few seconds so it never sits over the page for long
  const [bubble, setBubble] = useState(true)

  useEffect(() => {
    const id = setTimeout(() => setBubble(false), 9000)
    return () => clearTimeout(id)
  }, [])

  useEffect(() => {
    let stored = false
    try {
      stored = sessionStorage.getItem(KEY) === '1'
    } catch {}
    // eslint-disable-next-line react-hooks/set-state-in-effect -- hidden-state lives in browser storage, readable only after hydration
    setHidden(stored)
  }, [])

  const hide = () => {
    setHidden(true)
    setMenu(false)
    setBubble(false)
    try {
      sessionStorage.setItem(KEY, '1')
    } catch {}
  }
  const show = () => {
    setHidden(false)
    try {
      sessionStorage.removeItem(KEY)
    } catch {}
  }

  if (hidden === null) return null

  const tel = contact?.phone ? `tel:${contact.phone.replace(/[^\d+]/g, '')}` : null
  const items = [
    { href: `/${locale}/track`, label: labels.track, icon: '📦', external: false },
    contact?.lineUrl && { href: contact.lineUrl, label: labels.line, icon: '💬', external: true },
    tel && { href: tel, label: labels.phone, icon: '📞', external: false },
    contact?.facebookUrl && {
      href: contact.facebookUrl,
      label: labels.facebook,
      icon: '👍',
      external: true,
    },
  ].filter(Boolean) as { href: string; label: string; icon: string; external: boolean }[]

  return (
    <div className="lpm fixed right-3 bottom-3 z-40 flex items-end gap-2 sm:right-5 sm:bottom-5">
      <style>{CSS}</style>

      {hidden ? (
        <button
          type="button"
          onClick={show}
          aria-label={labels.open}
          className="lpm-pop grid h-16 w-16 place-items-center rounded-full border border-line bg-surface p-1.5 shadow-[0_8px_24px_rgba(8,20,60,.25)] transition hover:scale-105"
        >
          <Robot hat={hat} compact />
        </button>
      ) : (
        <>
          {(bubble || menu) && (
            <div className="lpm-bubble relative mb-24 max-w-[200px] rounded-2xl rounded-br-sm border border-line bg-surface px-4 py-3 text-sm text-fg shadow-[0_10px_30px_rgba(8,20,60,.2)] sm:mb-32 sm:max-w-[230px]">
              <button
                type="button"
                onClick={hide}
                aria-label={labels.close}
                className="absolute -top-2.5 -left-2.5 grid h-6 w-6 place-items-center rounded-full border border-line bg-surface text-xs text-muted shadow hover:text-fg"
              >
                ✕
              </button>
              {menu ? (
                <ul className="grid gap-1">
                  {items.map((it) => (
                    <li key={it.href}>
                      <a
                        href={it.href}
                        {...(it.external && { target: '_blank', rel: 'noopener noreferrer' })}
                        className="flex items-center gap-2 rounded-lg px-2 py-1.5 font-medium hover:bg-chip"
                      >
                        <span aria-hidden="true">{it.icon}</span>
                        {it.label}
                      </a>
                    </li>
                  ))}
                </ul>
              ) : (
                <>
                  <p className="font-semibold">{labels.greeting}</p>
                  <p className="mt-0.5 text-muted">{labels.sub}</p>
                  <button
                    type="button"
                    onClick={() => setMenu(true)}
                    className="mt-2 rounded-full bg-navy px-3 py-1 text-xs font-semibold text-white hover:opacity-90"
                  >
                    {labels.contact}
                  </button>
                </>
              )}
            </div>
          )}
          <button
            type="button"
            onClick={() => {
              setBubble(true)
              setMenu((m) => !m)
            }}
            aria-label={labels.contact}
            aria-expanded={menu}
            className="lpm-pop h-[150px] w-[115px] cursor-pointer sm:h-[190px] sm:w-[145px]"
          >
            <span className="lpm-float block h-full w-full">
              <Robot hat={hat} />
            </span>
          </button>
        </>
      )}
    </div>
  )
}

const CSS = `
.lpm-pop { animation: lpm-pop .7s cubic-bezier(.2,1.4,.4,1) both; }
.lpm-bubble { animation: lpm-pop .5s .5s cubic-bezier(.2,1.4,.4,1) both; transform-origin: bottom right; }
.lpm-float { animation: lpm-float 3.2s ease-in-out infinite; }
.lpm-shadow { transform-origin: 100px 252px; animation: lpm-shadow 3.2s ease-in-out infinite; }
.lpm-wave { transform-origin: 146px 138px; animation: lpm-wave 2.4s ease-in-out infinite; }
.lpm-head { transform-origin: 100px 118px; animation: lpm-tilt 6s ease-in-out infinite; }
.lpm-eyes { transform-origin: 100px 81px; animation: lpm-blink 4.5s infinite; }
.lpm-led { animation: lpm-led 1.6s ease-in-out infinite; }
@keyframes lpm-pop { from { opacity: 0; transform: translateY(30px) scale(.6); } to { opacity: 1; transform: none; } }
@keyframes lpm-float { 0%,100% { transform: translateY(0); } 50% { transform: translateY(-8px); } }
@keyframes lpm-shadow { 0%,100% { transform: scale(1); opacity: .18; } 50% { transform: scale(.82); opacity: .1; } }
@keyframes lpm-wave { 0%,60%,100% { transform: rotate(0); } 10%,30%,50% { transform: rotate(14deg); } 20%,40% { transform: rotate(-6deg); } }
@keyframes lpm-tilt { 0%,100% { transform: rotate(0); } 30% { transform: rotate(-4deg); } 60% { transform: rotate(3deg); } }
@keyframes lpm-blink { 0%,92%,100% { transform: scaleY(1); } 95% { transform: scaleY(.1); } }
@keyframes lpm-led { 0%,100% { opacity: 1; } 50% { opacity: .35; } }
@media (prefers-reduced-motion: reduce) {
  .lpm *, .lpm { animation: none !important; }
}
`

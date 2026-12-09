'use client'

import { useEffect, useState } from 'react'

import cheer from '@/assets/mascot/cheer.webp'
import heart from '@/assets/mascot/heart.webp'
import point from '@/assets/mascot/point.webp'
import walk from '@/assets/mascot/walk.webp'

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
// Captain Lomprayah's poses; "point" faces left, toward the menu bubble beside him
const POSES = { cheer, heart, walk, point } as const
type Pose = keyof typeof POSES
const IDLE: Pose[] = ['cheer', 'heart', 'walk']

export function Mascot({
  labels,
  contact,
  locale,
}: {
  labels: MascotLabels
  contact?: MascotContact | null
  locale: string
}) {
  // null until mounted so the server render and the first client render agree
  const [hidden, setHidden] = useState<boolean | null>(null)
  const [menu, setMenu] = useState(false)
  // The greeting tucks itself away after a few seconds so it never sits over the page for long
  const [bubble, setBubble] = useState(true)
  const [idle, setIdle] = useState(0)

  useEffect(() => {
    let stored = false
    try {
      stored = sessionStorage.getItem(KEY) === '1'
    } catch {}
    // eslint-disable-next-line react-hooks/set-state-in-effect -- hidden-state lives in browser storage, readable only after hydration
    setHidden(stored)
    const bubbleTimer = setTimeout(() => setBubble(false), 9000)
    const poseTimer = setInterval(() => setIdle((n) => (n + 1) % IDLE.length), 4500)
    return () => {
      clearTimeout(bubbleTimer)
      clearInterval(poseTimer)
    }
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

  const pose: Pose = menu ? 'point' : IDLE[idle]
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
    <div className="lpm fixed right-2 bottom-2 z-40 flex items-end gap-1 sm:right-4 sm:bottom-4">
      <style>{CSS}</style>

      {hidden ? (
        <button
          type="button"
          onClick={show}
          aria-label={labels.open}
          className="lpm-pop h-16 w-16 overflow-hidden rounded-full border-2 border-white bg-[#dbe7f7] shadow-[0_8px_24px_rgba(8,20,60,.3)] transition hover:scale-105"
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={heart.src}
            alt=""
            className="h-[230%] w-full max-w-none object-cover object-top"
          />
        </button>
      ) : (
        <>
          {(bubble || menu) && (
            <div className="lpm-bubble relative mb-28 max-w-[200px] rounded-2xl rounded-br-sm border border-line bg-surface px-4 py-3 text-sm text-fg shadow-[0_10px_30px_rgba(8,20,60,.2)] sm:mb-36 sm:max-w-[230px]">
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
            className="lpm-pop relative h-[150px] w-[120px] cursor-pointer sm:h-[200px] sm:w-[160px]"
          >
            <span className="lpm-shadow absolute bottom-0 left-1/2 h-3 w-20 -translate-x-1/2 rounded-[50%] bg-[#081430]/20 blur-[2px]" />
            <span className="lpm-float absolute inset-0 bottom-2">
              {(Object.keys(POSES) as Pose[]).map((p) => (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  key={p}
                  src={POSES[p].src}
                  alt=""
                  className={`absolute inset-0 h-full w-full object-contain object-bottom drop-shadow-[0_6px_10px_rgba(8,20,60,.25)] transition-[opacity,transform] duration-500 ${
                    p === pose ? 'scale-100 opacity-100' : 'scale-90 opacity-0'
                  }`}
                />
              ))}
            </span>
          </button>
        </>
      )}
    </div>
  )
}

const CSS = `
.lpm-pop { animation: lpm-pop .7s cubic-bezier(.2,1.4,.4,1) both; }
.lpm-bubble { animation: lpm-pop .5s .4s cubic-bezier(.2,1.4,.4,1) both; transform-origin: bottom right; }
.lpm-float { animation: lpm-float 3s ease-in-out infinite; }
.lpm-shadow { animation: lpm-shadow 3s ease-in-out infinite; }
@keyframes lpm-pop { from { opacity: 0; transform: translateY(30px) scale(.6); } to { opacity: 1; transform: none; } }
@keyframes lpm-float { 0%,100% { transform: translateY(0); } 50% { transform: translateY(-10px); } }
@keyframes lpm-shadow { 0%,100% { transform: translateX(-50%) scale(1); opacity: 1; } 50% { transform: translateX(-50%) scale(.75); opacity: .6; } }
@media (prefers-reduced-motion: reduce) {
  .lpm *, .lpm { animation: none !important; transition: none !important; }
}
`

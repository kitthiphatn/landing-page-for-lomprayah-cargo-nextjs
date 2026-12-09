'use client'

import { useEffect, useState, type ReactNode } from 'react'

import { BRAND_ICONS, type BrandIcon } from './brandIcons'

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
  instagram: string
  tiktok: string
  youtube: string
  whatsapp: string
  email: string
  all: string
  track: string
}

export type MascotContact = {
  phone?: string | null
  lineId?: string | null
  lineUrl?: string | null
  email?: string | null
  whatsappUrl?: string | null
  facebookUrl?: string | null
  instagramUrl?: string | null
  tiktokUrl?: string | null
  youtubeUrl?: string | null
}

type Item = { href: string; label: string; icon: ReactNode; bg: string; external?: boolean }

// Small line glyphs for the non-brand rows, drawn white on a colored circle
function Glyph({ d }: { d: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      className="h-4 w-4"
      fill="none"
      stroke="#fff"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d={d} />
    </svg>
  )
}
const GLYPHS = {
  box: 'M21 8 12 3 3 8v8l9 5 9-5V8ZM3 8l9 5 9-5M12 13v8',
  phone:
    'M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1.9.4 1.8.7 2.7a2 2 0 0 1-.5 2.1L8 9.8a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.7.7a2 2 0 0 1 1.7 2Z',
  mail: 'M4 5h16a1 1 0 0 1 1 1v12a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1Zm17 1-9 7-9-7',
  more: 'M5 12h.01M12 12h.01M19 12h.01',
}

function Brand({ name }: { name: BrandIcon }) {
  return (
    <svg viewBox="0 0 24 24" className="h-4 w-4" fill="#fff" aria-hidden="true">
      <path d={BRAND_ICONS[name].path} />
    </svg>
  )
}

function lineHref(c: MascotContact): string | null {
  if (c.lineUrl) return c.lineUrl
  const id = c.lineId?.trim()
  if (!id) return null
  return id.startsWith('@')
    ? `https://line.me/R/ti/p/${encodeURIComponent(id)}`
    : `https://line.me/R/ti/p/~${encodeURIComponent(id)}`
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
  const c = contact ?? {}
  const brand = (name: BrandIcon, href: string | null | undefined, label: string): Item | null =>
    href
      ? { href, label, icon: <Brand name={name} />, bg: BRAND_ICONS[name].color, external: true }
      : null
  const items = [
    {
      href: `/${locale}#track`,
      label: labels.track,
      icon: <Glyph d={GLYPHS.box} />,
      bg: '#f2a516',
    },
    brand('line', lineHref(c), labels.line),
    c.phone && {
      href: `tel:${c.phone.replace(/[^\d+]/g, '')}`,
      label: `${labels.phone} ${c.phone}`,
      icon: <Glyph d={GLYPHS.phone} />,
      bg: '#14284b',
    },
    brand('whatsapp', c.whatsappUrl, labels.whatsapp),
    brand('facebook', c.facebookUrl, labels.facebook),
    brand('instagram', c.instagramUrl, labels.instagram),
    brand('tiktok', c.tiktokUrl, labels.tiktok),
    brand('youtube', c.youtubeUrl, labels.youtube),
    c.email && {
      href: `mailto:${c.email}`,
      label: labels.email,
      icon: <Glyph d={GLYPHS.mail} />,
      bg: '#0e7c86',
    },
    {
      href: `/${locale}/contact`,
      label: labels.all,
      icon: <Glyph d={GLYPHS.more} />,
      bg: '#64748b',
    },
  ].filter(Boolean) as Item[]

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
            <div className="lpm-bubble relative mb-28 max-w-[240px] rounded-2xl rounded-br-sm border border-line bg-surface px-4 py-3 text-sm text-fg shadow-[0_10px_30px_rgba(8,20,60,.2)] sm:mb-36 sm:max-w-[250px]">
              <button
                type="button"
                onClick={hide}
                aria-label={labels.close}
                className="absolute -top-2.5 -left-2.5 grid h-6 w-6 place-items-center rounded-full border border-line bg-surface text-xs text-muted shadow hover:text-fg"
              >
                ✕
              </button>
              {menu ? (
                <ul className="grid gap-0.5">
                  {items.map((it) => (
                    <li key={it.href}>
                      <a
                        href={it.href}
                        {...(it.external && { target: '_blank', rel: 'noopener noreferrer' })}
                        className="flex items-center gap-2.5 rounded-lg px-1.5 py-1.5 font-medium hover:bg-chip"
                      >
                        <span
                          className="grid h-7 w-7 shrink-0 place-items-center rounded-full"
                          style={{ background: it.bg }}
                        >
                          {it.icon}
                        </span>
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

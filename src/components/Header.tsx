import Link from 'next/link'
import type { ReactNode } from 'react'

import type { Locale } from '@/i18n/config'
import type { Dictionary } from '@/i18n/dictionaries'

import { LanguageSwitch } from './LanguageSwitch'
import { MobileMenu } from './MobileMenu'
import { ThemeToggle } from './ThemeToggle'

export function Header({
  locale,
  t,
  siteName,
  logo,
  decoration,
}: {
  locale: Locale
  t: Dictionary
  siteName: string
  logo?: { light: string; dark?: string | null } | null
  // Festival extra hung on the header, e.g. string lights
  decoration?: ReactNode
}) {
  const links = [
    { href: `/${locale}#track`, label: t.nav.track },
    { href: `/${locale}/routes`, label: t.nav.routes },
    { href: `/${locale}/branches`, label: t.nav.branches },
    { href: `/${locale}/news`, label: t.nav.news },
    { href: `/${locale}/faq`, label: t.nav.faq },
    { href: `/${locale}/contact`, label: t.nav.contact },
  ]
  return (
    <header className="sticky top-0 z-40 border-b border-line bg-surface/90 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-4">
        <Link
          href={`/${locale}`}
          className="flex min-w-0 items-center gap-2 font-display text-base font-bold whitespace-nowrap text-navy sm:text-lg"
        >
          {logo ? (
            <>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={logo.light}
                alt={siteName}
                className={`h-10 w-auto max-w-[180px] object-contain ${logo.dark ? 'dark:hidden' : ''}`}
              />
              {logo.dark && (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  src={logo.dark}
                  alt={siteName}
                  className="hidden h-10 w-auto max-w-[180px] object-contain dark:block"
                />
              )}
            </>
          ) : (
            <>
              <svg
                className="shrink-0"
                width="28"
                height="20"
                viewBox="0 0 34 24"
                fill="currentColor"
                aria-hidden="true"
              >
                <path d="M4 14h26l-4 7H8z" />
                <rect x="10" y="7" width="12" height="6" rx="1" />
                <rect x="14" y="2" width="4" height="5" />
              </svg>
              <span className="truncate">{siteName}</span>
            </>
          )}
        </Link>
        <nav className="hidden items-center gap-6 text-sm font-medium md:flex">
          {links.map((l) => (
            <Link key={l.href} href={l.href} className="hover:text-navy">
              {l.label}
            </Link>
          ))}
        </nav>
        <div className="flex shrink-0 items-center gap-2">
          <LanguageSwitch locale={locale} label={t.language.switchTo} />
          <ThemeToggle labels={t.theme} />
          <MobileMenu links={links} labels={{ open: t.nav.menu, close: t.nav.close }} />
        </div>
      </div>
      {decoration}
    </header>
  )
}

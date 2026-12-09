import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import type { ReactNode } from 'react'

import '../globals.css'

import { AnnouncementBar } from '@/components/AnnouncementBar'
import { ChristmasDecor, ChristmasLights } from '@/components/ChristmasDecor'
import { Analytics } from '@/components/Analytics'
import { CookieConsent } from '@/components/CookieConsent'
import { Footer } from '@/components/Footer'
import { Header } from '@/components/Header'
import { Mascot } from '@/components/Mascot'
import { PopupSlides, type PopupSlide } from '@/components/PopupSlides'
import { ThemeProvider } from '@/components/ThemeProvider'
import { isLocale, locales } from '@/i18n/config'
import { getDictionary } from '@/i18n/dictionaries'
import { isPreview } from '@/lib/content'
import { getSiteContent } from '@/lib/payload'
import { searchConsoleCode } from '@/lib/searchConsole'
import { activeFestival, activeThemeColors, themeCss } from '@/lib/theme'

// /favicon.ico serves the default ship icon until a favicon is uploaded in Site settings
const DEFAULT_ICON = '/favicon.ico'

function mediaUrl(m: unknown): string | null {
  return m && typeof m === 'object' && 'url' in m && typeof m.url === 'string' ? m.url : null
}

// Refresh at least once a minute; admin edits also refresh immediately via the globals' hooks
export const revalidate = 60

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }))
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>
}): Promise<Metadata> {
  const { locale } = await params
  if (!isLocale(locale)) return {}
  const t = getDictionary(locale)
  const content = await getSiteContent(locale)
  const favicon = content?.settings.favicon
  // Served squared by /site-icon.png; the version busts browser and Google caches on a new upload
  const icon =
    favicon && typeof favicon === 'object'
      ? `/site-icon.png?v=${encodeURIComponent(favicon.updatedAt)}`
      : null
  const verification = searchConsoleCode(content?.settings.searchConsoleVerification)
  const description = content?.settings.hero?.subtitle || t.hero.subtitle
  const logo = mediaUrl(content?.settings.logo)
  return {
    verification: verification ? { google: verification } : undefined,
    icons: icon ? { icon, apple: icon } : { icon: DEFAULT_ICON },
    metadataBase: new URL(process.env.NEXT_PUBLIC_SERVER_URL || 'http://localhost:3005'),
    title: { default: 'Lomprayah Cargo', template: '%s · Lomprayah Cargo' },
    description,
    openGraph: {
      siteName: 'Lomprayah Cargo',
      description,
      locale: locale === 'th' ? 'th_TH' : 'en_US',
      ...(logo && { images: [logo] }),
    },
    // Pages that set their own alternates replace this; the home page relies on it. Without a
    // canonical, Google reports the home page as "Duplicate without user-selected canonical".
    alternates: {
      canonical: `/${locale}`,
      languages: { th: '/th', en: '/en', 'x-default': '/th' },
    },
  }
}

export default async function LocaleLayout({
  children,
  params,
}: {
  children: ReactNode
  params: Promise<{ locale: string }>
}) {
  const { locale } = await params
  if (!isLocale(locale)) notFound()

  const t = getDictionary(locale)
  const content = await getSiteContent(locale)
  const preview = await isPreview()
  const siteName = content?.settings.siteName || 'Lomprayah Cargo'
  const logoLight = mediaUrl(content?.settings.logo)
  const logo = logoLight ? { light: logoLight, dark: mediaUrl(content?.settings.logoDark) } : null
  const popup = content?.popup
  const popupSlides: PopupSlide[] = (popup?.enabled ? (popup.slides ?? []) : []).flatMap((s) =>
    s.image && typeof s.image === 'object' && s.image.url
      ? [
          {
            src: s.image.url,
            mobileSrc:
              s.mobileImage && typeof s.mobileImage === 'object' ? s.mobileImage.url : null,
            alt: s.image.alt || '',
            link: s.link,
          },
        ]
      : [],
  )
  const themeColors = activeThemeColors(content?.settings)
  const decoration = activeFestival(content?.settings)?.decoration
  const brand =
    !themeColors && content?.settings.primaryColor && content.settings.primaryColor !== 'navy'
      ? `brand-${content.settings.primaryColor}`
      : ''

  return (
    <html lang={locale} suppressHydrationWarning>
      <body className={`min-h-dvh overflow-x-clip bg-bg text-fg antialiased ${brand}`}>
        {themeColors && <style>{themeCss(themeColors)}</style>}
        <ThemeProvider>
          {preview && (
            <div className="flex items-center justify-center gap-3 bg-sun px-4 py-1.5 text-sm font-medium text-on-sun">
              {t.preview.banner}
              <a href={`/preview/exit?path=/${locale}`} className="underline">
                {t.preview.exit}
              </a>
            </div>
          )}
          <AnnouncementBar data={content?.announcement} />
          <Header
            locale={locale}
            t={t}
            siteName={siteName}
            logo={logo}
            decoration={decoration === 'christmas' ? <ChristmasLights /> : null}
          />
          <main>{children}</main>
          <Footer locale={locale} t={t} settings={content?.settings} siteName={siteName} />
          {popupSlides.length > 0 && (
            <PopupSlides
              slides={popupSlides}
              version={popup?.updatedAt ?? ''}
              frequency={popup?.frequency === 'session' ? 'session' : 'day'}
              startsAt={popup?.startsAt}
              endsAt={popup?.endsAt}
              autoplaySeconds={popup?.autoplay ? (popup.autoplaySeconds ?? 5) : null}
              framed={popup?.framed ?? true}
              labels={t.popup}
            />
          )}
          {decoration === 'christmas' && <ChristmasDecor />}
          <Mascot
            locale={locale}
            labels={t.mascot}
            contact={content?.settings.contact}
            hat={decoration === 'christmas'}
          />
          <CookieConsent
            t={t.cookie}
            message={content?.cookie.message}
            policyUrl={content?.cookie.policyUrl}
          />
          {!preview && content?.settings.analyticsId && (
            <Analytics id={content.settings.analyticsId.trim()} />
          )}
        </ThemeProvider>
      </body>
    </html>
  )
}

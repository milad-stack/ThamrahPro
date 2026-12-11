import { ArrowLeft, ArrowRight, Globe } from 'lucide-react';
import { content } from '../content';
import { privacy } from '../privacy-content';
import { SITE_URL } from '../site-meta';

export function privacyMetadata(locale) {
  const p = privacy[locale];
  const path = locale === 'ar' ? '/ar/privacy' : '/privacy';
  return {
    metadataBase: new URL(SITE_URL),
    title: p.metaTitle,
    description: p.metaDescription,
    alternates: {
      canonical: path,
      languages: { en: '/privacy', ar: '/ar/privacy', 'x-default': '/privacy' },
    },
    openGraph: { type: 'website', url: `${SITE_URL}${path}`, siteName: 'Thamrah Pro', title: p.metaTitle, description: p.metaDescription },
    twitter: { card: 'summary', title: p.metaTitle, description: p.metaDescription },
    robots: { index: true, follow: true },
  };
}

export default function PrivacyPage({ locale }) {
  const t = content[locale];
  const p = privacy[locale];
  const isAr = locale === 'ar';
  const Arrow = isAr ? ArrowRight : ArrowLeft;
  const home = isAr ? '/ar' : '/';

  return (
    <>
      <a href="#main" className="skip-link">
        {t.skipToContent}
      </a>
      <header className="border-b border-hairline bg-white">
        <div className="mx-auto flex max-w-4xl items-center justify-between gap-4 px-4 py-3 sm:px-6">
          <a href={home} className="shrink-0" aria-label={t.legalName}>
            <img src="/logo-color.svg" alt={t.legalName} width="176" height="40" className="h-9 w-auto sm:h-10" />
          </a>
          <a
            href={isAr ? '/privacy' : '/ar/privacy'}
            hrefLang={isAr ? 'en' : 'ar'}
            lang={isAr ? 'en' : 'ar'}
            className="flex items-center gap-1.5 rounded-lg px-3 py-2 text-sm font-medium text-navy transition hover:bg-mist"
          >
            <Globe className="h-4 w-4" aria-hidden="true" />
            <span className={isAr ? 'font-sans' : 'font-arabic'}>{t.otherLangLabel}</span>
          </a>
        </div>
      </header>

      <main id="main" tabIndex={-1} className="mx-auto max-w-4xl px-4 py-14 sm:px-6 md:py-20">
        <h1 className="text-3xl font-bold text-navy md:text-4xl">{p.title}</h1>
        <p className="mt-3 text-sm text-slate2">
          {p.updatedLabel}: {p.updated}
        </p>
        <p className="mt-8 leading-8 text-graphite">{p.intro}</p>
        {p.sections.map((section) => (
          <section key={section.heading} className="mt-10">
            <h2 className="text-xl font-semibold text-navy">{section.heading}</h2>
            {section.paragraphs.map((text) => (
              <p key={text} className="mt-3 leading-8 text-graphite">
                {text}
              </p>
            ))}
          </section>
        ))}
        <a href={home} className="mt-12 inline-flex items-center gap-2 font-semibold text-navy hover:underline">
          <Arrow className="h-4 w-4" aria-hidden="true" />
          {p.back}
        </a>
      </main>

      <footer className="bg-navy-950 text-xs text-white/50">
        <p className="mx-auto max-w-4xl px-4 py-5 sm:px-6">
          © 2026 {t.legalName}. {t.footer.rights}
        </p>
      </footer>
    </>
  );
}

import '../globals.css';
import Script from 'next/script';
import { Analytics } from '@vercel/analytics/next';
import { montserrat, plexArabic } from '../fonts';
import { organizationJsonLd } from '../site-meta';
import ContactClickTracking from './ContactClickTracking';

// Google Analytics 4 property "thamrahpro.com" (web stream "Thamrah Pro Website").
const GA_MEASUREMENT_ID = 'G-XQT7P5D921';

export default function RootShell({ lang, dir, children }) {
  return (
    <html lang={lang} dir={dir} className={`${montserrat.variable} ${plexArabic.variable}`}>
      <body className="font-sans">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationJsonLd()) }}
        />
        {children}
        <Analytics />
        <ContactClickTracking />
        <Script
          src={`https://www.googletagmanager.com/gtag/js?id=${GA_MEASUREMENT_ID}`}
          strategy="afterInteractive"
        />
        <Script id="google-analytics" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', '${GA_MEASUREMENT_ID}');
          `}
        </Script>
      </body>
    </html>
  );
}

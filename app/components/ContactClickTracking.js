'use client';
import { useEffect } from 'react';
import { trackEvent } from '../analytics';

// Records clicks on WhatsApp, phone and email links anywhere on the page
// as a GA4 "contact" event, with the method and where on the page it was.
export default function ContactClickTracking() {
  useEffect(() => {
    const onClick = (e) => {
      const link = e.target.closest('a[href]');
      if (!link) return;
      const href = link.getAttribute('href');
      let method = null;
      if (href.startsWith('https://wa.me/')) method = 'whatsapp';
      else if (href.startsWith('tel:')) method = 'phone';
      else if (href.startsWith('mailto:')) method = 'email';
      if (!method) return;
      const section = link.closest('section[id], header, footer, nav');
      trackEvent('contact', {
        method,
        location: section ? section.id || section.tagName.toLowerCase() : 'page',
        language: document.documentElement.lang,
      });
    };
    document.addEventListener('click', onClick);
    return () => document.removeEventListener('click', onClick);
  }, []);
  return null;
}

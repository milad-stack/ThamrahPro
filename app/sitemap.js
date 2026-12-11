export default function sitemap() {
  const home = { en: 'https://thamrahpro.com/', ar: 'https://thamrahpro.com/ar' };
  const privacy = { en: 'https://thamrahpro.com/privacy', ar: 'https://thamrahpro.com/ar/privacy' };
  return [
    { url: 'https://thamrahpro.com/', lastModified: new Date(), changeFrequency: 'monthly', priority: 1, alternates: { languages: home } },
    { url: 'https://thamrahpro.com/ar', lastModified: new Date(), changeFrequency: 'monthly', priority: 0.9, alternates: { languages: home } },
    { url: 'https://thamrahpro.com/privacy', lastModified: new Date(), changeFrequency: 'yearly', priority: 0.3, alternates: { languages: privacy } },
    { url: 'https://thamrahpro.com/ar/privacy', lastModified: new Date(), changeFrequency: 'yearly', priority: 0.3, alternates: { languages: privacy } },
  ];
}

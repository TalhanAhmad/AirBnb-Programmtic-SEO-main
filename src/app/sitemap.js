/**
 * Dynamic Sitemap Generation
 * Route: /sitemap.xml
 */

import { getAllHotels } from '@/lib/api';
import { PAKISTAN_CITIES } from '@/lib/pseo';

export default async function sitemap() {
  const baseUrl = 'https://yourhotels.pk'; // Replace with your domain

  const entries = [
    {
      url: baseUrl,
      lastModified: new Date(),
      changeFrequency: 'daily',
      priority: 1,
    },
  ];

  // Add city listing pages
  PAKISTAN_CITIES.forEach(city => {
    entries.push({
      url: `${baseUrl}/${city.slug}/hotels`,
      lastModified: new Date(),
      changeFrequency: 'daily',
      priority: 0.8,
    });
  });

  // Add individual hotel pages
  const allHotels = await getAllHotels();
  allHotels.forEach(hotel => {
    entries.push({
      url: `${baseUrl}/${hotel.city}/hotels/${hotel.slug}`,
      lastModified: new Date(),
      changeFrequency: 'weekly',
      priority: 0.6,
    });
  });

  return entries;
}

/**
 * PSEO Utilities for Pakistan SEO Optimization
 */

// City names for SEO with Urdu translations
export const PAKISTAN_CITIES = [
  { slug: 'peshawar', name: 'Peshawar', urdu: 'پشاور' },
  { slug: 'lahore', name: 'Lahore', urdu: 'لاہور' },
  { slug: 'karachi', name: 'Karachi', urdu: 'کراچی' },
  { slug: 'islamabad', name: 'Islamabad', urdu: 'اسلام آباد' },
  { slug: 'multan', name: 'Multan', urdu: 'ملتان' },
  { slug: 'faisalabad', name: 'Faisalabad', urdu: 'فیصل آباد' },
  { slug: 'hyderabad', name: 'Hyderabad', urdu: 'حیدرآباد' },
  { slug: 'rawalpindi', name: 'Rawalpindi', urdu: 'راولپنڈی' },
  { slug: 'quetta', name: 'Quetta', urdu: 'کویٹہ' },
  { slug: 'gujranwala', name: 'Gujranwala', urdu: 'گجرانوالہ' },
];

/**
 * Generate dynamic meta tags for a page with Urdu keywords
 */
export function generateMetaTags({
  title,
  description,
  city,
  page = 1,
  hotelName = null,
}) {
  const baseUrl = 'https://yourhotels.pk'; // Replace with actual domain
  const cityData = PAKISTAN_CITIES.find(c => c.slug === city);
  const cityName = cityData?.name || city;
  const cityUrdu = cityData?.urdu || '';

  let pageTitle = title;
  let pageDescription = description;
  let keywords = '';

  if (hotelName) {
    pageTitle = `${hotelName} in ${cityName} - Best Hotel Rates & Reviews | ${cityUrdu} میں ہوٹل`;
    pageDescription = `Book ${hotelName} in ${cityName}, Pakistan. Compare prices, photos, reviews and book with us for the best rates. ${cityUrdu} میں ${hotelName} book کریں۔`;
    keywords = `${hotelName}, hotels in ${cityName}, ${cityName} accommodation, ${cityUrdu} میں ہوٹل, ${cityUrdu} ہوٹلز`;
  } else if (city) {
    pageTitle = `Best Hotels in ${cityName}, Pakistan - Book Now | ${cityUrdu} میں بہترین ہوٹلز`;
    pageDescription = `Find and compare the best hotels in ${cityName}. Browse luxury, budget and mid-range hotels with photos, reviews and instant booking. ${cityUrdu} میں ہوٹلز تلاش کریں۔`;
    keywords = `hotels in ${cityName}, ${cityName} hotels, best hotels ${cityName}, ${cityUrdu} میں ہوٹلز, ${cityUrdu} ہوٹل بکنگ`;
  }

  return {
    title: pageTitle,
    description: pageDescription,
    keywords,
    canonical: `${baseUrl}/${city}/hotels${hotelName ? `/${getHotelSlug(hotelName)}` : page > 1 ? `?page=${page}` : ''}`,
    ogTitle: pageTitle,
    ogDescription: pageDescription,
    ogImage: `${baseUrl}/og-image.jpg`,
  };
}

/**
 * Generate JSON-LD Schema Markup
 */
export function generateSchemaMarkup({
  type = 'HotelGroup', // HotelGroup or Hotel
  hotelData = null,
  city = null,
  hotels = [],
}) {
  const baseUrl = 'https://yourhotels.pk';
  const cityName = PAKISTAN_CITIES.find(c => c.slug === city)?.name || city;

  if (type === 'HotelGroup' && hotels.length > 0) {
    return {
      '@context': 'https://schema.org',
      '@type': 'ItemList',
      name: `Hotels in ${cityName}`,
      description: `List of available hotels in ${cityName}, Pakistan`,
      itemListElement: hotels.map((hotel, index) => ({
        '@type': 'ListItem',
        position: index + 1,
        item: {
          '@context': 'https://schema.org',
          '@type': 'Hotel',
          name: hotel.name,
          url: `${baseUrl}/${city}/hotels/${getHotelSlug(hotel.name)}`,
          address: {
            '@type': 'PostalAddress',
            streetAddress: hotel.address || '',
            addressLocality: cityName,
            addressRegion: 'Punjab',
            addressCountry: 'PK',
          },
          telephone: hotel.phone || '',
          image: hotel.image || `${baseUrl}/hotel-placeholder.jpg`,
          priceRange: hotel.priceRange || '$$',
          ratingValue: hotel.rating || 4,
          ratingCount: hotel.reviewCount || 0,
        },
      })),
    };
  }

  if (type === 'Hotel' && hotelData) {
    return {
      '@context': 'https://schema.org',
      '@type': 'Hotel',
      name: hotelData.name,
      description: hotelData.description || '',
      address: {
        '@type': 'PostalAddress',
        streetAddress: hotelData.address || '',
        addressLocality: cityName,
        addressRegion: 'Punjab',
        addressCountry: 'PK',
      },
      contactPoint: {
        '@type': 'ContactPoint',
        contactType: 'Customer Service',
        telephone: hotelData.phone || '',
        url: hotelData.website || '',
      },
      image: hotelData.images || [],
      priceRange: hotelData.priceRange || '$$',
      aggregateRating: {
        '@type': 'AggregateRating',
        ratingValue: hotelData.rating || 4,
        ratingCount: hotelData.reviewCount || 0,
      },
    };
  }

  return null;
}

/**
 * Convert hotel name to URL slug
 */
export function getHotelSlug(hotelName) {
  return hotelName
    .toLowerCase()
    .replace(/[^\w\s-]/g, '')
    .replace(/\s+/g, '-')
    .replace(/-+/g, '-')
    .trim();
}

/**
 * Format city name from slug
 */
export function getCityName(slug) {
  return PAKISTAN_CITIES.find(c => c.slug === slug)?.name || slug;
}

/**
 * Generate sitemap entries for all cities and hotels
 */
export async function generateSitemapEntries(hotels) {
  const baseUrl = 'https://yourhotels.pk';
  const entries = [];

  // Add city listing pages
  PAKISTAN_CITIES.forEach(city => {
    entries.push({
      url: `${baseUrl}/${city.slug}/hotels`,
      lastmod: new Date().toISOString().split('T')[0],
      changefreq: 'daily',
      priority: '0.8',
    });
  });

  // Add individual hotel pages
  if (hotels && Array.isArray(hotels)) {
    hotels.forEach(hotel => {
      entries.push({
        url: `${baseUrl}/${hotel.city}/hotels/${getHotelSlug(hotel.name)}`,
        lastmod: new Date().toISOString().split('T')[0],
        changefreq: 'weekly',
        priority: '0.6',
      });
    });
  }

  return entries;
}

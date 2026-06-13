/**
 * Mock Hotel API Service
 * Replace with actual API calls when ready
 */

// Mock hotel database
const MOCK_HOTELS = {
  peshawar: [
    {
      id: 1,
      name: 'Serena Peshawar',
      slug: 'serena-peshawar',
      city: 'peshawar',
      address: 'Khyber Rd, Peshawar',
      phone: '+92-91-111-119-000',
      website: 'https://serena.com.pk',
      description: 'Luxury 5-star hotel with world-class amenities in the heart of Peshawar.',
      image: 'https://via.placeholder.com/800x600?text=Serena+Peshawar',
      images: [
        'https://via.placeholder.com/800x600?text=Serena+Peshawar+1',
        'https://via.placeholder.com/800x600?text=Serena+Peshawar+2',
      ],
      price: 12000,
      priceRange: '$$$',
      rating: 4.8,
      reviewCount: 245,
      amenities: ['WiFi', 'Pool', 'Gym', 'Restaurant', 'Bar', 'Spa', 'Parking'],
      rooms: 120,
      checkinTime: '14:00',
      checkoutTime: '12:00',
    },
    {
      id: 2,
      name: 'Pearl Peshawar',
      slug: 'pearl-peshawar',
      city: 'peshawar',
      address: 'Jamrud Rd, Peshawar',
      phone: '+92-91-111-119-111',
      website: 'https://pearlhotels.pk',
      description: 'Mid-range 4-star hotel offering comfort and convenience.',
      image: 'https://via.placeholder.com/800x600?text=Pearl+Peshawar',
      images: [
        'https://via.placeholder.com/800x600?text=Pearl+Peshawar+1',
        'https://via.placeholder.com/800x600?text=Pearl+Peshawar+2',
      ],
      price: 5000,
      priceRange: '$$',
      rating: 4.4,
      reviewCount: 123,
      amenities: ['WiFi', 'Restaurant', 'Parking', 'AC', 'TV'],
      rooms: 80,
      checkinTime: '15:00',
      checkoutTime: '11:00',
    },
    {
      id: 3,
      name: 'Budget Inn Peshawar',
      slug: 'budget-inn-peshawar',
      city: 'peshawar',
      address: 'Saddar Bazaar, Peshawar',
      phone: '+92-91-111-119-222',
      website: 'https://budgetinn.pk',
      description: 'Affordable budget hotel for travelers on a tight budget.',
      image: 'https://via.placeholder.com/800x600?text=Budget+Inn+Peshawar',
      images: [
        'https://via.placeholder.com/800x600?text=Budget+Inn+1',
      ],
      price: 2000,
      priceRange: '$',
      rating: 3.8,
      reviewCount: 87,
      amenities: ['WiFi', 'AC', 'TV', 'Parking'],
      rooms: 40,
      checkinTime: '15:00',
      checkoutTime: '11:00',
    },
  ],
  lahore: [
    {
      id: 4,
      name: 'Marriott Lahore',
      slug: 'marriott-lahore',
      city: 'lahore',
      address: 'Mall Rd, Lahore',
      phone: '+92-42-111-119-000',
      website: 'https://marriott.com/hotels/lahore',
      description: 'Iconic 5-star luxury hotel in the heart of Lahore.',
      image: 'https://via.placeholder.com/800x600?text=Marriott+Lahore',
      images: [
        'https://via.placeholder.com/800x600?text=Marriott+Lahore+1',
      ],
      price: 15000,
      priceRange: '$$$',
      rating: 4.9,
      reviewCount: 512,
      amenities: ['WiFi', 'Pool', 'Gym', 'Restaurant', 'Bar', 'Spa', 'Parking', 'Conference'],
      rooms: 300,
      checkinTime: '14:00',
      checkoutTime: '12:00',
    },
    {
      id: 5,
      name: 'Avari Lahore',
      slug: 'avari-lahore',
      city: 'lahore',
      address: 'Shahrah-e-Quaid-e-Azam, Lahore',
      phone: '+92-42-111-119-111',
      website: 'https://avarihospitality.com',
      description: 'Luxury hotel with spectacular views and excellent service.',
      image: 'https://via.placeholder.com/800x600?text=Avari+Lahore',
      images: [
        'https://via.placeholder.com/800x600?text=Avari+Lahore+1',
      ],
      price: 13000,
      priceRange: '$$$',
      rating: 4.7,
      reviewCount: 398,
      amenities: ['WiFi', 'Pool', 'Gym', 'Restaurant', 'Bar', 'Spa', 'Parking'],
      rooms: 250,
      checkinTime: '14:00',
      checkoutTime: '12:00',
    },
  ],
  karachi: [
    {
      id: 6,
      name: 'Hilton Karachi',
      slug: 'hilton-karachi',
      city: 'karachi',
      address: 'Dr. Zia Ud Din Ahmed Rd, Karachi',
      phone: '+92-21-111-119-000',
      website: 'https://hilton.com/en/hotels/karachi',
      description: 'Premier 5-star hotel with sea views in Karachi.',
      image: 'https://via.placeholder.com/800x600?text=Hilton+Karachi',
      images: [
        'https://via.placeholder.com/800x600?text=Hilton+Karachi+1',
      ],
      price: 14000,
      priceRange: '$$$',
      rating: 4.8,
      reviewCount: 456,
      amenities: ['WiFi', 'Pool', 'Gym', 'Restaurant', 'Bar', 'Spa', 'Parking', 'Beach Access'],
      rooms: 280,
      checkinTime: '14:00',
      checkoutTime: '12:00',
    },
  ],
  islamabad: [
    {
      id: 7,
      name: 'Pearl Continent Hotel Islamabad',
      slug: 'pearl-continent-hotel-islamabad',
      city: 'islamabad',
      address: 'Agha Khan Rd, Islamabad',
      phone: '+92-51-111-119-000',
      website: 'https://pearlcontinenthotel.com',
      description: 'Luxury 5-star hotel with stunning mountain views.',
      image: 'https://via.placeholder.com/800x600?text=Pearl+Continent',
      images: [
        'https://via.placeholder.com/800x600?text=Pearl+Continent+1',
      ],
      price: 16000,
      priceRange: '$$$',
      rating: 4.9,
      reviewCount: 567,
      amenities: ['WiFi', 'Pool', 'Gym', 'Restaurant', 'Bar', 'Spa', 'Parking', 'Garden'],
      rooms: 350,
      checkinTime: '14:00',
      checkoutTime: '12:00',
    },
  ],
  multan: [
    {
      id: 8,
      name: 'Ramada Multan',
      slug: 'ramada-multan',
      city: 'multan',
      address: 'Abdali Rd, Multan',
      phone: '+92-61-111-119-000',
      website: 'https://ramada.com',
      description: 'International 4-star hotel in Multan.',
      image: 'https://via.placeholder.com/800x600?text=Ramada+Multan',
      images: [
        'https://via.placeholder.com/800x600?text=Ramada+Multan+1',
      ],
      price: 8000,
      priceRange: '$$',
      rating: 4.5,
      reviewCount: 234,
      amenities: ['WiFi', 'Pool', 'Gym', 'Restaurant', 'Parking'],
      rooms: 150,
      checkinTime: '14:00',
      checkoutTime: '12:00',
    },
  ],
};

/**
 * Get all hotels for a city
 */
export async function getHotelsByCity(city) {
  // Simulate API delay
  await new Promise(resolve => setTimeout(resolve, 100));

  const hotels = MOCK_HOTELS[city] || [];
  return hotels;
}

/**
 * Get single hotel by city and slug
 */
export async function getHotelBySlug(city, slug) {
  // Simulate API delay
  await new Promise(resolve => setTimeout(resolve, 100));

  const hotels = MOCK_HOTELS[city] || [];
  const hotel = hotels.find(h => h.slug === slug);

  if (!hotel) {
    return null;
  }

  return hotel;
}

/**
 * Get all hotels for sitemap
 */
export async function getAllHotels() {
  const allHotels = [];
  for (const [city, hotels] of Object.entries(MOCK_HOTELS)) {
    allHotels.push(...hotels.map(h => ({ ...h, city })));
  }
  return allHotels;
}

/**
 * Filter hotels
 */
export function filterHotels(hotels, filters) {
  let filtered = [...hotels];

  if (filters.minPrice || filters.maxPrice) {
    filtered = filtered.filter(h => {
      if (filters.minPrice && h.price < filters.minPrice) return false;
      if (filters.maxPrice && h.price > filters.maxPrice) return false;
      return true;
    });
  }

  if (filters.minRating) {
    filtered = filtered.filter(h => h.rating >= filters.minRating);
  }

  if (filters.amenities && filters.amenities.length > 0) {
    filtered = filtered.filter(h =>
      filters.amenities.every(amenity => h.amenities.includes(amenity))
    );
  }

  if (filters.priceRange) {
    filtered = filtered.filter(h => h.priceRange === filters.priceRange);
  }

  return filtered;
}

/**
 * Sort hotels
 */
export function sortHotels(hotels, sortBy) {
  const sorted = [...hotels];

  switch (sortBy) {
    case 'price-low':
      return sorted.sort((a, b) => a.price - b.price);
    case 'price-high':
      return sorted.sort((a, b) => b.price - a.price);
    case 'rating':
      return sorted.sort((a, b) => b.rating - a.rating);
    case 'name':
      return sorted.sort((a, b) => a.name.localeCompare(b.name));
    default:
      return sorted;
  }
}

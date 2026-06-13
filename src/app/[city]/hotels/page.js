/**
 * City Hotels Listing Page
 * Route: /[city]/hotels
 */

import { Metadata } from 'next';
import { notFound } from 'next/navigation';
import Header from '@/app/components/header';
import Footer from '@/app/components/footer';
import HotelListing from '@/components/HotelListing';
import HotelFilter from '@/components/HotelFilter';
import SortDropdown from '@/components/SortDropdown';
import { isValidCity, getCityData } from '@/lib/cities';
import { getHotelsByCity, filterHotels, sortHotels } from '@/lib/api';
import { generateMetaTags, generateSchemaMarkup, getCityName } from '@/lib/pseo';

export async function generateMetadata({ params, searchParams }) {
  const { city } = await params;
  const sp = await searchParams;

  if (!isValidCity(city)) {
    return {};
  }

  const meta = generateMetaTags({
    city,
    page: sp?.page || 1,
  });

  return {
    title: meta.title,
    description: meta.description,
    keywords: meta.keywords,
    canonical: meta.canonical,
    openGraph: {
      title: meta.ogTitle,
      description: meta.ogDescription,
      image: meta.ogImage,
    },
  };
}

export async function generateStaticParams() {
  const { getAllCitySlugs } = await import('@/lib/cities');
  const cities = getAllCitySlugs();

  return cities.map(city => ({
    city,
  }));
}

export default async function CityHotelsPage({ params, searchParams }) {
  const { city } = await params;
  const sp = await searchParams;

  // Validate city
  if (!isValidCity(city)) {
    notFound();
  }

  // Get hotels
  const hotels = await getHotelsByCity(city);

  // Apply filters
  const filters = {
    minPrice: sp?.minPrice ? parseInt(sp.minPrice) : null,
    maxPrice: sp?.maxPrice ? parseInt(sp.maxPrice) : null,
    minRating: sp?.minRating ? parseFloat(sp.minRating) : 0,
    amenities: sp?.amenities ? sp.amenities.split(',') : [],
  };

  let filteredHotels = filterHotels(hotels, filters);

  // Apply sorting
  const sortBy = sp?.sort || 'name';
  filteredHotels = sortHotels(filteredHotels, sortBy);

  // Generate schema markup
  const schema = generateSchemaMarkup({
    type: 'HotelGroup',
    city,
    hotels: filteredHotels,
  });

  const cityName = getCityName(city);

  return (
    <>
      <Header />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
      />

      <main className="min-h-screen bg-gray-50">
        {/* Hero Section */}
        <div className="bg-gradient-to-r from-blue-600 to-blue-800 text-white py-12">
          <div className="max-w-6xl mx-auto px-4">
            <h1 className="text-4xl md:text-5xl font-bold mb-2">
              Hotels in {cityName}
            </h1>
            <p className="text-lg text-blue-100">
              Find and book the best hotels in {cityName}, Pakistan
            </p>
            <p className="text-sm text-blue-200 mt-2">
              {filteredHotels.length} hotel{filteredHotels.length !== 1 ? 's' : ''} available
            </p>
          </div>
        </div>

        {/* Main Content */}
        <div className="max-w-6xl mx-auto px-4 py-12">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {/* Sidebar - Filters */}
            <aside className="md:col-span-1">
              <HotelFilter city={city} />
            </aside>

            {/* Main Content - Hotels */}
            <section className="md:col-span-3">
              <div className="mb-6 flex justify-between items-center">
                <p className="text-gray-600">
                  Showing {filteredHotels.length} result{filteredHotels.length !== 1 ? 's' : ''}
                </p>
                <SortDropdown city={city} defaultSort={sortBy} />
              </div>

              <HotelListing hotels={filteredHotels} city={city} />
            </section>
          </div>
        </div>
      </main>

      <Footer />
    </>
  );
}

/**
 * Individual Hotel Detail Page
 * Route: /[city]/hotels/[hotelSlug]
 */

import { Metadata } from 'next';
import { notFound } from 'next/navigation';
import Link from 'next/link';
import Header from '@/app/components/header';
import Footer from '@/app/components/footer';
import BookingCard from '@/components/BookingCard';
import { isValidCity } from '@/lib/cities';
import { getHotelBySlug, getHotelsByCity } from '@/lib/api';
import { generateMetaTags, generateSchemaMarkup, getCityName } from '@/lib/pseo';
import { Star, MapPin, Phone, Globe, Clock, Users, Wifi, Wind, Dumbbell, Utensils, Wine, Droplet, ParkingMeter } from 'lucide-react';
// import Image from 'next/image';


const AMENITY_ICONS = {
  'WiFi': <Wifi size={20} />,
  'AC': <Wind size={20} />,
  'Gym': <Dumbbell size={20} />,
  'Restaurant': <Utensils size={20} />,
  'Bar': <Wine size={20} />,
  'Spa': <Droplet size={20} />,
  'Parking': <ParkingMeter size={20} />,
};

export async function generateMetadata({ params }) {
  const { city, hotelSlug } = await params;

  if (!isValidCity(city)) {
    return {};
  }

  const hotel = await getHotelBySlug(city, hotelSlug);

  if (!hotel) {
    return {};
  }

  const meta = generateMetaTags({
    city,
    hotelName: hotel.name,
  });

  return {
    title: meta.title,
    description: meta.description,
    keywords: meta.keywords,
    canonical: meta.canonical,
    openGraph: {
      title: meta.ogTitle,
      description: meta.ogDescription,
      image: hotel.image,
    },
  };
}

export async function generateStaticParams() {
  const { getAllCitySlugs } = await import('@/lib/cities');
  const cities = getAllCitySlugs();
  const params = [];

  for (const city of cities) {
    const hotels = await getHotelsByCity(city);
    hotels.forEach(hotel => {
      params.push({
        city,
        hotelSlug: hotel.slug,
      });
    });
  }

  return params;
}

export default async function HotelDetailPage({ params }) {
  const { city, hotelSlug } = await params;

  // Validate city
  if (!isValidCity(city)) {
    notFound();
  }

  // Get hotel
  const hotel = await getHotelBySlug(city, hotelSlug);

  if (!hotel) {
    notFound();
  }

  // Generate schema markup
  const schema = generateSchemaMarkup({
    type: 'Hotel',
    city,
    hotelData: hotel,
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
        {/* Breadcrumb */}
        <div className="bg-white border-b border-gray-200">
          <div className="max-w-6xl mx-auto px-4 py-4">
            <div className="flex items-center gap-2 text-sm text-gray-600">
              <Link href="/" className="text-blue-600 hover:underline">
                Home
              </Link>
              <span>/</span>
              <Link href={`/${city}/hotels`} className="text-blue-600 hover:underline">
                Hotels in {cityName}
              </Link>
              <span>/</span>
              <span className="text-gray-900 font-medium">{hotel.name}</span>
            </div>
          </div>
        </div>

        {/* Hero Section with Images */}
        <div className="bg-white py-8">
          <div className="max-w-6xl mx-auto px-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
              {/* Main Image */}
              <div className="rounded-lg overflow-hidden">
                <img
                  src={hotel.image}
                  alt={hotel.name}
                  className="w-full h-96 object-cover"
                />
              </div>

              {/* Gallery Thumbnails */}
              <div className="grid grid-cols-2 gap-4">
                {hotel.images?.slice(0, 4).map((img, idx) => (
                  <div key={idx} className="rounded-lg overflow-hidden">
                    <img
                      src={img}
                      alt={`${hotel.name} ${idx + 1}`}
                      className="w-full h-44 object-cover hover:opacity-90 transition-opacity cursor-pointer"
                    />
                  </div>
                ))}
              </div>
            </div>

            {/* Hotel Header */}
            <div className="mb-8">
              <h1 className="text-4xl font-bold text-gray-900 mb-2">{hotel.name}</h1>

              <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-4">
                <div className="flex items-center gap-4">
                  {/* Rating */}
                  <div className="flex items-center">
                    <div className="flex">
                      {[...Array(5)].map((_, i) => (
                        <Star
                          key={i}
                          size={20}
                          className={i < Math.floor(hotel.rating) ? 'fill-yellow-400 text-yellow-400' : 'text-gray-300'}
                        />
                      ))}
                    </div>
                    <span className="ml-2 font-semibold text-gray-900">{hotel.rating}</span>
                    <span className="ml-1 text-gray-600">({hotel.reviewCount} reviews)</span>
                  </div>

                  {/* Price Badge */}
                  <div className="inline-block bg-green-100 text-green-800 px-3 py-1 rounded-full text-sm font-semibold">
                    {hotel.priceRange}
                  </div>
                </div>

                {/* Price */}
                <div className="text-right">
                  <div className="text-4xl font-bold text-gray-900">
                    ${hotel.price}
                    <span className="text-lg font-normal text-gray-600">/night</span>
                  </div>
                </div>
              </div>

              {/* Address and Info */}
              <div className="flex items-start gap-2 text-gray-600 mb-2">
                <MapPin size={20} className="mt-1 text-blue-600" />
                <span>{hotel.address}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Main Content */}
        <div className="max-w-6xl mx-auto px-4 py-12">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Left Column - Main Content */}
            <section className="md:col-span-2">
              {/* Description */}
              <div className="bg-white rounded-lg p-6 mb-8">
                <h2 className="text-2xl font-bold text-gray-900 mb-4">About {hotel.name}</h2>
                <p className="text-gray-700 text-lg leading-relaxed mb-4">
                  {hotel.description}
                </p>
                <p className="text-gray-600">
                  Located in the heart of {cityName}, {hotel.name} offers world-class hospitality and modern amenities. 
                  With {hotel.rooms} beautifully appointed rooms and suites, we cater to both business and leisure travelers.
                </p>
              </div>

              {/* Amenities */}
              <div className="bg-white rounded-lg p-6 mb-8">
                <h2 className="text-2xl font-bold text-gray-900 mb-6">Amenities & Services</h2>
                <div className="grid grid-cols-2 md:grid-cols-3 gap-6">
                  {hotel.amenities.map(amenity => (
                    <div key={amenity} className="flex items-center gap-3">
                      <div className="text-blue-600">
                        {AMENITY_ICONS[amenity] || <span className="text-2xl">✓</span>}
                      </div>
                      <span className="text-gray-700">{amenity}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Check-in/out Times */}
              <div className="bg-white rounded-lg p-6 mb-8">
                <h2 className="text-2xl font-bold text-gray-900 mb-6">Check-in & Check-out</h2>
                <div className="grid grid-cols-2 gap-6">
                  <div className="flex items-center gap-3">
                    <Clock size={24} className="text-blue-600" />
                    <div>
                      <p className="text-sm text-gray-600">Check-in</p>
                      <p className="font-semibold text-gray-900">{hotel.checkinTime}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <Clock size={24} className="text-blue-600" />
                    <div>
                      <p className="text-sm text-gray-600">Check-out</p>
                      <p className="font-semibold text-gray-900">{hotel.checkoutTime}</p>
                    </div>
                  </div>
                </div>
              </div>
            </section>

            {/* Right Sidebar - Booking Card */}
            <aside>
              <BookingCard hotel={hotel} city={city} />
            </aside>
          </div>
        </div>
      </main>

      <Footer />
    </>
  );
}

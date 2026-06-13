/**
 * Hotel Listing Component
 */
'use client';

import Link from 'next/link';
import { Star, MapPin, DollarSign, Wifi, Wind, Dumbbell } from 'lucide-react';

const AMENITY_ICONS = {
  'WiFi': <Wifi size={16} />,
  'AC': <Wind size={16} />,
  'Gym': <Dumbbell size={16} />,
};

export default function HotelListing({ hotels, city }) {
  if (hotels.length === 0) {
    return (
      <div className="text-center py-12">
        <p className="text-gray-500 text-lg">No hotels found matching your criteria.</p>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {hotels.map(hotel => (
        <Link
          key={hotel.id}
          href={`/${city}/hotels/${hotel.slug}`}
          className="block"
        >
          <div className="border border-gray-200 rounded-lg overflow-hidden hover:shadow-lg transition-shadow duration-300">
            <div className="flex flex-col md:flex-row">
              {/* Image */}
              <div className="md:w-48 h-48 bg-gray-300 flex-shrink-0">
                <img
                  src={hotel.image}
                  alt={hotel.name}
                  className="w-full h-full object-cover"
                />
              </div>

              {/* Content */}
              <div className="flex-1 p-4 flex flex-col justify-between">
                <div>
                  <h3 className="text-xl font-bold text-gray-900 mb-2">{hotel.name}</h3>
                  
                  <div className="flex items-center text-gray-600 mb-3">
                    <MapPin size={16} className="mr-1" />
                    <span className="text-sm">{hotel.address}</span>
                  </div>

                  <p className="text-gray-600 text-sm line-clamp-2 mb-3">
                    {hotel.description}
                  </p>

                  {/* Amenities */}
                  <div className="flex gap-2 mb-3 flex-wrap">
                    {hotel.amenities.slice(0, 5).map(amenity => (
                      <span
                        key={amenity}
                        className="inline-flex items-center gap-1 px-2 py-1 bg-gray-100 text-gray-700 text-xs rounded"
                      >
                        {AMENITY_ICONS[amenity] || <span>•</span>}
                        {amenity}
                      </span>
                    ))}
                    {hotel.amenities.length > 5 && (
                      <span className="text-xs text-gray-500 px-2 py-1">
                        +{hotel.amenities.length - 5} more
                      </span>
                    )}
                  </div>
                </div>

                {/* Bottom section - Rating and Price */}
                <div className="flex items-center justify-between pt-3 border-t border-gray-200">
                  <div className="flex items-center gap-4">
                    {/* Rating */}
                    <div className="flex items-center">
                      <div className="flex">
                        {[...Array(5)].map((_, i) => (
                          <Star
                            key={i}
                            size={16}
                            className={i < Math.floor(hotel.rating) ? 'fill-yellow-400 text-yellow-400' : 'text-gray-300'}
                          />
                        ))}
                      </div>
                      <span className="ml-1 text-sm font-semibold">{hotel.rating}</span>
                      <span className="ml-1 text-xs text-gray-500">({hotel.reviewCount} reviews)</span>
                    </div>
                  </div>

                  {/* Price */}
                  <div className="text-right">
                    <div className="flex items-baseline gap-1">
                      <DollarSign size={16} className="text-green-600" />
                      <span className="text-2xl font-bold text-gray-900">{hotel.price}</span>
                      <span className="text-gray-600 text-sm">/night</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </Link>
      ))}
    </div>
  );
}

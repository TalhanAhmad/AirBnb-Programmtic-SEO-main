/**
 * Hotel Filter Component
 */
'use client';

import { useRouter, useSearchParams } from 'next/navigation';
import { useState } from 'react';
import { X } from 'lucide-react';

export default function HotelFilter({ city }) {
  const router = useRouter();
  const searchParams = useSearchParams();

  const [priceRange, setPriceRange] = useState(searchParams.get('maxPrice') || 20000);
  const [minRating, setMinRating] = useState(searchParams.get('minRating') || 0);
  const [selectedAmenities, setSelectedAmenities] = useState(
    searchParams.get('amenities')?.split(',').filter(Boolean) || []
  );

  const amenitiesList = [
    'WiFi',
    'Pool',
    'Gym',
    'Restaurant',
    'Bar',
    'Spa',
    'Parking',
    'AC',
    'TV',
    'Beach Access',
  ];

  const handlePriceChange = (e) => {
    setPriceRange(e.target.value);
  };

  const handleRatingChange = (rating) => {
    setMinRating(rating);
  };

  const handleAmenityToggle = (amenity) => {
    setSelectedAmenities(prev =>
      prev.includes(amenity)
        ? prev.filter(a => a !== amenity)
        : [...prev, amenity]
    );
  };

  const applyFilters = () => {
    const params = new URLSearchParams();
    params.set('maxPrice', priceRange);
    params.set('minRating', minRating);
    if (selectedAmenities.length > 0) {
      params.set('amenities', selectedAmenities.join(','));
    }
    router.push(`/${city}/hotels?${params.toString()}`);
  };

  const clearFilters = () => {
    setPriceRange(20000);
    setMinRating(0);
    setSelectedAmenities([]);
    router.push(`/${city}/hotels`);
  };

  const hasActiveFilters = priceRange !== 20000 || minRating !== 0 || selectedAmenities.length > 0;

  return (
    <div className="bg-white p-6 rounded-lg border border-gray-200">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-xl font-bold text-gray-900">Filters</h2>
        {hasActiveFilters && (
          <button
            onClick={clearFilters}
            className="text-sm text-blue-600 hover:text-blue-700 flex items-center gap-1"
          >
            <X size={16} />
            Clear all
          </button>
        )}
      </div>

      {/* Price Filter */}
      <div className="mb-8">
        <h3 className="font-semibold text-gray-900 mb-4">Price per Night</h3>
        <div className="space-y-2">
          <div className="flex items-center">
            <input
              type="range"
              min="0"
              max="50000"
              step="1000"
              value={priceRange}
              onChange={handlePriceChange}
              className="w-full"
            />
          </div>
          <div className="text-sm text-gray-600">
            Up to <span className="font-semibold text-gray-900">${priceRange}</span>
          </div>
        </div>
      </div>

      {/* Rating Filter */}
      <div className="mb-8">
        <h3 className="font-semibold text-gray-900 mb-4">Rating</h3>
        <div className="space-y-2">
          {[4.5, 4.0, 3.5, 3.0].map(rating => (
            <label key={rating} className="flex items-center cursor-pointer">
              <input
                type="radio"
                name="rating"
                value={rating}
                checked={parseFloat(minRating) === rating}
                onChange={() => handleRatingChange(rating)}
                className="w-4 h-4"
              />
              <span className="ml-2 text-sm text-gray-700">{rating}+ stars</span>
            </label>
          ))}
          <label className="flex items-center cursor-pointer">
            <input
              type="radio"
              name="rating"
              value="0"
              checked={minRating === 0}
              onChange={() => handleRatingChange(0)}
              className="w-4 h-4"
            />
            <span className="ml-2 text-sm text-gray-700">All ratings</span>
          </label>
        </div>
      </div>

      {/* Amenities Filter */}
      <div className="mb-8">
        <h3 className="font-semibold text-gray-900 mb-4">Amenities</h3>
        <div className="space-y-2 max-h-48 overflow-y-auto">
          {amenitiesList.map(amenity => (
            <label key={amenity} className="flex items-center cursor-pointer">
              <input
                type="checkbox"
                checked={selectedAmenities.includes(amenity)}
                onChange={() => handleAmenityToggle(amenity)}
                className="w-4 h-4 rounded"
              />
              <span className="ml-2 text-sm text-gray-700">{amenity}</span>
            </label>
          ))}
        </div>
      </div>

      {/* Action Buttons */}
      <button
        onClick={applyFilters}
        className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2 px-4 rounded-lg transition-colors"
      >
        Apply Filters
      </button>
    </div>
  );
}

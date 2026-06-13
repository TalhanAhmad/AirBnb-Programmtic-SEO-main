'use client';

import { useState } from 'react';
import BookingModal from './BookingModal';
import AvailabilityModal from './AvailabilityModal';
import { Phone, Globe, MapPin, Users } from 'lucide-react';

export default function BookingCard({ hotel, city }) {
  const [showBookingModal, setShowBookingModal] = useState(false);
  const [showAvailabilityModal, setShowAvailabilityModal] = useState(false);

  return (
    <>
      <div className="bg-white rounded-lg p-6 sticky top-4">
        <h3 className="text-xl font-bold text-gray-900 mb-4">Book This Hotel</h3>

        <div className="bg-blue-50 rounded-lg p-4 mb-4">
          <p className="text-sm text-gray-600 mb-1">Price per night</p>
          <p className="text-3xl font-bold text-gray-900">${hotel.price}</p>
        </div>

        <button
          onClick={() => setShowBookingModal(true)}
          className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 px-4 rounded-lg transition-colors mb-3"
        >
          Reserve Now
        </button>

        <button
          onClick={() => setShowAvailabilityModal(true)}
          className="w-full border-2 border-gray-300 hover:border-gray-400 text-gray-900 font-semibold py-3 px-4 rounded-lg transition-colors mb-6"
        >
          Check Availability
        </button>

        {/* Contact Info */}
        <div className="border-t border-gray-200 pt-6">
          <h4 className="font-semibold text-gray-900 mb-4">Contact Information</h4>

          <div className="space-y-3">
            {hotel.phone && (
              <a href={`tel:${hotel.phone}`} className="flex items-center gap-2 text-blue-600 hover:underline">
                <Phone size={18} />
                <span>{hotel.phone}</span>
              </a>
            )}

            {hotel.website && (
              <a href={hotel.website} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 text-blue-600 hover:underline">
                <Globe size={18} />
                <span>Visit Website</span>
              </a>
            )}

            <div className="flex items-start gap-2 text-gray-700 pt-2">
              <MapPin size={18} className="mt-1" />
              <span className="text-sm">{hotel.address}</span>
            </div>
          </div>
        </div>

        {/* Room Info */}
        <div className="border-t border-gray-200 mt-6 pt-6">
          <div className="flex items-center gap-2 text-gray-600">
            <Users size={18} />
            <span>{hotel.rooms} rooms available</span>
          </div>
        </div>
      </div>

      {/* Modals */}
      <BookingModal
        isOpen={showBookingModal}
        onClose={() => setShowBookingModal(false)}
        hotel={hotel}
        city={city}
      />
      <AvailabilityModal
        isOpen={showAvailabilityModal}
        onClose={() => setShowAvailabilityModal(false)}
        hotel={hotel}
      />
    </>
  );
}

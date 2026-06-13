'use client';

import { useState } from 'react';
import { X, Calendar, Users, Check } from 'lucide-react';

export default function AvailabilityModal({ isOpen, onClose, hotel }) {
  const [checkIn, setCheckIn] = useState('');
  const [checkOut, setCheckOut] = useState('');

  if (!isOpen) return null;

  // Mock availability data
  const getAvailability = () => {
    const today = new Date();
    const availability = [];
    
    for (let i = 0; i < 14; i++) {
      const date = new Date(today);
      date.setDate(date.getDate() + i);
      const dayIsAvailable = Math.random() > 0.3; // 70% availability
      
      availability.push({
        date: date.toISOString().split('T')[0],
        dateStr: date.toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' }),
        available: dayIsAvailable,
        roomsLeft: dayIsAvailable ? Math.floor(Math.random() * hotel.rooms) + 1 : 0,
      });
    }
    return availability;
  };

  const availability = getAvailability();
  const nights = checkIn && checkOut 
    ? Math.ceil((new Date(checkOut) - new Date(checkIn)) / (1000 * 60 * 60 * 24))
    : 0;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-lg max-w-2xl w-full max-h-96 overflow-y-auto">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-gray-200 sticky top-0 bg-white">
          <h2 className="text-xl font-bold text-gray-900">Room Availability</h2>
          <button
            onClick={onClose}
            className="text-gray-500 hover:text-gray-700 p-1"
          >
            <X size={24} />
          </button>
        </div>

        {/* Content */}
        <div className="p-6">
          <p className="text-gray-600 mb-4">
            Next 14 days availability at {hotel.name}
          </p>

          {/* Availability Calendar */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-6">
            {availability.map((day) => (
              <button
                key={day.date}
                onClick={() => {
                  if (!checkIn) setCheckIn(day.date);
                  else if (!checkOut) setCheckOut(day.date);
                }}
                disabled={!day.available}
                className={`p-3 rounded-lg text-center transition-colors ${
                  day.available
                    ? 'bg-green-50 border border-green-200 hover:bg-green-100 cursor-pointer'
                    : 'bg-gray-100 border border-gray-200 text-gray-400 cursor-not-allowed'
                }`}
              >
                <div className="text-xs font-semibold text-gray-700 mb-1">{day.dateStr}</div>
                {day.available ? (
                  <div>
                    <Check size={16} className="inline text-green-600 mr-1" />
                    <span className="text-xs text-green-700 font-semibold">
                      {day.roomsLeft} rooms
                    </span>
                  </div>
                ) : (
                  <span className="text-xs text-gray-500">Booked</span>
                )}
              </button>
            ))}
          </div>

          {/* Selected Dates */}
          {(checkIn || checkOut) && (
            <div className="bg-blue-50 p-4 rounded-lg mb-6">
              <p className="text-sm font-semibold text-gray-700 mb-2">Selected Dates:</p>
              <div className="space-y-1">
                {checkIn && <p className="text-sm"><span className="font-semibold">Check-in:</span> {new Date(checkIn).toLocaleDateString()}</p>}
                {checkOut && <p className="text-sm"><span className="font-semibold">Check-out:</span> {new Date(checkOut).toLocaleDateString()}</p>}
                {nights > 0 && <p className="text-sm"><span className="font-semibold">Duration:</span> {nights} nights</p>}
              </div>
            </div>
          )}

          {/* Legend */}
          <div className="border-t border-gray-200 pt-4">
            <p className="text-sm font-semibold text-gray-700 mb-2">Legend:</p>
            <div className="flex gap-4 text-xs">
              <div className="flex items-center gap-2">
                <div className="w-4 h-4 bg-green-100 border border-green-200 rounded"></div>
                <span>Available</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-4 h-4 bg-gray-100 border border-gray-200 rounded"></div>
                <span>Booked</span>
              </div>
            </div>
          </div>

          {/* Buttons */}
          <div className="flex gap-3 pt-4 border-t border-gray-200 mt-4">
            <button
              onClick={onClose}
              className="flex-1 px-4 py-2 border border-gray-300 text-gray-700 font-semibold rounded-lg hover:bg-gray-50 transition-colors"
            >
              Close
            </button>
            <button
              disabled={!checkIn || !checkOut}
              className="flex-1 px-4 py-2 bg-blue-600 hover:bg-blue-700 disabled:bg-gray-400 text-white font-semibold rounded-lg transition-colors"
            >
              Continue to Booking
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

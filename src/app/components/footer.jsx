'use client';

import {
   ChevronDown,
   Facebook,
   Twitter,
   Instagram
} from 'lucide-react';

export default function Footer() {
  const support = [
    'Help Center',
    'Get help with a safety issue',
    'AirCover',
    'Travel insurance',
    'Anti-discrimination',
    'Disability support',
    'Cancellation options',
    'Report neighborhood concern',
  ];

  const hosting = [
    'Airbnb your home',
    'Airbnb your experience',
    'Airbnb your service',
    'AirCover for Hosts',
    'Hosting resources',
    'Community forum',
    'Hosting responsibly',
    'Airbnb-friendly apartments',
    'Join a free hosting class',
    'Find a co-host',
    'Refer a host',
  ];

  const airbnb = [
    '2025 Summer Release',
    'Newsroom',
    'Careers',
    'Investors',
    'Gift cards',
    'Airbnb.org emergency stays',
  ];

  return (
    <footer className="bg-white border-t border-gray-200">
      {/* Links Section */}
      <div className="px-6 py-8 grid grid-cols-1 md:grid-cols-3 gap-8 border-b border-gray-200">
        {/* Support */}
        <div>
          <h3 className="font-bold text-gray-900 mb-4">Support</h3>
          <ul className="space-y-3">
            {support.map((item, idx) => (
              <li key={idx}>
                <a
                  href="#"
                  className="text-sm text-gray-600 hover:text-gray-900 transition"
                >
                  {item}
                </a>
              </li>
            ))}
          </ul>
        </div>

        {/* Hosting */}
        <div>
          <h3 className="font-bold text-gray-900 mb-4">Hosting</h3>
          <ul className="space-y-3">
            {hosting.map((item, idx) => (
              <li key={idx}>
                <a
                  href="#"
                  className="text-sm text-gray-600 hover:text-gray-900 transition"
                >
                  {item}
                </a>
              </li>
            ))}
          </ul>
        </div>

        {/* Airbnb */}
        <div>
          <h3 className="font-bold text-gray-900 mb-4">Airbnb</h3>
          <ul className="space-y-3">
            {airbnb.map((item, idx) => (
              <li key={idx}>
                <a
                  href="#"
                  className="text-sm text-gray-600 hover:text-gray-900 transition"
                >
                  {item}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Bottom Footer */}
      <div className="px-6 py-6 flex flex-col md:flex-row items-center justify-between gap-4">
        {/* Copyright */}
        <div className="text-sm text-gray-600">
          © 2026 Airbnb, Inc. ·
          <a href="#" className="text-gray-600 hover:text-gray-900 mx-2">
            Privacy
          </a>
          ·
          <a href="#" className="text-gray-600 hover:text-gray-900 mx-2">
            Terms
          </a>
          ·
          <a href="#" className="text-gray-600 hover:text-gray-900 mx-2">
            Your Privacy Choices
          </a>
        </div>

        {/* Right Actions */}
        <div className="flex items-center gap-4">
          {/* Language & Currency */}
          <button className="flex items-center gap-2 text-sm text-gray-600 hover:text-gray-900">
            <span>🌐</span>
            English (US)
          </button>

          <button className="flex items-center gap-2 text-sm text-gray-600 hover:text-gray-900">
            <span>💵</span>
            USD
          </button>
        </div>
      </div>
    </footer>
  );
}

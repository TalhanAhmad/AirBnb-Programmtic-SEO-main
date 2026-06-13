'use client';

import { useState } from 'react';
import { Search, Globe, Menu, ChevronDown } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';
import { PAKISTAN_CITIES } from '@/lib/pseo';

export default function Header() {
  const [searchFocus, setSearchFocus] = useState(false);
  const [citiesMenuOpen, setCitiesMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 bg-white shadow-sm">
      {/* Main Header */}
      <div className="flex items-center justify-between px-6 py-4 max-w-7xl mx-auto">
        <Link href="/">
          <div className="flex items-center gap-2 cursor-pointer hover:opacity-80 transition">
            <Image 
              src="/images.png" 
              alt="Airbnb Logo"
              width={32}
              height={32}
              className="h-8 w-auto"
            />
            <h1 className='text-xl font-bold text-red-500 hidden sm:block'>airbnb</h1>
          </div>
        </Link>

        {/* Navigation Menu */}
        <nav className="hidden md:flex items-center gap-8">
          <Link
            href="/"
            className="text-md font-bold text-gray-800 hover:text-gray-600"
          >
            Homes
          </Link>
          
          {/* Cities Dropdown */}
          <div className="relative">
            <button 
              onClick={() => setCitiesMenuOpen(!citiesMenuOpen)}
              className="text-md font-bold text-gray-800 hover:text-gray-600 flex items-center gap-1"
            >
              Hotels
              <ChevronDown size={16} />
            </button>
            {citiesMenuOpen && (
              <div className="absolute top-full mt-2 left-0 bg-white border border-gray-200 rounded-lg shadow-lg z-50 min-w-48">
                {PAKISTAN_CITIES.map(city => (
                  <Link
                    key={city.slug}
                    href={`/${city.slug}/hotels`}
                    className="block px-4 py-2 text-gray-700 hover:bg-gray-100 first:rounded-t-lg last:rounded-b-lg"
                    onClick={() => setCitiesMenuOpen(false)}
                  >
                    Hotels in {city.name}
                  </Link>
                ))}
              </div>
            )}
          </div>
          
          <div className="relative">
            <Link
              href="/Experiences"
              className="text-md font-bold text-gray-800 hover:text-gray-600 flex items-center gap-2"
            >
              Experiences
            </Link>
          </div>
          <div className="relative">
            <Link
              href="/Services"
              className="text-md font-bold text-gray-800 hover:text-gray-600 flex items-center gap-2"
            >
              Services
            </Link>
          </div>
        </nav>

        {/* Right Side Actions */}
        <div className="flex items-center gap-4">
          <a
            href="#"
            className="hidden md:inline text-sm font-bold text-gray-800 hover:text-gray-600"
          >
            Become a host
          </a>

          <button className="px-2 py-2 hover:bg-gray-100 rounded-full border border-gray-300 hover:shadow-lg transition">
            <Globe size={20} className="text-gray-900" />
          </button>

          <button className="flex items-center hover:bg-gray-100 gap-2 px-2 py-2 border border-gray-300 rounded-full hover:shadow-lg transition">
            <Menu size={20} className="text-gray-900" />
          </button>
        </div>
      </div>

      {/* Search Bar */}
      <div className="px-6 py-5">
        <div
          className={`flex items-center rounded-full border transition ${
            searchFocus
              ? 'border-gray-300 shadow-lg'
              : 'border-gray-300 shadow-sm'
          } bg-white`}
        >
          {/* Where */}
          <div className="flex-1 px-4 py-2 border-r border-gray-200">
            <p className="text-xs font-semibold text-gray-900">Where</p>
            <input
              type="text"
              placeholder="Search by city or landmark"
              className="text-sm text-gray-600 bg-transparent w-full outline-none placeholder-gray-500"
              onFocus={() => setSearchFocus(true)}
              onBlur={() => setSearchFocus(false)}
            />
          </div>

          {/* When */}
          <div className="hidden md:flex flex-1 px-4 py-2 border-r border-gray-200">
            <div>
              <p className="text-xs font-semibold text-gray-900">When</p>
              <input
                type="text"
                placeholder="Add dates"
                className="text-sm text-gray-600 bg-transparent w-full outline-none placeholder-gray-500"
              />
            </div>
          </div>

          {/* Who */}
          <div className="hidden md:flex flex-1 px-4 py-2 border-r border-gray-200">
            <div>
              <p className="text-xs font-semibold text-gray-900">Who</p>
              <input
                type="text"
                placeholder="Add guests"
                className="text-sm text-gray-600 bg-transparent w-full outline-none placeholder-gray-500"
              />
            </div>
          </div>

          {/* Search Button */}
          <button className="bg-red-500 hover:bg-red-600 text-white rounded-full p-2 m-1">
            <Search size={20} />
          </button>
        </div>
      </div>
    </header>
  );
}

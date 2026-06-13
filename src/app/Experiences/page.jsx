'use client';

import { useState } from 'react';
import { FaStar } from 'react-icons/fa';
import Image from 'next/image';
import Header from '../components/header';
import Footer from '../components/footer';

export default function Experiences() {
  const [likedItems, setLikedItems] = useState({});

  const toggleLike = (id) => {
    setLikedItems((prev) => ({
      ...prev,
      [id]: !prev[id],
    }));
  };

  const ExperienceCard = ({ id, title, provider, location, rating, reviews, price, badge }) => (
    <div className="flex-shrink-0 w-full sm:w-64 cursor-pointer rounded-lg overflow-hidden hover:shadow-lg transition">
      <div className="relative pb-full overflow-hidden bg-gray-200 rounded-lg h-64">
        <Image 
          src="/image1.avif" 
          alt={title}
          width={400}
          height={300}
          className="w-full h-full object-cover hover:scale-110 transition duration-300"
        />
        {badge && (
          <div className="absolute top-3 left-3 bg-white px-3 py-1 rounded-full text-xs font-semibold">
            {badge}
          </div>
        )}
        <button
          onClick={() => toggleLike(id)}
          className="absolute top-3 right-3 bg-white/80 hover:bg-white rounded-full p-2 flex items-center justify-center"
        >
        </button>
      </div>
      <div className="p-4 bg-white">
        <h3 className="font-semibold text-gray-900 text-sm line-clamp-2">{title}</h3>
        <p className="text-gray-600 text-xs mt-1">{provider}</p>
        <p className="text-gray-500 text-xs">{location}</p>
        <div className="flex items-center gap-2 mt-2">
          <div className="flex items-center gap-1">
            <FaStar size={14} className="text-gray-900" />
            <span className="text-sm font-medium text-gray-900">{rating}</span>
          </div>
          <span className="text-xs text-gray-600">({reviews})</span>
        </div>
        <p className="text-sm font-semibold text-gray-900 mt-2">{price}</p>
      </div>
    </div>
  );

  const ScrollableSection = ({ title, subtitle, children }) => {
    return (
      <div className="px-6 py-10">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h2 className="text-2xl font-bold text-gray-900">{title}</h2>
            {subtitle && <p className="text-gray-600 text-sm mt-1">{subtitle}</p>}
          </div>
        </div>

        <div className="relative group">
          <div
            id={`scroll-${title}`}
            className="flex gap-4 overflow-x-auto scroll-smooth pb-4 scrollbar-hide"
            style={{
              scrollBehavior: 'smooth',
              msOverflowStyle: 'none',
              scrollbarWidth: 'none',
            }}
          >
            {children}
          </div>
        </div>
      </div>
    );
  };

  const pakistanExperiences = [
    {
      id: 'pk1',
      title: 'Hiking Adventures in Northern Pakistan',
      provider: 'Mountain Guide Ali',
      location: 'Hunza Valley, Pakistan',
      rating: 4.95,
      reviews: 234,
      price: 'From $120 / person',
      badge: 'Popular',
    },
    {
      id: 'pk2',
      title: 'Traditional Pakistani Cooking Class',
      provider: 'Chef Fatima',
      location: 'Lahore, Pakistan',
      rating: 4.92,
      reviews: 189,
      price: 'From $65 / person',
      badge: 'New',
    },
    {
      id: 'pk3',
      title: 'Bazaar Tour & Cultural Experience',
      provider: 'Local Guide Hassan',
      location: 'Karachi, Pakistan',
      rating: 4.88,
      reviews: 267,
      price: 'From $45 / person',
      badge: null,
    },
    {
      id: 'pk4',
      title: 'Silk Road Historical Tour',
      provider: 'Historian Ahmed',
      location: 'Multan, Pakistan',
      rating: 4.91,
      reviews: 156,
      price: 'From $95 / person',
      badge: null,
    },
    {
      id: 'pk5',
      title: 'Northern Lights Trek - Skardu',
      provider: 'Adventure Expert',
      location: 'Skardu, Pakistan',
      rating: 4.97,
      reviews: 312,
      price: 'From $180 / person',
      badge: 'Popular',
    },
    {
      id: 'pk6',
      title: 'Sufi Music & Qawwali Performance',
      provider: 'Traditional Artists',
      location: 'Islamabad, Pakistan',
      rating: 4.89,
      reviews: 145,
      price: 'From $50 / person',
      badge: null,
    },
  ];

  const southernExperiences = [
    {
      id: 'sk1',
      title: 'Desert Safari in Thar',
      provider: 'Desert Guide',
      location: 'Sindh, Pakistan',
      rating: 4.86,
      reviews: 201,
      price: 'From $75 / person',
      badge: 'Popular',
    },
    {
      id: 'sk2',
      title: 'Balochistan Cultural Tour',
      provider: 'Local Expert',
      location: 'Quetta, Pakistan',
      rating: 4.84,
      reviews: 134,
      price: 'From $55 / person',
      badge: null,
    },
    {
      id: 'sk3',
      title: 'Island Hopping - Makran Coast',
      provider: 'Beach Guide',
      location: 'Gwadar, Pakistan',
      rating: 4.90,
      reviews: 167,
      price: 'From $85 / person',
      badge: null,
    },
  ];

  const kashmir = [
    {
      id: 'jk1',
      title: 'Dal Lake Houseboat Experience',
      provider: 'Kashmir Local',
      location: 'Srinagar',
      rating: 4.93,
      reviews: 289,
      price: 'From $110 / night',
      badge: 'Popular',
    },
    {
      id: 'jk2',
      title: 'Gulmarg Meadows Trek',
      provider: 'Mountain Guide',
      location: 'Gulmarg',
      rating: 4.91,
      reviews: 198,
      price: 'From $100 / person',
      badge: null,
    },
    {
      id: 'jk3',
      title: 'Traditional Kashmiri Carpet Making',
      provider: 'Artisan Master',
      location: 'Srinagar',
      rating: 4.87,
      reviews: 145,
      price: 'From $60 / person',
      badge: null,
    },
  ];

  return (
    <div>
      <Header />
      <div className="min-h-screen bg-white">
        <div className="py-10">
          <div className="px-6 mb-6">
            <div className="max-w-7xl mx-auto">
              <h1 className="text-4xl font-bold text-gray-900 mb-2">Experiences in Pakistan</h1>
              <p className="text-gray-600 text-lg">Discover unique cultural and adventure experiences</p>
            </div>
          </div>

          {/* Northern Pakistan Experiences */}
          <ScrollableSection title="Northern Pakistan" subtitle="Mountains, valleys & adventure">
            {pakistanExperiences.map((exp) => (
              <ExperienceCard key={exp.id} {...exp} />
            ))}
          </ScrollableSection>

          <div className="border-b border-gray-200"></div>

          {/* Southern Pakistan Experiences */}
          <ScrollableSection title="Southern Pakistan" subtitle="Desert & coastal adventures">
            {southernExperiences.map((exp) => (
              <ExperienceCard key={exp.id} {...exp} />
            ))}
          </ScrollableSection>

          <div className="border-b border-gray-200"></div>

          {/* Kashmir Experiences */}
          <ScrollableSection title="Kashmir" subtitle="Paradise on earth">
            {kashmir.map((exp) => (
              <ExperienceCard key={exp.id} {...exp} />
            ))}
          </ScrollableSection>
        </div>
      </div>
      <Footer />
    </div>
  );
}

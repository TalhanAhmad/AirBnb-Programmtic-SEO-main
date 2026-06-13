'use client';

import { useState } from 'react';
import { FaHeart, FaStar, FaChevronRight, FaChevronLeft } from 'react-icons/fa';
import Image from 'next/image';
export default function Home() {
  const [likedItems, setLikedItems] = useState({});

  const toggleLike = (id) => {
    setLikedItems((prev) => ({
      ...prev,
      [id]: !prev[id],
    }));
  };

  const ExperienceCard = ({ id, image, title, subtitle, rating, reviews, price, badge }) => (
    <div className="w-full sm:w-64 cursor-pointer rounded-lg overflow-hidden hover:shadow-lg transition">
      <div className="relative pb-full overflow-hidden bg-gray-200 rounded-lg h-64">
        <Image 
          src="/image1.avif" 
          alt="Error"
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
          {/* <Heart
            size={18}
            className={likedItems[id] ? 'text-red-500 fill-red-500' : 'text-gray-600'}
          />  */}
        </button>
      </div>
      <div className="p-4 bg-white">
        <h3 className="font-semibold text-gray-900 text-sm line-clamp-2">{title}</h3>
        <p className="text-gray-600 text-xs mt-1">{subtitle}</p>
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
    const [scroll, setScroll] = useState(0);

    const handleScroll = (direction) => {
      const container = document.getElementById(`scroll-${title}`);
      if (container) {
        const amount = 300;
        setScroll(scroll + (direction === 'left' ? -amount : amount));
        container.scrollLeft += direction === 'left' ? -amount : amount;
      }
    };

    return (
      <div className="px-6 py-10">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h2 className="text-2xl font-bold text-gray-900">{title}</h2>
            {subtitle && <p className="text-gray-600 text-sm mt-1">{subtitle}</p>}
          </div>
          {/* <button className="flex items-center gap-2 text-gray-900 hover:text-gray-600 text-sm font-medium">
            Show all
            <ChevronRight size={16} />
          </button> */}
        </div>

        <div className="relative group">
          <div
            id={`scroll-${title}`}
            className="flex gap-4 overflow-x-auto scroll-smooth pb-4"
            style={{ scrollBehavior: 'smooth' }}
          >
            {children}
          </div>

          {/* Left Scroll Button */}
          {/* <button
            onClick={() => handleScroll('left')}
            className="absolute -left-4 top-1/3 bg-white border border-gray-300 rounded-full p-2 opacity-0 group-hover:opacity-100 transition z-10 hover:shadow-md"
          >
            <ChevronLeft size={20} className="text-gray-900" />
          </button> */}

          {/* Right Scroll Button */}
          {/* <button
            onClick={() => handleScroll('right')}
            className="absolute -right-4 top-1/3 bg-white border border-gray-300 rounded-full p-2 opacity-0 group-hover:opacity-100 transition z-10 hover:shadow-md"
          >
            <ChevronRight size={20} className="text-gray-900" />
          </button> */}
        </div>
      </div>
    );
  };

  const airbnbOriginals = [
    {
      id: 1,
      title: 'Five Star VIP Guest House',
      subtitle: 'Hosted by Isabel',
      location: 'Islamabad',
      rating: 4.98,
      reviews: 123,
      price: 'From 15000 PKR',
      image: 'https://images.unsplash.com/photo-1517457373614-b7152f800fd1?w=400&h=300&fit=crop',
    },
    {
      id: 2,
      title: 'Villa in Lahore with private pool',
      subtitle: 'Hosted by Arturo',
      location: 'Lahore',
      rating: 4.95,
      reviews: 245,
      price: 'From 12000 PKR',
      image: 'https://images.unsplash.com/photo-1551287348-302bccea82a9?w=400&h=300&fit=crop',
    },
    {
      id: 3,
      title: 'Peshawar Service Club Rest House',
      subtitle: 'Hosted by Maria',
      location: 'Peshawar',
      rating: 4.99,
      reviews: 189,
      price: 'From 17500 PKR',
      image: 'https://images.unsplash.com/photo-1578500494198-246f612d03b3?w=400&h=300&fit=crop',
    },
    {
      id: 4,
      title: 'Experience a sacred Buddhist ritual and yoga class',
      subtitle: 'Hosted by Monks',
      location: 'Karachi',
      rating: 4.97,
      reviews: 312,
      price: 'From 95000 PKR',
      image: 'https://images.unsplash.com/photo-1588286840104-8957b019727f?w=400&h=300&fit=crop',
    },
    {
      id: 5,
      title: 'Learn mixology and cocktail tasting in a speakeasy',
      subtitle: 'Hosted by Jack',
      location: 'Islamabad',
      rating: 4.96,
      reviews: 267,
      price: 'From 17500 PKR',
      image: 'https://images.unsplash.com/photo-1514432324607-2e467f3bdfa9?w=400&h=300&fit=crop',
    },
    {
      id: 6,
      title: 'Beyond the Sonics homecoming',
      subtitle: 'Hosted by Sports Fans',
      location: 'Peshawar',
      rating: 4.94,
      reviews: 156,
      price: 'From 8800 PKR',
      image: 'https://images.unsplash.com/photo-1517457373614-b7152f800fd1?w=400&h=300&fit=crop',
    },
  ];

  const dubaiExperiences = [
    {
      id: 'd1',
      title: 'Premium Sunset Desert Tour, Sandboard & BBQ Dinner',
      location: 'Dubai',
      rating: 4.85,
      reviews: 234,
      price: 'From $75 / guest',
      image: 'https://images.unsplash.com/photo-1562883676-8c6897e48bfd?w=400&h=300&fit=crop',
    },
    {
      id: 'd2',
      title: 'Experience Luxury desert safari in Dubai',
      location: 'Dubai',
      rating: 4.92,
      reviews: 456,
      price: 'From $85 / guest',
      image: 'https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?w=400&h=300&fit=crop',
    },
    {
      id: 'd3',
      title: 'Morning Desert Tour & Sandboard',
      location: 'Dubai',
      rating: 4.88,
      reviews: 324,
      price: 'From $65 / guest',
      image: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=400&h=300&fit=crop',
    },
    {
      id: 'd4',
      title: 'Premium Evening Desert Safari, Quad and BBQ Dinner',
      location: 'Dubai',
      rating: 4.90,
      reviews: 567,
      price: 'From $95 / guest',
      image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=300&fit=crop',
    },
    {
      id: 'd5',
      title: 'Premium Evening Safari, With BBQ Dinner/Camel Ride',
      location: 'Dubai',
      rating: 4.93,
      reviews: 678,
      price: 'From $110 / guest',
      image: 'https://images.unsplash.com/photo-1495587191197-c73341d3b86d?w=400&h=300&fit=crop',
    },
    {
      id: 'd6',
      title: 'Sunset Desert Safari with Camel Ride & BBQ Dinner',
      location: 'Dubai',
      rating: 4.87,
      reviews: 445,
      price: 'From $80 / guest',
      image: 'https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?w=400&h=300&fit=crop',
    },
  ];

  const kualaLumpurExperiences = [
    {
      id: 'kl1',
      title: 'Hidden Bar Hopping With Local',
      location: 'Kuala Lumpur',
      rating: 4.89,
      reviews: 312,
      price: 'From $32 / guest',
      image: 'https://images.unsplash.com/photo-1514432324607-2e467f3bdfa9?w=400&h=300&fit=crop',
    },
    {
      id: 'kl2',
      title: 'Authentic Malaysian Street Food Tour Kampung Baru',
      location: 'Kuala Lumpur',
      rating: 4.91,
      reviews: 423,
      price: 'From $28 / guest',
      image: 'https://images.unsplash.com/photo-1504674900940-51cc38b53d0b?w=400&h=300&fit=crop',
    },
    {
      id: 'kl3',
      title: 'Explore 7 Wonders Of Kuala Lumpur With A Local',
      location: 'Kuala Lumpur',
      rating: 4.86,
      reviews: 289,
      price: 'From $40 / guest',
      image: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=400&h=300&fit=crop',
    },
    {
      id: 'kl4',
      title: 'Explore Kuala Lumpur with Local Guide',
      location: 'Kuala Lumpur',
      rating: 4.88,
      reviews: 356,
      price: 'From $38 / guest',
      image: 'https://images.unsplash.com/photo-1495537821757-a1efb6729352?w=400&h=300&fit=crop',
    },
    {
      id: 'kl5',
      title: 'Sentral Streets Food Tour with 10-plus tastings',
      location: 'Kuala Lumpur',
      rating: 4.90,
      reviews: 534,
      price: 'From $35 / guest',
      image: 'https://images.unsplash.com/photo-1504674900940-51cc38b53d0b?w=400&h=300&fit=crop',
    },
    {
      id: 'kl6',
      title: 'Step Into Baba Caves-hidden staircase to spirituality',
      location: 'Kuala Lumpur',
      rating: 4.87,
      reviews: 412,
      price: 'From $32 / guest',
      image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=300&fit=crop',
    },
  ];

  return (
    <div className="bg-white min-h-screen">
      {/* Airbnb Originals */}
      <ScrollableSection title="Airbnb Originals" subtitle="Hosted by the world's most interesting people">
        {airbnbOriginals.map((exp) => (
          <ExperienceCard key={exp.id} {...exp} />
        ))}
      </ScrollableSection>

      <div className="border-b border-gray-200"></div>

      {/* Popular with travelers from your area */}
      <ScrollableSection title="Popular with travelers from your area">
        {dubaiExperiences.slice(0, 6).map((exp) => (
          <ExperienceCard key={exp.id} {...exp} />
        ))}
      </ScrollableSection>

      <div className="border-b border-gray-200"></div>

      {/* Experiences in Dubai */}
      <ScrollableSection title="Experiences in Dubai">
        {dubaiExperiences.map((exp) => (
          <ExperienceCard key={exp.id} {...exp} />
        ))}
      </ScrollableSection>

      <div className="border-b border-gray-200"></div>

      Experiences in Kuala Lumpur
      <ScrollableSection title="Experiences in Kuala Lumpur">
        {kualaLumpurExperiences.map((exp) => (
          <ExperienceCard key={exp.id} {...exp} />
        ))}
      </ScrollableSection>
    </div>
  );
}

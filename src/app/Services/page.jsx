'use client';

import { useState } from 'react';
import { FaStar} from 'react-icons/fa';
import Image from 'next/image';
import Header from '../components/header';
import Footer from '../components/footer';

export default function Services() {
  const [likedItems, setLikedItems] = useState({});

  const toggleLike = (id) => {
    setLikedItems((prev) => ({
      ...prev,
      [id]: !prev[id],
    }));
  };

  const ServiceCard = ({ id, title, provider, location, rating, reviews, price, badge }) => (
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
        </div>

        <div className="relative group">
          <div
            id={`scroll-${title}`}
            className="flex gap-4 overflow-x-auto scroll-smooth pb-4 scrollbar-hide"
            style={{
              scrollBehavior: 'smooth',
            //   msOverflowStyle: 'none',
            //   scrollbarWidth: 'none',
            }}
          >
            {children}
          </div>
        </div>
      </div>
    );
  };

  const massageServices = [
    {
      id: 'm1',
      title: 'Good Massage Mobile Services',
      provider: 'Mobile Massage Team',
      location: 'Your Location',
      rating: 5.0,
      reviews: 150,
      price: 'From $150 / guest',
      badge: 'Popular',
    },
    {
      id: 'm2',
      title: 'Hollywood recovery and relaxation by Deisy & team',
      provider: 'Deisy & team',
      location: 'Los Angeles, United States',
      rating: 4.78,
      reviews: 234,
      price: 'From $60 / guest',
      badge: null,
    },
    {
      id: 'm3',
      title: 'Aromatherapeutic massage by Jenna',
      provider: 'Jenna',
      location: 'Falmouth, United States',
      rating: 5.0,
      reviews: 189,
      price: 'From $180 / guest',
      badge: null,
    },
    {
      id: 'm4',
      title: 'Deep tissue massage by Olga - London',
      provider: 'Olga',
      location: 'London',
      rating: 5.0,
      reviews: 267,
      price: 'From $102 / guest',
      badge: null,
    },
    {
      id: 'm5',
      title: 'Relaxing touch by Michael',
      provider: 'Michael',
      location: 'New York',
      rating: 5.0,
      reviews: 312,
      price: 'From $130 / guest',
      badge: 'Popular',
    },
    {
      id: 'm6',
      title: 'The Massage Escape Guy: In-home Massage',
      provider: 'Massage Expert',
      location: 'Multiple Locations',
      rating: 5.0,
      reviews: 145,
      price: 'From $80 / guest',
      badge: null,
    },
  ];

  const foodServices = [
    {
      id: 'fd1',
      title: 'Chef Prepared Dinner at Your Home',
      provider: 'Professional Chef',
      location: 'Your Location',
      rating: 4.96,
      reviews: 345,
      price: 'From $85 / guest',
      badge: 'Popular',
    },
    {
      id: 'fd2',
      title: 'Cooking Class - Italian Cuisine',
      provider: 'Italian Chef',
      location: 'Kitchen Studio',
      rating: 4.92,
      reviews: 267,
      price: 'From $75 / person',
      badge: null,
    },
    {
      id: 'fd3',
      title: 'Sushi Making Experience',
      provider: 'Sushi Master',
      location: 'Multiple Cities',
      rating: 4.94,
      reviews: 189,
      price: 'From $95 / person',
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
              <h1 className="text-4xl font-bold text-gray-900 mb-2">Services</h1>
              <p className="text-gray-600 text-lg">Discover premium services for wellness, fitness & food</p>
            </div>
          </div>

          {/* Massage Services */}
          <ScrollableSection title="Massage" subtitle="Professional massage therapists">
            {massageServices.map((service) => (
              <ServiceCard key={service.id} {...service} />
            ))}
          </ScrollableSection>

          <div className="border-b border-gray-200"></div>

          {/* Food Services */}
          <ScrollableSection title="Food & Dining" subtitle="Professional chefs & cooking classes">
            {foodServices.map((service) => (
              <ServiceCard key={service.id} {...service} />
            ))}
          </ScrollableSection>
        </div>
      </div>
      <Footer />
    </div>
  );
}


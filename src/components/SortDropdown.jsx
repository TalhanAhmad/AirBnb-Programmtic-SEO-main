'use client';

import { useRouter, useSearchParams } from 'next/navigation';

export default function SortDropdown({ city, defaultSort = 'name' }) {
  const router = useRouter();
  const searchParams = useSearchParams();

  const handleSort = (e) => {
    const url = new URL(window.location);
    url.searchParams.set('sort', e.target.value);
    router.push(url.pathname + url.search);
  };

  return (
    <select
      onChange={handleSort}
      defaultValue={defaultSort}
      className="px-4 py-2 border border-gray-300 rounded-lg text-gray-700"
    >
      <option value="name">Sort by Name</option>
      <option value="price-low">Price: Low to High</option>
      <option value="price-high">Price: High to Low</option>
      <option value="rating">Rating: High to Low</option>
    </select>
  );
}

/**
 * City validation utilities
 */

import { PAKISTAN_CITIES } from './pseo';

export function isValidCity(slug) {
  return PAKISTAN_CITIES.some(city => city.slug === slug);
}

export function getAllCitySlugs() {
  return PAKISTAN_CITIES.map(city => city.slug);
}

export function getCityData(slug) {
  return PAKISTAN_CITIES.find(city => city.slug === slug);
}

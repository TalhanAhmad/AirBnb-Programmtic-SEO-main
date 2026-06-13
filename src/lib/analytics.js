/**
 * Google Analytics 4 Integration
 */

export const GA_MEASUREMENT_ID = 'G-XXXXXXXXXX'; // Replace with your GA4 ID

export function trackPageView(path) {
  if (typeof window !== 'undefined' && window.gtag) {
    window.gtag('config', GA_MEASUREMENT_ID, {
      page_path: path,
    });
  }
}

export function trackEvent(eventName, eventData) {
  if (typeof window !== 'undefined' && window.gtag) {
    window.gtag('event', eventName, eventData);
  }
}

export function trackBooking(hotelName, city, totalPrice) {
  trackEvent('booking_initiated', {
    value: totalPrice,
    currency: 'PKR',
    items: [{
      item_name: hotelName,
      item_category: city,
      price: totalPrice,
    }],
  });
}

export function trackAvailabilityCheck(hotelName, city) {
  trackEvent('check_availability', {
    hotel_name: hotelName,
    city: city,
  });
}

export function trackHotelView(hotelName, city, price, rating) {
  trackEvent('view_item', {
    items: [{
      item_id: hotelName,
      item_name: hotelName,
      item_category: city,
      price: price,
      quantity: 1,
      item_brand: 'YourHotels',
    }],
  });
}

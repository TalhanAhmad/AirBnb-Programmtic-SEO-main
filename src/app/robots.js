/**
 * Robots.txt Configuration
 * Route: /robots.txt
 */

export default function robots() {
  return {
    rules: [
      {
        userAgent: '*',
        allow: '/',
        disallow: ['/admin', '/api', '/private'],
      },
    ],
    sitemap: 'https://yourhotels.pk/sitemap.xml', // Replace with your domain
  };
}

/**
 * Core Web Vitals Performance Monitoring
 * Tracks LCP, FID, CLS for Google ranking
 */

'use client';

import { useEffect } from 'react';

export default function PerformanceMonitor() {
  useEffect(() => {
    if (typeof window !== 'undefined' && 'web-vital' in PerformanceObserverEntryTypes) {
      // Track Largest Contentful Paint (LCP)
      const observer = new PerformanceObserver((list) => {
        for (const entry of list.getEntries()) {
          if (entry.name === 'largest-contentful-paint') {
            const value = Math.round(entry.startTime);
            if (window.gtag) {
              window.gtag('event', 'page_view', {
                'engagement_time_msec': value,
              });
            }
            console.log('LCP:', value);
          }
        }
      });

      try {
        observer.observe({ type: 'largest-contentful-paint', buffered: true });
      } catch (e) {
        console.log('LCP observer not supported');
      }

      // Track Cumulative Layout Shift (CLS)
      let clsValue = 0;
      const clsObserver = new PerformanceObserver((entryList) => {
        entryList.getEntries().forEach((entry) => {
          if (!entry.hadRecentInput) {
            clsValue += entry.value;
            if (window.gtag) {
              window.gtag('event', 'page_view', {
                'cls_score': parseFloat(clsValue.toFixed(3)),
              });
            }
            console.log('CLS:', clsValue);
          }
        });
      });

      try {
        clsObserver.observe({ type: 'layout-shift', buffered: true });
      } catch (e) {
        console.log('CLS observer not supported');
      }

      // Track First Input Delay (FID) via PerformanceObserver
      const fidObserver = new PerformanceObserver((entryList) => {
        entryList.getEntries().forEach((entry) => {
          const value = Math.round(entry.processingStart - entry.startTime);
          if (window.gtag) {
            window.gtag('event', 'page_view', {
              'fid_score': value,
            });
          }
          console.log('FID:', value);
        });
      });

      try {
        fidObserver.observe({ type: 'first-input', buffered: true });
      } catch (e) {
        console.log('FID observer not supported');
      }

      return () => {
        observer.disconnect();
        clsObserver.disconnect();
        fidObserver.disconnect();
      };
    }
  }, []);

  return null;
}

import { useEffect } from 'react';

interface AOSOptions {
  duration?: number;
  once?: boolean;
  offset?: number;
  easing?: any;
}

export function useAOS(options: AOSOptions = {}) {
  useEffect(() => {
    const loadAOS = async () => {
      const AOS = (await import('aos')).default;
      AOS.init({
        duration: 800,
        once: true,
        offset: 100,
        easing: options.easing || 'ease-out-cubic',
        ...options,
      });
    };

    loadAOS();
  }, []);
}

declare global {
  interface Window {
    AOS: any;
  }
}

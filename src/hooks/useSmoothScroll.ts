// // app/hooks/useSmoothScroll.ts
import { useEffect } from 'react';
import { smoothScroll } from '@/lib/smoothScroll';

export const useSmoothScroll = () => {
  useEffect(() => {
    const handleHashChange = () => {
      const { hash } = window.location;
      if (hash) {
        smoothScroll(hash, 0);
      }
    };

    handleHashChange(); // Trigger smooth scroll on initial load
    window.addEventListener('hashchange', handleHashChange); // Trigger smooth scroll on hash change

    return () => {
      window.removeEventListener('hashchange', handleHashChange);
    };
  }, []);

  const scrollTo = (id: string) => {
    smoothScroll(`#${id}`, 0);
  };

  return { scrollTo };
};
import { useEffect, useState } from 'react';
import { niches, defaultNiche } from '@/data/niches';

export const useAppData = () => {
  const [data] = useState(() => {
    const demoType = new URLSearchParams(window.location.search).get('demo');
    return Object.hasOwn(niches, demoType) ? niches[demoType] : niches[defaultNiche];
  });

  useEffect(() => {
    const root = document.documentElement;
    const { variables, mode } = data.theme;
    const { seo } = data;

    // Aplicar variables CSS
    Object.entries(variables).forEach(([key, value]) => {
      root.style.setProperty(key, value);
    });

    // Manejar modo oscuro/claro
    if (mode === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }

    // Inyección Dinámica de SEO
    if (seo) {
      document.title = seo.title;

      const metaDesc = document.querySelector('meta[name="description"]');
      if (metaDesc) metaDesc.setAttribute('content', seo.description);

      const linkIcon = document.querySelector('link[rel="icon"]');
      if (linkIcon && seo.favicon_emoji) {
        linkIcon.setAttribute('href', `data:image/svg+xml,<svg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%220 0 100 100%22><text y=%22.9em%22 font-size=%2290%22>${seo.favicon_emoji}</text></svg>`);
      }
    }
  }, [data]);

  return data;
};

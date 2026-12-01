import { useEffect, useState } from 'react';

// Mantem o painel acima do teclado virtual quando o navegador usa visualViewport.
// Os fallbacks CSS com dvh continuam funcionando sem essa API.
export function useMobileViewport() {
  const [mobile, setMobile] = useState(() => window.matchMedia('(max-width: 820px)').matches);
  useEffect(() => {
    const media = window.matchMedia('(max-width: 820px)');
    const viewport = window.visualViewport;
    const root = document.documentElement;
    function sync() {
      setMobile(media.matches);
      if (!media.matches || !viewport || Math.abs(viewport.scale - 1) > 0.01) {
        root.style.removeProperty('--visible-height');
        root.style.removeProperty('--viewport-bottom');
        return;
      }
      root.style.setProperty('--visible-height', `${Math.round(viewport.height)}px`);
      root.style.setProperty('--viewport-bottom', `${Math.max(0, Math.round(window.innerHeight - viewport.height - viewport.offsetTop))}px`);
    }
    sync();
    media.addEventListener('change', sync);
    window.addEventListener('resize', sync);
    viewport?.addEventListener('resize', sync);
    viewport?.addEventListener('scroll', sync);
    return () => {
      media.removeEventListener('change', sync);
      window.removeEventListener('resize', sync);
      viewport?.removeEventListener('resize', sync);
      viewport?.removeEventListener('scroll', sync);
      root.style.removeProperty('--visible-height');
      root.style.removeProperty('--viewport-bottom');
    };
  }, []);
  return mobile;
}

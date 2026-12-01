import { useEffect, useState } from 'react';
export const connectionAvailable = () => typeof navigator === 'undefined' || navigator.onLine !== false;
export function useConnection() {
  const [online, setOnline] = useState(connectionAvailable);
  const [wasOffline, setWasOffline] = useState(!connectionAvailable());
  useEffect(() => {
    const update = () => { const connected = connectionAvailable(); setOnline(connected); if (!connected) setWasOffline(true); };
    window.addEventListener('online', update); window.addEventListener('offline', update); update();
    return () => { window.removeEventListener('online', update); window.removeEventListener('offline', update); };
  }, []);
  return { online, wasOffline };
}

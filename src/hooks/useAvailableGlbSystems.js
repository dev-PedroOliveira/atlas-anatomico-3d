import { useEffect, useState } from 'react';

export const SYSTEM_GLB_PATHS = {
  skeletal: '/models/skeleton.glb',
  muscular: '/models/muscles.glb',
  vascular: '/models/vessels.glb',
  nervous: '/models/nervous.glb',
  organs: '/models/organs.glb',
};

/**
 * Detecta automaticamente quais arquivos .glb existem em public/models/.
 * Verifica o content-type para não confundir o fallback HTML do Vite com um arquivo 3D.
 */
export function useAvailableGlbSystems() {
  const [available, setAvailable] = useState({
    skeletal: false,
    muscular: false,
    vascular: false,
    nervous: false,
    organs: false,
  });

  useEffect(() => {
    let active = true;
    const entries = Object.entries(SYSTEM_GLB_PATHS);

    Promise.all(
      entries.map(async ([system, url]) => {
        try {
          const res = await fetch(url, { method: 'HEAD' });
          const contentType = res.headers.get('content-type') ?? '';
          const exists = res.ok && !contentType.includes('text/html');
          return [system, exists];
        } catch {
          // Sem internet: vale o que já está guardado no aparelho
          return [system, Boolean(await window.caches?.match(url))];
        }
      }),
    ).then((results) => {
      if (!active) return;
      setAvailable(Object.fromEntries(results));
    });

    return () => {
      active = false;
    };
  }, []);

  return available;
}

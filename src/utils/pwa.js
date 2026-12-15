import { SYSTEM_GLB_PATHS } from '../hooks/useAvailableGlbSystems';
import { LAB_SPECIMENS } from '../data/labSpecimens';

// Mesmo nome usado no runtimeCaching do vite.config.js
const MODEL_CACHE = 'morfos-models';

let installEvent = null;
let installed = false;
const listeners = new Set();
const notify = () => listeners.forEach((listener) => listener());

export function isStandalone() {
  return window.matchMedia('(display-mode: standalone)').matches || navigator.standalone === true;
}

/** Qual passo a passo mostrar quando o navegador não instala com um clique. */
export function getInstallPlatform() {
  const ua = navigator.userAgent;
  // iPadOS se apresenta como Mac, mas tem tela de toque
  if (/iphone|ipad|ipod/i.test(ua) || (ua.includes('Macintosh') && navigator.maxTouchPoints > 1)) {
    return 'ios';
  }
  if (/android/i.test(ua)) return 'android';
  if (/firefox/i.test(ua)) return 'firefox';
  if (ua.includes('Macintosh') && ua.includes('Safari') && !/chrome|chromium|edg\//i.test(ua)) {
    return 'macSafari';
  }
  return 'desktop';
}

/** Baixa os modelos que faltam para o app instalado funcionar sem internet. */
async function downloadModels() {
  if (!window.caches) return;
  const cache = await caches.open(MODEL_CACHE);
  const urls = [
    ...Object.values(SYSTEM_GLB_PATHS),
    ...LAB_SPECIMENS.map((specimen) => specimen.modelPath).filter(Boolean),
  ];
  for (const url of urls) {
    try {
      if (!(await cache.match(url))) await cache.add(url);
    } catch {
      // Sem rede ou sem espaço: tenta de novo na próxima abertura
    }
  }
}

/** Chamado uma vez, antes do React: o navegador pode disparar o evento muito cedo. */
export function initPwa() {
  window.addEventListener('beforeinstallprompt', (event) => {
    event.preventDefault();
    installEvent = event;
    notify();
  });
  window.addEventListener('appinstalled', () => {
    installEvent = null;
    installed = true;
    notify();
    downloadModels();
  });
  if (isStandalone()) downloadModels();
}

export function subscribeInstall(listener) {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

export const canPromptInstall = () => installEvent !== null;
export const wasInstalled = () => installed;

export async function promptInstall() {
  const event = installEvent;
  if (!event) return;
  installEvent = null;
  notify();
  await event.prompt();
}

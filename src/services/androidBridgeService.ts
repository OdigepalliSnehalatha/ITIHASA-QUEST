// ITIHASA QUEST — Android / Capacitor Lifecycle, Back Button, Audio Pause & Network Bridge
import { soundManager } from '../audio/soundManager';

class AndroidBridgeService {
  private initialized = false;

  public initLifecycle(onHardwareBack: () => void) {
    if (this.initialized || typeof window === 'undefined') return;
    this.initialized = true;

    // 1. Audio lifecycle management on tab/app backgrounding (critical for Android)
    document.addEventListener('visibilitychange', () => {
      if (document.hidden) {
        soundManager.stopCategoryMusic(false);
      } else {
        const prefs = soundManager.getPreferences();
        if (prefs.musicEnabled && prefs.activeCategory) {
          soundManager.startCategoryMusic(prefs.activeCategory);
        }
      }
    });

    // 2. Register Service Worker for offline Beginner Journey question caching
    if ('serviceWorker' in navigator && window.location.protocol.startsWith('http')) {
      navigator.serviceWorker.register('/sw.js').catch(() => {});
    }

    // 3. Capacitor Android Hardware Back Button hook (when bundled with @capacitor/app)
    const cap = (window as unknown as { Capacitor?: { Plugins?: { App?: any } } }).Capacitor;
    if (cap?.Plugins?.App?.addListener) {
      cap.Plugins.App.addListener('backButton', () => {
        soundManager.playBackReturn();
        onHardwareBack();
      });
    }

    // 4. Browser history / Android WebView back gesture fallback
    window.addEventListener('popstate', () => {
      onHardwareBack();
    });
  }
}

export const androidBridgeService = new AndroidBridgeService();

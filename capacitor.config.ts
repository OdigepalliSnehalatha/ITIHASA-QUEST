import type { CapacitorConfig } from '@capacitor/cli';

const config: CapacitorConfig = {
  appId: 'com.itihasaquest.app',
  appName: 'ITIHASA QUEST',
  webDir: 'dist',
  bundledWebRuntime: false,
  android: {
    allowMixedContent: false,
    captureInput: true,
    webContentsDebuggingEnabled: false
  },
  server: {
    androidScheme: 'https'
  },
  plugins: {
    SplashScreen: {
      launchShowDuration: 1800,
      launchAutoHide: true,
      backgroundColor: '#0c0a09',
      androidScaleType: 'CENTER_CROP',
      showSpinner: true,
      spinnerColor: '#f59e0b'
    }
  }
};

export default config;

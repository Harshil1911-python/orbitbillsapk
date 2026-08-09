import type { CapacitorConfig } from '@capacitor/cli';

const config: CapacitorConfig = {
  appId: 'com.techserenia.orbitbills',
  appName: 'OrbitBills',
  webDir: 'www',

  // This makes the app load your live site directly instead of bundled
  // local files. The WebView points straight at Render, so the APK
  // always shows whatever is currently deployed - no rebuild needed
  // when you update the site.
  server: {
    url: 'https://orbitbillsdemo1.onrender.com',
    cleartext: false,
    androidScheme: 'https',
    allowNavigation: [
      'orbitbillsdemo1.onrender.com',
      '*.onrender.com'
    ]
  },

  android: {
    allowMixedContent: false
  },

  plugins: {
    SplashScreen: {
      launchShowDuration: 1500,
      backgroundColor: '#ffffff',
      androidSplashResourceName: 'splash',
      showSpinner: false
    }
  }
};

export default config;

import type { CapacitorConfig } from '@capacitor/cli'

const config: CapacitorConfig = {
  appId: 'com.myheap.app',
  appName: 'my_heap',
  webDir: '.output/public',
  server: {
    androidScheme: 'https',
    // HTTP к локальному API (эмулятор/LAN) разрешён
    cleartext: true,
    // Live-reload с ПК — раскомментируйте и подставьте IP:
    // url: 'http://192.168.0.10:3000',
  },
  plugins: {
    SplashScreen: {
      launchAutoHide: true,
      backgroundColor: '#141a22',
    },
    StatusBar: {
      style: 'DARK',
      backgroundColor: '#141a22',
    },
  },
}

export default config

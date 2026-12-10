import type { CapacitorConfig } from '@capacitor/cli';

const config: CapacitorConfig = {
  appId: 'io.ionic.starter',
  appName: 'gym-tracker',
  webDir: 'www',
  plugins: {
    SplashScreen: {
      launchShowDuration: 2000,       
      backgroundColor: '#121212',
      showSpinner: false
    }
  }
};

export default config;

// import * as GlobalVariables from './config/GlobalVariableContext'
// import { BackHandler, Alert} from 'react-native';

import * as React from 'react';
import { Provider as ThemeProvider } from '@draftbit/ui';
import { useFonts } from 'expo-font';
import * as Notifications from 'expo-notifications';
import * as SplashScreen from 'expo-splash-screen';
import {
  ActivityIndicator,
  AppState,
  Platform,
  StatusBar,
  Text,
  TextInput,
  View,
} from 'react-native';
import {
  SafeAreaProvider,
  initialWindowMetrics,
} from 'react-native-safe-area-context';
import { QueryClient, QueryClientProvider } from 'react-query';
import AppNavigator from './AppNavigator';
import Fonts from './config/Fonts.js';
import { GlobalVariableProvider } from './config/GlobalVariableContext';
import cacheAssetsAsync from './config/cacheAssetsAsync';
import * as ExternalPackages from './custom-files/ExternalPackages';
import * as FlashMessage from './custom-files/FlashMessage';
import Draftbit from './themes/Draftbit';

SplashScreen.preventAutoHideAsync();

Notifications.setNotificationHandler({
  handleNotification: async () => ({
    shouldShowAlert: true,
    shouldPlaySound: false,
    shouldSetBadge: false,
  }),
});

const queryClient = new QueryClient();

const App = () => {
  const [areAssetsCached, setAreAssetsCached] = React.useState(false);

  const [fontsLoaded] = useFonts({
    ADLaMDisplay_400Regular: Fonts.ADLaMDisplay_400Regular,
    Poppins_300Light: Fonts.Poppins_300Light,
    Poppins_400Regular_Italic: Fonts.Poppins_400Regular_Italic,
    Poppins_600SemiBold: Fonts.Poppins_600SemiBold,
    Poppins_700Bold: Fonts.Poppins_700Bold,
    Poppins_500Medium: Fonts.Poppins_500Medium,
    Poppins_400Regular: Fonts.Poppins_400Regular,
    Poppins_500Medium_Italic: Fonts.Poppins_500Medium_Italic,
    Poppins_600SemiBold_Italic: Fonts.Poppins_600SemiBold_Italic,
    Poppins_800ExtraBold: Fonts.Poppins_800ExtraBold,
    Sansita_400Regular: Fonts.Sansita_400Regular,
  });

  React.useEffect(() => {
    async function prepare() {
      try {
        await cacheAssetsAsync();
      } catch (e) {
        console.warn(e);
      } finally {
        setAreAssetsCached(true);
      }
    }

    prepare();
  }, []);

  const isReady = areAssetsCached && fontsLoaded;
  const onLayoutRootView = React.useCallback(async () => {
    if (isReady) {
      await SplashScreen.hideAsync();
    }
  }, [isReady]);

  // console.log('square app id ',GlobalVariables.DeviceVariables.SQUARE_APP_ID)

  // React.useEffect(() => {
  //   (async () =>
  //     await ExternalPackages.SQIPCore.setSquareApplicationId(GlobalVariables.DeviceVariables.SQUARE_APP_ID))();
  // }, []);

  // React.useEffect(() => {
  //   const backAction = () => {
  //     if (Platform.OS == 'android') return false
  //     return true;
  //   };

  //   const backHandler = BackHandler.addEventListener(
  //     'hardwareBackPress',
  //     backAction,
  //   );

  //   return () => backHandler.remove();
  // }, []);

  if (!isReady) {
    return null;
  }

  return (
    <>
      {Platform.OS === 'android' ? <StatusBar translucent={true} /> : null}
      <SafeAreaProvider
        initialMetrics={initialWindowMetrics}
        onLayout={onLayoutRootView}
      >
        <GlobalVariableProvider>
          <QueryClientProvider client={queryClient}>
            <ThemeProvider
              themes={[Draftbit]}
              breakpoints={{}}
              initialThemeName={'Draftbit'}
            >
              <AppNavigator />
              <FlashMessage.Index />
            </ThemeProvider>
          </QueryClientProvider>
        </GlobalVariableProvider>
      </SafeAreaProvider>
    </>
  );
};

export default App;

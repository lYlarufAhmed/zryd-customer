import React from 'react';
import { Icon, Touchable, useTheme } from '@draftbit/ui';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { DefaultTheme, NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';
import { I18nManager, Platform, StyleSheet, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import LinkingConfiguration from './LinkingConfiguration';
import * as GlobalVariables from './config/GlobalVariableContext';
import * as CustomTabNav from './custom-files/CustomTabNav';
import AddPaymentMethodScreen from './screens/AddPaymentMethodScreen';
import CustomerAddNewRYDerOptionsScreen from './screens/CustomerAddNewRYDerOptionsScreen';
import CustomerAddRYDerScreen from './screens/CustomerAddRYDerScreen';
import CustomerAssignRYDerScreen from './screens/CustomerAssignRYDerScreen';
import CustomerChooseRYDScreen from './screens/CustomerChooseRYDScreen';
import CustomerEditRYDerDetailsScreen from './screens/CustomerEditRYDerDetailsScreen';
import CustomerHomeScreen from './screens/CustomerHomeScreen';
import CustomerLoadingScreen from './screens/CustomerLoadingScreen';
import CustomerOnGoingOrderDetailsScreen from './screens/CustomerOnGoingOrderDetailsScreen';
import CustomerOnboardingProfileScreen from './screens/CustomerOnboardingProfileScreen';
import CustomerOnboardingTandCScreen from './screens/CustomerOnboardingTandCScreen';
import CustomerOnboardingVeriffResultScreen from './screens/CustomerOnboardingVeriffResultScreen';
import CustomerOnboardingVeriffScreen from './screens/CustomerOnboardingVeriffScreen';
import CustomerOrderDetailsScreen from './screens/CustomerOrderDetailsScreen';
import CustomerProfileScreen from './screens/CustomerProfileScreen';
import CustomerRYDHistoryScreen from './screens/CustomerRYDHistoryScreen';
import CustomerRYDScreen from './screens/CustomerRYDScreen';
import CustomerRydersScreen from './screens/CustomerRydersScreen';
import CustomerViewRYDerDetailsScreen from './screens/CustomerViewRYDerDetailsScreen';
import ForgotPasswordScreen from './screens/ForgotPasswordScreen';
import LoginScreen from './screens/LoginScreen';
import ResetPasswordScreen from './screens/ResetPasswordScreen';
import WelcomeScreen from './screens/WelcomeScreen';
import palettes from './themes/palettes';
import Breakpoints from './utils/Breakpoints';
import useWindowDimensions from './utils/useWindowDimensions';

const Stack = createStackNavigator();
const Tab = createBottomTabNavigator();

function DefaultAndroidBackIcon({ tintColor }) {
  return (
    <View style={[styles.headerContainer, styles.headerContainerLeft]}>
      <Icon
        name="AntDesign/arrowleft"
        size={24}
        color={tintColor}
        style={[styles.headerIcon, styles.headerIconLeft]}
      />
    </View>
  );
}

function CustomerHome({ navigation }) {
  React.useEffect(() => {
    const unsubscribe = navigation.addListener('tabPress', e => {
      e.preventDefault();

      navigation.navigate('BottomTabNavigator', {
        screen: 'CustomerHome',
        params: { screen: 'CustomerHomeScreen' },
      });
    });

    return unsubscribe;
  }, [navigation]);

  const theme = useTheme();

  const Constants = GlobalVariables.useValues();
  const setGlobalVariableValue = GlobalVariables.useSetValue();

  return (
    <Stack.Navigator
      initialRouteName="CustomerHomeScreen"
      tabPressToInitialScreen={true}
      screenOptions={({ navigation }) => ({
        cardStyle: { flex: 1 },
        headerBackImage:
          Platform.OS === 'android' ? DefaultAndroidBackIcon : null,
        headerShown: false,
      })}
    >
      <Stack.Screen
        name="CustomerHomeScreen"
        component={CustomerHomeScreen}
        options={({ navigation }) => ({
          title: 'Home',
        })}
      />
      <Stack.Screen
        name="CustomerChooseRYDScreen"
        component={CustomerChooseRYDScreen}
        options={({ navigation }) => ({
          title: 'Choose RYD',
        })}
      />
      <Stack.Screen
        name="CustomerAssignRYDerScreen"
        component={CustomerAssignRYDerScreen}
        options={({ navigation }) => ({
          title: 'Assign RYDer',
        })}
      />
      <Stack.Screen
        name="CustomerRYDHistoryScreen"
        component={CustomerRYDHistoryScreen}
        options={({ navigation }) => ({
          title: 'RYD History',
        })}
      />
      <Stack.Screen
        name="CustomerOrderDetailsScreen"
        component={CustomerOrderDetailsScreen}
        options={({ navigation }) => ({
          title: 'Order Details',
        })}
      />
    </Stack.Navigator>
  );
}

function CustomerRyd({ navigation }) {
  React.useEffect(() => {
    const unsubscribe = navigation.addListener('tabPress', e => {
      e.preventDefault();

      navigation.navigate('BottomTabNavigator', {
        screen: 'CustomerRyd',
        params: { screen: 'CustomerRYDScreen' },
      });
    });

    return unsubscribe;
  }, [navigation]);

  const theme = useTheme();

  const Constants = GlobalVariables.useValues();

  return (
    <Stack.Navigator
      initialRouteName="CustomerRYDScreen"
      tabPressToInitialScreen={true}
      screenOptions={({ navigation }) => ({
        cardStyle: { flex: 1 },
        headerBackImage:
          Platform.OS === 'android' ? DefaultAndroidBackIcon : null,
        headerShown: false,
      })}
    >
      <Stack.Screen
        name="CustomerRYDScreen"
        component={CustomerRYDScreen}
        options={({ navigation }) => ({
          title: 'Active RYD',
        })}
      />
      <Stack.Screen
        name="CustomerOnGoingOrderDetailsScreen"
        component={CustomerOnGoingOrderDetailsScreen}
        options={({ navigation }) => ({
          title: 'Order Details',
        })}
      />
    </Stack.Navigator>
  );
}

function CustomerRyders({ navigation }) {
  React.useEffect(() => {
    const unsubscribe = navigation.addListener('tabPress', e => {
      e.preventDefault();

      navigation.navigate('BottomTabNavigator', {
        screen: 'CustomerRyders',
        params: { screen: 'CustomerRydersScreen' },
      });
    });

    return unsubscribe;
  }, [navigation]);

  const theme = useTheme();

  return (
    <Stack.Navigator
      initialRouteName="CustomerRydersScreen"
      tabPressToInitialScreen={true}
      screenOptions={({ navigation }) => ({
        cardStyle: { flex: 1 },
        headerBackImage:
          Platform.OS === 'android' ? DefaultAndroidBackIcon : null,
        headerShown: false,
      })}
    >
      <Stack.Screen
        name="CustomerRydersScreen"
        component={CustomerRydersScreen}
        options={({ navigation }) => ({
          title: 'Ryders',
        })}
      />
      <Stack.Screen
        name="CustomerEditRYDerDetailsScreen"
        component={CustomerEditRYDerDetailsScreen}
        options={({ navigation }) => ({
          title: 'Edit RYDer Details',
        })}
      />
      <Stack.Screen
        name="CustomerViewRYDerDetailsScreen"
        component={CustomerViewRYDerDetailsScreen}
        options={({ navigation }) => ({
          title: 'View RYDer Details',
        })}
      />
    </Stack.Navigator>
  );
}

function BottomTabNavigator() {
  const theme = useTheme();

  const safeAreaInsets = useSafeAreaInsets();

  const tabBarOrDrawerIcons = {
    CustomerHome: '',
    CustomerRyd: '',
    CustomerRyders: '',
    CustomerProfileScreen: '',
  };

  return (
    <Tab.Navigator
      tabBar={props => <CustomTabNav.MyTabBar {...props} />}
      screenOptions={({ navigation }) => ({
        headerShown: false,
        tabBarHideOnKeyboard: true,
        tabBarStyle: { borderTopColor: 'transparent' },
      })}
    >
      <Tab.Screen
        name="CustomerHome"
        component={CustomerHome}
        options={({ navigation }) => ({
          headerShown: false,
          tabBarLabel: 'Home',
          title: 'Home',
          unmountOnBlur: true,
        })}
      />
      <Tab.Screen
        name="CustomerRyd"
        component={CustomerRyd}
        options={({ navigation }) => ({
          tabBarLabel: 'RYD',
          title: 'RYD',
        })}
      />
      <Tab.Screen
        name="CustomerRyders"
        component={CustomerRyders}
        options={({ navigation }) => ({
          tabBarLabel: 'RYDers',
          title: 'Ryders',
        })}
      />
      <Tab.Screen
        name="CustomerProfileScreen"
        component={CustomerProfileScreen}
        options={({ navigation }) => ({
          tabBarLabel: 'Profile',
          title: 'Profile',
        })}
      />
    </Tab.Navigator>
  );
}

export default function RootAppNavigator() {
  const theme = useTheme();

  const Constants = GlobalVariables.useValues();
  const setGlobalVariableValue = GlobalVariables.useSetValue();

  return (
    <NavigationContainer
      theme={{
        ...DefaultTheme,
        colors: {
          ...DefaultTheme.colors,
          background: '#FFFFFF',
        },
      }}
      linking={LinkingConfiguration}
    >
      <Stack.Navigator
        initialRouteName="CustomerOnboardingProfileScreen"
        screenOptions={({ navigation }) => ({
          cardStyle: { flex: 1 },
          headerBackImage:
            Platform.OS === 'android' ? DefaultAndroidBackIcon : null,
          headerShown: false,
        })}
      >
        <Stack.Screen
          name="WelcomeScreen"
          component={WelcomeScreen}
          options={({ navigation }) => ({
            title: 'Welcome',
          })}
        />
        <Stack.Screen
          name="LoginScreen"
          component={LoginScreen}
          options={({ navigation }) => ({
            title: 'Login',
          })}
        />
        <Stack.Screen
          name="ForgotPasswordScreen"
          component={ForgotPasswordScreen}
          options={({ navigation }) => ({
            title: 'Forgot Password',
          })}
        />
        <Stack.Screen
          name="ResetPasswordScreen"
          component={ResetPasswordScreen}
          options={({ navigation }) => ({
            title: 'Reset Password',
          })}
        />
        <Stack.Screen
          name="CustomerOnboardingTandCScreen"
          component={CustomerOnboardingTandCScreen}
          options={({ navigation }) => ({
            title: 'Terms & Conditions',
          })}
        />
        <Stack.Screen
          name="CustomerOnboardingProfileScreen"
          component={CustomerOnboardingProfileScreen}
          options={({ navigation }) => ({
            title: 'Create Profile',
          })}
        />
        <Stack.Screen
          name="CustomerOnboardingVeriffScreen"
          component={CustomerOnboardingVeriffScreen}
          options={({ navigation }) => ({
            title: 'Verify Identity',
          })}
        />
        <Stack.Screen
          name="CustomerOnboardingVeriffResultScreen"
          component={CustomerOnboardingVeriffResultScreen}
          options={({ navigation }) => ({
            title: 'Verification Result',
          })}
        />
        <Stack.Screen
          name="CustomerLoadingScreen"
          component={CustomerLoadingScreen}
          options={({ navigation }) => ({
            title: 'Loading',
          })}
        />
        <Stack.Screen
          name="CustomerAddRYDerScreen"
          component={CustomerAddRYDerScreen}
          options={({ navigation }) => ({
            title: 'Add RYDer',
          })}
        />
        <Stack.Screen
          name="CustomerAddNewRYDerOptionsScreen"
          component={CustomerAddNewRYDerOptionsScreen}
          options={({ navigation }) => ({
            title: 'Add New RYDer',
          })}
        />
        <Stack.Screen
          name="AddPaymentMethodScreen"
          component={AddPaymentMethodScreen}
          options={({ navigation }) => ({
            title: 'Add Payment Method',
          })}
        />
        <Stack.Screen
          name="BottomTabNavigator"
          component={BottomTabNavigator}
          options={({ navigation }) => ({
            title: 'ZRYD',
          })}
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
}

const styles = StyleSheet.create({
  headerContainer: {
    alignItems: 'center',
    flexDirection: 'row',
    ...Platform.select({
      ios: null,
      default: {
        marginVertical: 3,
        marginHorizontal: 11,
      },
    }),
  },
  headerContainerLeft: Platform.select({ ios: { marginLeft: 8 } }),
  headerIcon: Platform.select({
    ios: {
      marginVertical: 12,
      resizeMode: 'contain',
      transform: [{ scaleX: I18nManager.isRTL ? -1 : 1 }],
    },
    default: {
      margin: 3,
      resizeMode: 'contain',
      transform: [{ scaleX: I18nManager.isRTL ? -1 : 1 }],
    },
  }),
  headerIconLeft: Platform.select({ ios: { marginRight: 6 } }),
});

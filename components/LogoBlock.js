import React from 'react';
import { withTheme } from '@draftbit/ui';
import { Image, View } from 'react-native';
import * as GlobalStyles from '../GlobalStyles.js';
import * as GlobalVariables from '../config/GlobalVariableContext';
import * as CustomCode from '../custom-files/CustomCode';
import palettes from '../themes/palettes';
import Breakpoints from '../utils/Breakpoints';
import * as StyleSheet from '../utils/StyleSheet';
import imageSource from '../utils/imageSource';
import useWindowDimensions from '../utils/useWindowDimensions';

const LogoBlock = props => {
  const { theme } = props;
  const dimensions = useWindowDimensions();
  const Constants = GlobalVariables.useValues();
  const Variables = Constants;
  const handleRedirect = async (navigation, Variables) => {
    // setTimeout(async () => {
    console.log('executing the timeout function with nav ', navigation);
    const response = (await ERYDXanoApi.authMeGET(Variables))?.json;
    const profile = response?.profile;
    if (!profile?.onboarded) {
      navigation.navigate('CustomerOnboardingProfileScreen');
    } else {
      navigation.navigate('BottomTabNavigator', {
        screen: 'CustomerHome',
        params: { screen: 'CustomerHomeScreen' },
      });
    }

    // }, 2400)
  };

  const inputValidations = () => {
    const expr =
      /^([\w-\.]+)@(([[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.)|(([\w-]+\.)+))([a-zA-Z]{2,4}|[0-9]{1,3})$/;
    // const passwordExpr = /^(?=.*[A-Za-z])(?=.*\d)[A-Za-z\d@!$#%]{8,}$/

    let foundError = false;

    if (email.length < 1) {
      setErrorMessage('Please enter an Email');
      foundError = true;
      return foundError;
    } else {
      setErrorMessage('');
    }

    if (!expr.test(email)) {
      setErrorMessage('Please enter a valid email');
      foundError = true;
      return foundError;
    } else {
      setErrorMessage('');
    }

    if (password.length < 1) {
      setErrorMessage('Please enter a Password');
      foundError = true;
      return foundError;
    } else {
      setErrorMessage('');
    }

    return foundError;
  };

  const isOnboardingRequired = profile => {
    return !(
      profile?.onboarded &&
      profile?.verification_status == 'Approved' &&
      profile?.signature?.url &&
      profile?.square_customer_id
    );
  };

  const waitAndNavLogin = () => {
    setTimeout(async () => {
      setShow_loading_modal(false);

      console.log('executing the timeout function with nav ', navigation);
      const response = (await ERYDXanoApi.authMeGET(Variables))?.json;
      console.log(response, 'from inside.');
      const profile = response?.profile;
      if (!profile?.onboarded) {
        navigation.navigate('CustomerOnboardingProfileScreen');
      } else {
        navigation.navigate('BottomTabNavigator', {
          screen: 'CustomerHome',
          params: { screen: 'CustomerHomeScreen' },
        });
      }
    }, 2400);
  };

  return (
    <View
      style={StyleSheet.applyWidth(
        {
          alignItems: 'center',
          backgroundColor: 'rgba(102, 51, 51, 0)',
          justifyContent: 'center',
        },
        dimensions.width
      )}
    >
      {/* Logo */}
      <Image
        {...GlobalStyles.ImageStyles(theme)['Image'].props}
        resizeMode={'cover'}
        source={imageSource(`${Constants['APP_CONFIG']?.Logo.url}`)}
        style={StyleSheet.applyWidth(
          StyleSheet.compose(GlobalStyles.ImageStyles(theme)['Image'].style, {
            minWidth: 300,
            width: null,
          }),
          dimensions.width
        )}
      />
    </View>
  );
};

export default withTheme(LogoBlock);

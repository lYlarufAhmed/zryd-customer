import React from 'react';
import { ScreenContainer, Touchable, withTheme } from '@draftbit/ui';
import { useIsFocused } from '@react-navigation/native';
import { ActivityIndicator, View } from 'react-native';
import * as GlobalStyles from '../GlobalStyles.js';
import * as ERYDXanoApi from '../apis/ERYDXanoApi.js';
import * as GlobalVariables from '../config/GlobalVariableContext';
import * as CustomCode from '../custom-files/CustomCode';
import palettes from '../themes/palettes';
import Breakpoints from '../utils/Breakpoints';
import * as StyleSheet from '../utils/StyleSheet';
import useWindowDimensions from '../utils/useWindowDimensions';

const defaultProps = { afterAuthRedirectHandler: () => {} };

const CustomerLoadingScreen = props => {
  const { theme, navigation } = props;
  const dimensions = useWindowDimensions();
  const Constants = GlobalVariables.useValues();
  const Variables = Constants;
  const setGlobalVariableValue = GlobalVariables.useSetValue();
  const [address, setAddress] = React.useState('');
  const [cellPhone, setCellPhone] = React.useState('');
  const [dob, setDob] = React.useState({});
  const [errMsg, setErrMsg] = React.useState('');
  const [first_name, setFirst_name] = React.useState('');
  const [gender, setGender] = React.useState('');
  const [genderOptions, setGenderOptions] = React.useState([]);
  const [last_name, setLast_name] = React.useState('');
  const [submitting, setSubmitting] = React.useState(false);
  const isOnboardingRequired = profile => {
    return !(profile?.onboarded && profile?.verification_status == 'Approved');

    // && profile?.signature?.url
  };

  const onFocus = (navigation, Variables, setGlobalVariableValue) => {
    // setTimeout(() => {
    //     console.log('calling handler on loading screen with nav ', navigation, props.route?.params?.afterAuthRedirectHandler)
    //     props.route?.params?.afterAuthRedirectHandler?.(navigation, Variables)
    // }, 2400)

    setTimeout(async () => {
      console.log('executing the timeout function with nav ', navigation);
      const response = (await ERYDXanoApi.authMeGET(Variables))?.json;
      const profile = response?.profile;
      setGlobalVariableValue({
        key: 'ONBOARDING_USER',
        value: profile,
      });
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
  const eRYDXanoAddOrEditAddressPOST = ERYDXanoApi.useAddOrEditAddressPOST();
  const isFocused = useIsFocused();
  React.useEffect(() => {
    const handler = async () => {
      try {
        if (!isFocused) {
          return;
        }
        /* hidden 'Run a Custom Function' action */
        const res = (await ERYDXanoApi.authMeGET(Constants))?.json;
        if (!isOnboardingRequired(res?.profile)) {
          setGlobalVariableValue({
            key: 'ONBOARDING_USER',
            value: res,
          });
          navigation.navigate('BottomTabNavigator', {
            screen: 'CustomerHome',
            params: { screen: 'CustomerHomeScreen' },
          });
        } else {
          navigation.navigate('CustomerOnboardingProfileScreen');
        }
      } catch (err) {
        console.error(err);
      }
    };
    handler();
  }, [isFocused]);

  return (
    <ScreenContainer
      hasSafeArea={false}
      scrollable={false}
      style={StyleSheet.applyWidth(
        { backgroundColor: palettes.Brand.Surface },
        dimensions.width
      )}
    >
      <View
        style={StyleSheet.applyWidth(
          {
            alignItems: 'center',
            height: '100%',
            justifyContent: 'center',
            width: '100%',
          },
          dimensions.width
        )}
      >
        <ActivityIndicator
          animating={true}
          hidesWhenStopped={true}
          {...GlobalStyles.ActivityIndicatorStyles(theme)['Activity Indicator']
            .props}
          color={theme.colors.text.strong}
          size={'large'}
          style={StyleSheet.applyWidth(
            StyleSheet.compose(
              GlobalStyles.ActivityIndicatorStyles(theme)['Activity Indicator']
                .style,
              { height: 60, width: 60 }
            ),
            dimensions.width
          )}
        />
      </View>
    </ScreenContainer>
  );
};

export default withTheme(CustomerLoadingScreen);

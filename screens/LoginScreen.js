import React from 'react';
import {
  Button,
  IconButton,
  Pressable,
  ScreenContainer,
  SimpleStyleKeyboardAwareScrollView,
  TextInput,
  Touchable,
  withTheme,
} from '@draftbit/ui';
import { useIsFocused } from '@react-navigation/native';
import { ActivityIndicator, Keyboard, Modal, Text, View } from 'react-native';
import * as GlobalStyles from '../GlobalStyles.js';
import * as ERYDXanoApi from '../apis/ERYDXanoApi.js';
import LogoBlock from '../components/LogoBlock';
import * as GlobalVariables from '../config/GlobalVariableContext';
import * as CustomCode from '../custom-files/CustomCode';
import showBasicFlashMessage from '../global-functions/showBasicFlashMessage';
import palettes from '../themes/palettes';
import Breakpoints from '../utils/Breakpoints';
import * as StyleSheet from '../utils/StyleSheet';
import useWindowDimensions from '../utils/useWindowDimensions';

const LoginScreen = props => {
  const { theme, navigation } = props;
  const dimensions = useWindowDimensions();
  const Constants = GlobalVariables.useValues();
  const Variables = Constants;
  const setGlobalVariableValue = GlobalVariables.useSetValue();
  const [email, setEmail] = React.useState('');
  const [errorMessage, setErrorMessage] = React.useState('');
  const [isLoading, setIsLoading] = React.useState(false);
  const [password, setPassword] = React.useState('');
  const [role, setRole] = React.useState('customer');
  const [showPassword, setShowPassword] = React.useState(false);
  const [show_loading_modal, setShow_loading_modal] = React.useState(false);
  const [textInputValue, setTextInputValue] = React.useState('');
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
  const isFocused = useIsFocused();
  React.useEffect(() => {
    try {
      if (!isFocused) {
        return;
      }
      /* hidden 'Log to Console' action */
      // Customer-only app - redirect to customer screens
      if (Constants['ZRYD_AUTH_TOKEN']) {
        navigation.navigate('CustomerLoadingScreen');
      }
    } catch (err) {
      console.error(err);
    }
  }, [isFocused]);
  const passwordField80itYCh6Ref = React.useRef();

  return (
    <ScreenContainer hasSafeArea={false} scrollable={false}>
      {/* Container */}
      <View style={StyleSheet.applyWidth({ flex: 1 }, dimensions.width)}>
        <SimpleStyleKeyboardAwareScrollView
          enableAutomaticScroll={false}
          enableOnAndroid={false}
          enableResetScrollToCoords={false}
          showsVerticalScrollIndicator={true}
          viewIsInsideTabBar={false}
          keyboardShouldPersistTaps={'always'}
          style={StyleSheet.applyWidth({ flex: 1 }, dimensions.width)}
        >
          {/* Top View */}
          <View
            style={StyleSheet.applyWidth(
              { alignItems: 'stretch', margin: 20, paddingTop: 50 },
              dimensions.width
            )}
          >
            <LogoBlock />
            {/* Email */}
            <View
              {...GlobalStyles.ViewStyles(theme)['Form_Field_View'].props}
              style={StyleSheet.applyWidth(
                GlobalStyles.ViewStyles(theme)['Form_Field_View'].style,
                dimensions.width
              )}
            >
              <Text
                accessible={true}
                selectable={false}
                {...GlobalStyles.TextStyles(theme)['form_Labels'].props}
                style={StyleSheet.applyWidth(
                  GlobalStyles.TextStyles(theme)['form_Labels'].style,
                  dimensions.width
                )}
              >
                {'Email'}
              </Text>
              {/* Email Field */}
              <TextInput
                autoCapitalize={'none'}
                changeTextDelay={500}
                onChangeText={newEmailFieldValue => {
                  const textInputValue = newEmailFieldValue;
                  try {
                    setEmail(newEmailFieldValue);
                    setErrorMessage('');
                  } catch (err) {
                    console.error(err);
                  }
                }}
                onSubmitEditing={() => {
                  const textInputValue = undefined;
                  try {
                    if (email) {
                      passwordField80itYCh6Ref.current.focus();
                    }
                  } catch (err) {
                    console.error(err);
                  }
                }}
                webShowOutline={true}
                {...GlobalStyles.TextInputStyles(theme)['form_Inputs'].props}
                autoComplete={'username'}
                autoCorrect={false}
                keyboardType={'email-address'}
                placeholder={'Enter email...'}
                placeholderTextColor={theme.colors.text.light}
                returnKeyType={'next'}
                spellcheck={false}
                style={StyleSheet.applyWidth(
                  GlobalStyles.TextInputStyles(theme)['form_Inputs'].style,
                  dimensions.width
                )}
                textContentType={'username'}
                value={email}
              />
            </View>
            {/* Password */}
            <View
              {...GlobalStyles.ViewStyles(theme)['Form_Field_View'].props}
              style={StyleSheet.applyWidth(
                StyleSheet.compose(
                  GlobalStyles.ViewStyles(theme)['Form_Field_View'].style,
                  { justifyContent: 'center' }
                ),
                dimensions.width
              )}
            >
              <Text
                accessible={true}
                selectable={false}
                {...GlobalStyles.TextStyles(theme)['form_Labels'].props}
                style={StyleSheet.applyWidth(
                  GlobalStyles.TextStyles(theme)['form_Labels'].style,
                  dimensions.width
                )}
              >
                {'Password'}
              </Text>
              {/* Password Field */}
              <TextInput
                autoCapitalize={'none'}
                changeTextDelay={500}
                onChangeText={newPasswordFieldValue => {
                  try {
                    setPassword(newPasswordFieldValue);
                    setErrorMessage('');
                  } catch (err) {
                    console.error(err);
                  }
                }}
                onSubmitEditing={() => {
                  try {
                    /* hidden 'Dismiss Keyboard' action */
                  } catch (err) {
                    console.error(err);
                  }
                }}
                webShowOutline={true}
                {...GlobalStyles.TextInputStyles(theme)['form_Inputs'].props}
                autoComplete={'current-password'}
                autoCorrect={false}
                enablesReturnKeyAutomatically={true}
                placeholder={'Enter password...'}
                placeholderTextColor={theme.colors.text.light}
                ref={passwordField80itYCh6Ref}
                returnKeyLabel={'Login'}
                returnKeyType={'go'}
                secureTextEntry={!showPassword}
                spellcheck={true}
                style={StyleSheet.applyWidth(
                  GlobalStyles.TextInputStyles(theme)['form_Inputs'].style,
                  dimensions.width
                )}
                textContentType={'password'}
                value={password}
              />
              <IconButton
                onPress={() => {
                  try {
                    setShowPassword(!showPassword);
                  } catch (err) {
                    console.error(err);
                  }
                }}
                color={theme.colors.text.strong}
                icon={showPassword ? 'Entypo/eye-with-line' : 'Entypo/eye'}
                size={20}
                style={StyleSheet.applyWidth(
                  { position: 'absolute', right: 12, top: 52 },
                  dimensions.width
                )}
              />
            </View>
          </View>
          {/* CTAs */}
          <View
            style={StyleSheet.applyWidth(
              { marginTop: 40, paddingBottom: 70 },
              dimensions.width
            )}
          >
            {/* error msg */}
            <Text
              accessible={true}
              selectable={false}
              {...GlobalStyles.TextStyles(theme)['Text'].props}
              style={StyleSheet.applyWidth(
                StyleSheet.compose(
                  GlobalStyles.TextStyles(theme)['Text'].style,
                  { color: theme.colors.background.danger, textAlign: 'center' }
                ),
                dimensions.width
              )}
            >
              {errorMessage}
            </Text>
            {/* Login */}
            <Button
              accessible={true}
              iconPosition={'left'}
              onPress={() => {
                const handler = async () => {
                  try {
                    const foundError = inputValidations();
                    if (foundError) {
                      return;
                    }
                    setIsLoading(true);
                    const loginRes = (
                      await ERYDXanoApi.loginPOST(Constants, {
                        email: email,
                        password: password,
                      })
                    )?.json;
                    setIsLoading(false);
                    if (loginRes?.message?.length) {
                      setErrorMessage(loginRes?.message);
                    }
                    if (loginRes?.code || loginRes?.message) {
                      showBasicFlashMessage(
                        'Login failed!',
                        'error',
                        undefined,
                        undefined,
                        undefined,
                        true
                      );
                    }
                    if (loginRes?.code || loginRes?.message) {
                      return;
                    }
                    setGlobalVariableValue({
                      key: 'ZRYD_AUTH_TOKEN',
                      value: (() => {
                        const e = 'Bearer ' + loginRes?.authUser?.token;
                        console.log(e);
                        return e;
                      })(),
                    });
                    const authRole = (() => {
                      const e = loginRes?.authUser?.details;
                      console.log('details :', e);
                      return e;
                    })()?.role;
                    console.log(loginRes);
                    setGlobalVariableValue({
                      key: 'ZRYD_AUTH_USER_UUID',
                      value: loginRes?.authUser?.details?.uuid,
                    });
                    setGlobalVariableValue({
                      key: 'ZRYD_AUTH_ROLE',
                      value: authRole,
                    });
                    setPassword(null);
                    setEmail(null);
                    setShow_loading_modal(true);
                    // Customer-only app - only allow customer login
                    if (authRole === Constants['ENUM_CUSTOMER_VAL']) {
                      navigation.navigate('CustomerLoadingScreen');
                    } else {
                      // Non-customer roles not supported in this app
                      setErrorMessage('This app is for customers only. Please use the staff app.');
                      showBasicFlashMessage(
                        'Customer login only',
                        'error',
                        undefined,
                        undefined,
                        undefined,
                        true
                      );
                      setGlobalVariableValue({
                        key: 'ZRYD_AUTH_TOKEN',
                        value: '',
                      });
                      if (false) {
                        navigation.navigate('AdminDashboardScreen');
                      }
                    }
                  } catch (err) {
                    console.error(err);
                  }
                };
                handler();
              }}
              {...GlobalStyles.ButtonStyles(theme)['CTA'].props}
              loading={isLoading}
              style={StyleSheet.applyWidth(
                StyleSheet.compose(
                  GlobalStyles.ButtonStyles(theme)['CTA'].style,
                  { color: Constants['COLOR_CTA'], marginTop: 6 }
                ),
                dimensions.width
              )}
              title={'LOG IN'}
            />
            {/* Forgot Password */}
            <View
              style={StyleSheet.applyWidth(
                {
                  alignItems: 'center',
                  height: 48,
                  justifyContent: 'center',
                  marginBottom: 12,
                  marginTop: 20,
                },
                dimensions.width
              )}
            >
              <Pressable
                onPress={() => {
                  try {
                    navigation.navigate('ForgotPasswordScreen');
                  } catch (err) {
                    console.error(err);
                  }
                }}
              >
                {/* Text 2 */}
                <Text
                  accessible={true}
                  selectable={false}
                  {...GlobalStyles.TextStyles(theme)['Text'].props}
                  style={StyleSheet.applyWidth(
                    StyleSheet.compose(
                      GlobalStyles.TextStyles(theme)['Text'].style,
                      {
                        color: theme.colors.text.light,
                        fontFamily: 'Poppins_600SemiBold',
                        letterSpacing: 1.5,
                        textAlign: 'center',
                        textTransform: 'uppercase',
                      }
                    ),
                    dimensions.width
                  )}
                >
                  {'Forgot Password?'}
                </Text>
              </Pressable>
            </View>
            {/* Sign Up */}
            <View
              style={StyleSheet.applyWidth(
                { alignItems: 'center', height: 48, justifyContent: 'center' },
                dimensions.width
              )}
            >
              <Pressable
                onPress={() => {
                  try {
                    navigation.navigate('CustomerOnboardingVeriffScreen');
                  } catch (err) {
                    console.error(err);
                  }
                }}
              >
                {/* Text 2 */}
                <Text
                  accessible={true}
                  selectable={false}
                  {...GlobalStyles.TextStyles(theme)['Text'].props}
                  style={StyleSheet.applyWidth(
                    StyleSheet.compose(
                      GlobalStyles.TextStyles(theme)['Text'].style,
                      {
                        color: theme.colors.text.light,
                        fontFamily: 'Poppins_600SemiBold',
                        letterSpacing: 1.5,
                        textAlign: 'center',
                        textTransform: 'uppercase',
                      }
                    ),
                    dimensions.width
                  )}
                >
                  {'Sign Up'}
                </Text>
              </Pressable>
            </View>
          </View>
        </SimpleStyleKeyboardAwareScrollView>
      </View>
    </ScreenContainer>
  );
};

export default withTheme(LoginScreen);

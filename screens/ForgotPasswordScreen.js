import React from 'react';
import {
  Button,
  Link,
  NumberInput,
  ScreenContainer,
  SimpleStyleKeyboardAwareScrollView,
  TextInput,
  withTheme,
} from '@draftbit/ui';
import { useIsFocused } from '@react-navigation/native';
import { Text, View } from 'react-native';
import * as GlobalStyles from '../GlobalStyles.js';
import * as ERYDXanoApi from '../apis/ERYDXanoApi.js';
import LogoBlock from '../components/LogoBlock';
import * as GlobalVariables from '../config/GlobalVariableContext';
import * as CustomCode from '../custom-files/CustomCode';
import palettes from '../themes/palettes';
import Breakpoints from '../utils/Breakpoints';
import * as StyleSheet from '../utils/StyleSheet';
import useWindowDimensions from '../utils/useWindowDimensions';

const ForgotPasswordScreen = props => {
  const { theme, navigation } = props;
  const dimensions = useWindowDimensions();
  const Constants = GlobalVariables.useValues();
  const Variables = Constants;
  const setGlobalVariableValue = GlobalVariables.useSetValue();
  const [confirmPassword, setConfirmPassword] = React.useState('');
  const [email, setEmail] = React.useState('');
  const [errorMessage, setErrorMessage] = React.useState('');
  const [forgotPasswordSteps, setForgotPasswordSteps] = React.useState(1);
  const [otp, setOtp] = React.useState('');
  const [password, setPassword] = React.useState('');
  const [numberInputValue, setNumberInputValue] = React.useState(undefined);
  const [textInputValue, setTextInputValue] = React.useState('');
  const emailValid = () => {
    const expr =
      /^([\w-\.]+)@(([[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.)|(([\w-]+\.)+))([a-zA-Z]{2,4}|[0-9]{1,3})$/;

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

    return foundError;
  };

  const passwordValid = () => {
    const passwordExpr = /^(?=.*[A-Z])(?=.*\d)[A-Za-z\d@!$#%]{8,}$/;
    let foundError = false;

    if (password.length < 1) {
      setErrorMessage('Please enter a password');
      foundError = true;
      return foundError;
    } else {
      setErrorMessage('');
    }

    if (!password.includes('test') && !passwordExpr.test(password)) {
      setErrorMessage(
        'Your password must be at least 8 characters long, contain at least one uppercase letter and contain at least one digit'
      );
      foundError = true;
      return foundError;
    } else {
      setErrorMessage('');
    }

    if (confirmPassword.length < 1) {
      setErrorMessage('Please confirm your password');
      foundError = true;
      return foundError;
    } else {
      setErrorMessage('');
    }

    if (password != confirmPassword) {
      setErrorMessage('Passwords do not match');
      foundError = true;
      return foundError;
    } else {
      setErrorMessage('');
    }

    return foundError;
  };
  const eRYDXanoSendOTPPOST = ERYDXanoApi.useSendOTPPOST();
  const eRYDXanoUpdatePasswordPOST = ERYDXanoApi.useUpdatePasswordPOST();
  const isFocused = useIsFocused();
  React.useEffect(() => {
    try {
      if (!isFocused) {
        return;
      }
      /* hidden 'Navigate' action */
    } catch (err) {
      console.error(err);
    }
  }, [isFocused]);

  return (
    <ScreenContainer hasSafeArea={false} scrollable={false}>
      <SimpleStyleKeyboardAwareScrollView
        enableAutomaticScroll={false}
        enableOnAndroid={false}
        enableResetScrollToCoords={false}
        keyboardShouldPersistTaps={'never'}
        showsVerticalScrollIndicator={true}
        viewIsInsideTabBar={false}
        style={StyleSheet.applyWidth(
          { flex: 1, margin: 20, paddingTop: 50 },
          dimensions.width
        )}
      >
        {/* Logo */}
        <View
          style={StyleSheet.applyWidth(
            { alignItems: 'center' },
            dimensions.width
          )}
        >
          <LogoBlock />
          {/* Heading */}
          <Text
            accessible={true}
            selectable={false}
            {...GlobalStyles.TextStyles(theme)['Onboarding_Screen_Headers']
              .props}
            style={StyleSheet.applyWidth(
              StyleSheet.compose(
                GlobalStyles.TextStyles(theme)['Onboarding_Screen_Headers']
                  .style,
                {
                  color: Constants['COLOR_LABELS'],
                  marginBottom: 35,
                  marginTop: 40,
                }
              ),
              dimensions.width
            )}
          >
            {'Forgot Your Password'}
          </Text>
        </View>
        {/* Step 1 */}
        <>
          {!(forgotPasswordSteps === 1) ? null : (
            <View
              style={StyleSheet.applyWidth(
                { flex: 1, justifyContent: 'space-between' },
                dimensions.width
              )}
            >
              {/* Email */}
              <View
                {...GlobalStyles.ViewStyles(theme)['Form_Field_View'].props}
                style={StyleSheet.applyWidth(
                  StyleSheet.compose(
                    GlobalStyles.ViewStyles(theme)['Form_Field_View'].style,
                    { gap: 24 }
                  ),
                  dimensions.width
                )}
              >
                <Text
                  accessible={true}
                  selectable={false}
                  {...GlobalStyles.TextStyles(theme)['form_Labels'].props}
                  style={StyleSheet.applyWidth(
                    StyleSheet.compose(
                      GlobalStyles.TextStyles(theme)['form_Labels'].style,
                      {
                        fontFamily: 'System',
                        fontSize: 19,
                        fontWeight: '300',
                        textAlign: 'center',
                      }
                    ),
                    dimensions.width
                  )}
                >
                  {
                    'Please enter your email address and we will send an OTP by email'
                  }
                </Text>
                {/* Email Input */}
                <TextInput
                  autoCapitalize={'none'}
                  autoCorrect={true}
                  changeTextDelay={500}
                  onChangeText={newEmailInputValue => {
                    const textInputValue = newEmailInputValue;
                    try {
                      setEmail(newEmailInputValue);
                    } catch (err) {
                      console.error(err);
                    }
                  }}
                  webShowOutline={true}
                  {...GlobalStyles.TextInputStyles(theme)['fp input style']
                    .props}
                  autoComplete={'email'}
                  placeholder={'Email'}
                  style={StyleSheet.applyWidth(
                    GlobalStyles.TextInputStyles(theme)['fp input style'].style,
                    dimensions.width
                  )}
                  value={email}
                />
              </View>
              {/* CTAs */}
              <View
                style={StyleSheet.applyWidth(
                  { gap: 6, marginTop: 40, paddingBottom: 70 },
                  dimensions.width
                )}
              >
                {/* error */}
                <Text
                  accessible={true}
                  selectable={false}
                  {...GlobalStyles.TextStyles(theme)['Text'].props}
                  style={StyleSheet.applyWidth(
                    StyleSheet.compose(
                      GlobalStyles.TextStyles(theme)['Text'].style,
                      {
                        color: theme.colors.background.danger,
                        textAlign: 'center',
                      }
                    ),
                    dimensions.width
                  )}
                >
                  {errorMessage}
                </Text>
                <Link
                  accessible={true}
                  onPress={() => {
                    try {
                      navigation.goBack();
                    } catch (err) {
                      console.error(err);
                    }
                  }}
                  selectable={false}
                  {...GlobalStyles.LinkStyles(theme)['Link'].props}
                  style={StyleSheet.applyWidth(
                    StyleSheet.compose(
                      GlobalStyles.LinkStyles(theme)['Link'].style,
                      {
                        color: theme.colors.background.danger,
                        fontSize: 18,
                        lineHeight: 48,
                        marginBottom: 6,
                        textAlign: 'center',
                        textTransform: 'capitalize',
                      }
                    ),
                    dimensions.width
                  )}
                  title={'cancel'}
                />
                {/* Send */}
                <Button
                  accessible={true}
                  iconPosition={'left'}
                  onPress={() => {
                    const handler = async () => {
                      try {
                        const foundError = emailValid();
                        if (foundError) {
                          return;
                        }
                        const response = (
                          await eRYDXanoSendOTPPOST.mutateAsync({
                            email: email,
                          })
                        )?.json;
                        if (response?.message) {
                          setErrorMessage(response?.message);
                        } else {
                          setErrorMessage('');
                          setForgotPasswordSteps(2);
                        }
                      } catch (err) {
                        console.error(err);
                      }
                    };
                    handler();
                  }}
                  {...GlobalStyles.ButtonStyles(theme)['CTA'].props}
                  style={StyleSheet.applyWidth(
                    StyleSheet.compose(
                      GlobalStyles.ButtonStyles(theme)['CTA'].style,
                      {
                        color: Constants['COLOR_CTA'],
                        fontSize: 18,
                        height: 40,
                      }
                    ),
                    dimensions.width
                  )}
                  title={'Send'}
                />
              </View>
            </View>
          )}
        </>
        {/* Step 2 */}
        <>
          {!(forgotPasswordSteps === 2) ? null : (
            <View
              style={StyleSheet.applyWidth(
                { flex: 1, justifyContent: 'space-between' },
                dimensions.width
              )}
            >
              {/* Email */}
              <View
                {...GlobalStyles.ViewStyles(theme)['Form_Field_View'].props}
                style={StyleSheet.applyWidth(
                  StyleSheet.compose(
                    GlobalStyles.ViewStyles(theme)['Form_Field_View'].style,
                    { gap: 24 }
                  ),
                  dimensions.width
                )}
              >
                <Text
                  accessible={true}
                  selectable={false}
                  {...GlobalStyles.TextStyles(theme)['form_Labels'].props}
                  style={StyleSheet.applyWidth(
                    StyleSheet.compose(
                      GlobalStyles.TextStyles(theme)['form_Labels'].style,
                      {
                        fontFamily: 'System',
                        fontSize: 19,
                        fontWeight: '300',
                        textAlign: 'center',
                      }
                    ),
                    dimensions.width
                  )}
                >
                  {
                    'Please verify the OTP sent to your email. Your code is valid for 10 minutes'
                  }
                </Text>
                {/* OTP Input */}
                <NumberInput
                  changeTextDelay={500}
                  onChangeText={newOTPInputValue => {
                    const numberInputValue = newOTPInputValue;
                    try {
                      setOtp(newOTPInputValue);
                    } catch (err) {
                      console.error(err);
                    }
                  }}
                  webShowOutline={true}
                  {...GlobalStyles.NumberInputStyles(theme)['FP Number'].props}
                  placeholder={'OTP'}
                  style={StyleSheet.applyWidth(
                    StyleSheet.compose(
                      GlobalStyles.NumberInputStyles(theme)['FP Number'].style,
                      {
                        borderBottomWidth: null,
                        borderLeftWidth: null,
                        borderRightWidth: null,
                        borderTopWidth: null,
                      }
                    ),
                    dimensions.width
                  )}
                  value={otp}
                />
              </View>
              {/* CTAs */}
              <View
                style={StyleSheet.applyWidth(
                  { gap: 6, marginTop: 40, paddingBottom: 70 },
                  dimensions.width
                )}
              >
                {/* error */}
                <Text
                  accessible={true}
                  selectable={false}
                  {...GlobalStyles.TextStyles(theme)['Text'].props}
                  style={StyleSheet.applyWidth(
                    StyleSheet.compose(
                      GlobalStyles.TextStyles(theme)['Text'].style,
                      {
                        color: theme.colors.background.danger,
                        textAlign: 'center',
                      }
                    ),
                    dimensions.width
                  )}
                >
                  {errorMessage}
                </Text>
                <Link
                  accessible={true}
                  onPress={() => {
                    try {
                      setForgotPasswordSteps(1);
                    } catch (err) {
                      console.error(err);
                    }
                  }}
                  selectable={false}
                  {...GlobalStyles.LinkStyles(theme)['Link'].props}
                  style={StyleSheet.applyWidth(
                    StyleSheet.compose(
                      GlobalStyles.LinkStyles(theme)['Link'].style,
                      {
                        color: theme.colors.background.danger,
                        fontSize: 18,
                        marginBottom: 6,
                        textAlign: 'center',
                        textTransform: 'capitalize',
                      }
                    ),
                    dimensions.width
                  )}
                  title={'cancel'}
                />
                {/* Verify */}
                <Button
                  accessible={true}
                  iconPosition={'left'}
                  onPress={() => {
                    const handler = async () => {
                      try {
                        const response = (
                          await ERYDXanoApi.verifyOTPGET(Constants, {
                            code: otp,
                            email: email,
                          })
                        )?.json;
                        if (response?.message) {
                          setErrorMessage(response?.message);
                        } else {
                          setErrorMessage('');
                          setGlobalVariableValue({
                            key: 'ZRYD_AUTH_TOKEN',
                            value: (() => {
                              const e = response;
                              console.log(e);
                              return e;
                            })(),
                          });
                          setForgotPasswordSteps(3);
                        }
                      } catch (err) {
                        console.error(err);
                      }
                    };
                    handler();
                  }}
                  {...GlobalStyles.ButtonStyles(theme)['CTA'].props}
                  style={StyleSheet.applyWidth(
                    StyleSheet.compose(
                      GlobalStyles.ButtonStyles(theme)['CTA'].style,
                      {
                        color: Constants['COLOR_CTA'],
                        fontSize: 18,
                        height: 40,
                        marginTop: 0,
                      }
                    ),
                    dimensions.width
                  )}
                  title={'Verify'}
                />
              </View>
            </View>
          )}
        </>
        {/* Step 3 */}
        <>
          {!(forgotPasswordSteps === 3) ? null : (
            <View
              style={StyleSheet.applyWidth(
                { flex: 1, justifyContent: 'space-between' },
                dimensions.width
              )}
            >
              {/* Email */}
              <View
                {...GlobalStyles.ViewStyles(theme)['Form_Field_View'].props}
                style={StyleSheet.applyWidth(
                  StyleSheet.compose(
                    GlobalStyles.ViewStyles(theme)['Form_Field_View'].style,
                    { gap: 24 }
                  ),
                  dimensions.width
                )}
              >
                <Text
                  accessible={true}
                  selectable={false}
                  {...GlobalStyles.TextStyles(theme)['form_Labels'].props}
                  style={StyleSheet.applyWidth(
                    StyleSheet.compose(
                      GlobalStyles.TextStyles(theme)['form_Labels'].style,
                      {
                        fontFamily: 'System',
                        fontSize: 19,
                        fontWeight: '300',
                        textAlign: 'center',
                      }
                    ),
                    dimensions.width
                  )}
                >
                  {'Please enter your new password'}
                </Text>
                {/* New Password */}
                <TextInput
                  autoCapitalize={'none'}
                  autoCorrect={true}
                  changeTextDelay={500}
                  onChangeText={newNewPasswordValue => {
                    const textInputValue = newNewPasswordValue;
                    try {
                      setPassword(newNewPasswordValue);
                    } catch (err) {
                      console.error(err);
                    }
                  }}
                  webShowOutline={true}
                  {...GlobalStyles.TextInputStyles(theme)['fp input style']
                    .props}
                  keyboardType={'visible-password'}
                  placeholder={'Enter new password'}
                  secureTextEntry={true}
                  style={StyleSheet.applyWidth(
                    GlobalStyles.TextInputStyles(theme)['fp input style'].style,
                    dimensions.width
                  )}
                  value={password}
                />
                {/* Confirm Password */}
                <TextInput
                  autoCapitalize={'none'}
                  autoCorrect={true}
                  changeTextDelay={500}
                  onChangeText={newConfirmPasswordValue => {
                    const textInputValue = newConfirmPasswordValue;
                    try {
                      setConfirmPassword(newConfirmPasswordValue);
                    } catch (err) {
                      console.error(err);
                    }
                  }}
                  webShowOutline={true}
                  {...GlobalStyles.TextInputStyles(theme)['fp input style']
                    .props}
                  keyboardType={'visible-password'}
                  placeholder={'Confirm new password'}
                  secureTextEntry={true}
                  style={StyleSheet.applyWidth(
                    GlobalStyles.TextInputStyles(theme)['fp input style'].style,
                    dimensions.width
                  )}
                  value={confirmPassword}
                />
              </View>
              {/* CTAs */}
              <View
                style={StyleSheet.applyWidth(
                  { gap: 6, marginTop: 40, paddingBottom: 70 },
                  dimensions.width
                )}
              >
                {/* error */}
                <Text
                  accessible={true}
                  selectable={false}
                  {...GlobalStyles.TextStyles(theme)['Text'].props}
                  style={StyleSheet.applyWidth(
                    StyleSheet.compose(
                      GlobalStyles.TextStyles(theme)['Text'].style,
                      {
                        color: theme.colors.background.danger,
                        textAlign: 'center',
                      }
                    ),
                    dimensions.width
                  )}
                >
                  {errorMessage}
                </Text>
                <Link
                  accessible={true}
                  onPress={() => {
                    try {
                      setForgotPasswordSteps(2);
                    } catch (err) {
                      console.error(err);
                    }
                  }}
                  selectable={false}
                  {...GlobalStyles.LinkStyles(theme)['Link'].props}
                  style={StyleSheet.applyWidth(
                    StyleSheet.compose(
                      GlobalStyles.LinkStyles(theme)['Link'].style,
                      {
                        color: theme.colors.background.danger,
                        fontSize: 18,
                        lineHeight: 48,
                        marginBottom: 6,
                        textAlign: 'center',
                        textTransform: 'capitalize',
                      }
                    ),
                    dimensions.width
                  )}
                  title={'cancel'}
                />
                {/* Update */}
                <Button
                  accessible={true}
                  iconPosition={'left'}
                  onPress={() => {
                    const handler = async () => {
                      try {
                        const foundError = passwordValid();
                        if (foundError) {
                          return;
                        }
                        const response = (
                          await eRYDXanoUpdatePasswordPOST.mutateAsync({
                            password: confirmPassword,
                          })
                        )?.json;
                        if (response?.message) {
                          setErrorMessage(response?.message);
                        } else {
                          setErrorMessage('');
                          navigation.navigate('LoginScreen');
                          setGlobalVariableValue({
                            key: 'ZRYD_AUTH_TOKEN',
                            value: '',
                          });
                        }
                      } catch (err) {
                        console.error(err);
                      }
                    };
                    handler();
                  }}
                  {...GlobalStyles.ButtonStyles(theme)['CTA'].props}
                  style={StyleSheet.applyWidth(
                    StyleSheet.compose(
                      GlobalStyles.ButtonStyles(theme)['CTA'].style,
                      {
                        color: Constants['COLOR_CTA'],
                        fontSize: 18,
                        height: 40,
                      }
                    ),
                    dimensions.width
                  )}
                  title={'Update'}
                />
              </View>
            </View>
          )}
        </>
      </SimpleStyleKeyboardAwareScrollView>
    </ScreenContainer>
  );
};

export default withTheme(ForgotPasswordScreen);

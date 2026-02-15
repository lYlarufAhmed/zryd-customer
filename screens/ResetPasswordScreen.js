import React from 'react';
import {
  Button,
  ScreenContainer,
  SimpleStyleKeyboardAwareScrollView,
  TextInput,
  withTheme,
} from '@draftbit/ui';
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

const defaultProps = { email: 'qq@qq.qq' };

const ResetPasswordScreen = props => {
  const { theme, navigation } = props;
  const dimensions = useWindowDimensions();
  const Constants = GlobalVariables.useValues();
  const Variables = Constants;
  const [confirmPassword, setConfirmPassword] = React.useState('');
  const [errorMessage, setErrorMessage] = React.useState('');
  const [isLoading, setIsLoading] = React.useState(false);
  const [newPassword, setNewPassword] = React.useState('');
  const [textInputValue, setTextInputValue] = React.useState('');
  const inputValidations = () => {
    const passwordExpr = /^(?=.*[A-Za-z])(?=.*\d)[A-Za-z\d@!$#%]{8,}$/;

    let foundError = false;

    if (newPassword.length < 1) {
      setErrorMessage('Please enter a Password');
      foundError = true;
      return foundError;
    } else {
      setErrorMessage('');
    }

    if (confirmPassword.length < 1) {
      setErrorMessage('Please enter a Password');
      foundError = true;
      return foundError;
    } else {
      setErrorMessage('');
    }

    if (confirmPassword != newPassword) {
      setErrorMessage('Both Passwords should be same');
      foundError = true;
      return foundError;
    } else {
      setErrorMessage('');
    }

    return foundError;
  };

  return (
    <ScreenContainer hasSafeArea={false} scrollable={false}>
      {/* Container */}
      <View style={StyleSheet.applyWidth({ flex: 1 }, dimensions.width)}>
        <SimpleStyleKeyboardAwareScrollView
          enableAutomaticScroll={false}
          enableOnAndroid={false}
          enableResetScrollToCoords={false}
          keyboardShouldPersistTaps={'never'}
          showsVerticalScrollIndicator={true}
          viewIsInsideTabBar={false}
          style={StyleSheet.applyWidth({ flex: 1 }, dimensions.width)}
        >
          {/* Top View */}
          <View
            style={StyleSheet.applyWidth(
              { alignItems: 'stretch', flex: 1, margin: 20, paddingTop: 50 },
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
            {/* Confirm Password */}
            <View
              {...GlobalStyles.ViewStyles(theme)['Form_Field_View'].props}
              style={StyleSheet.applyWidth(
                StyleSheet.compose(
                  GlobalStyles.ViewStyles(theme)['Form_Field_View'].style,
                  { marginTop: 45 }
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
                      fontFamily: 'Poppins_400Regular',
                      fontSize: 19,
                      textAlign: 'center',
                    }
                  ),
                  dimensions.width
                )}
              >
                {'Confirm New Password'}
              </Text>
              <TextInput
                autoCapitalize={'none'}
                autoCorrect={true}
                changeTextDelay={500}
                onChangeText={newTextInputValue => {
                  try {
                    setConfirmPassword(newTextInputValue);
                  } catch (err) {
                    console.error(err);
                  }
                }}
                webShowOutline={true}
                {...GlobalStyles.TextInputStyles(theme)['form_Inputs'].props}
                placeholder={''}
                placeholderTextColor={theme.colors.text.light}
                secureTextEntry={true}
                style={StyleSheet.applyWidth(
                  StyleSheet.compose(
                    GlobalStyles.TextInputStyles(theme)['form_Inputs'].style,
                    {
                      borderBottomWidth: 3,
                      borderColor: theme.colors.text.strong,
                      borderLeftWidth: 3,
                      borderRightWidth: 3,
                      borderTopWidth: 3,
                      borderWidth: 2,
                      height: 47,
                    }
                  ),
                  dimensions.width
                )}
                value={confirmPassword}
              />
            </View>
          </View>
          {/* error */}
          <Text
            accessible={true}
            selectable={false}
            {...GlobalStyles.TextStyles(theme)['form_Labels'].props}
            style={StyleSheet.applyWidth(
              StyleSheet.compose(
                GlobalStyles.TextStyles(theme)['form_Labels'].style,
                {
                  color: theme.colors.background.danger,
                  fontFamily: 'Poppins_400Regular',
                  fontSize: 15,
                  textAlign: 'center',
                }
              ),
              dimensions.width
            )}
          >
            {errorMessage}
          </Text>
          {/* CTAs */}
          <View
            style={StyleSheet.applyWidth(
              { marginTop: 40, paddingBottom: 70 },
              dimensions.width
            )}
          >
            {/* Reset Password */}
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
                    const api_Response = (
                      await ERYDXanoApi.resetPasswordPOST(Constants, {
                        email: props.route?.params?.email ?? defaultProps.email,
                        password: newPassword,
                      })
                    )?.json;
                    setIsLoading(false);
                    if (api_Response?.status === 'Success!') {
                      navigation.navigate('LoginScreen');
                    }
                    console.log(api_Response);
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
                  {
                    color: Constants['COLOR_CTA'],
                    fontSize: 18,
                    height: 55,
                    marginTop: 0,
                  }
                ),
                dimensions.width
              )}
              title={'Reset Password'}
            />
          </View>
        </SimpleStyleKeyboardAwareScrollView>
      </View>
    </ScreenContainer>
  );
};

export default withTheme(ResetPasswordScreen);

import React from 'react';
import {
  Button,
  RadioButtonGroup,
  RadioButtonRow,
  TextInput,
  withTheme,
} from '@draftbit/ui';
import { useNavigation } from '@react-navigation/native';
import { Text, View } from 'react-native';
import { KeyboardAwareScrollView } from 'react-native-keyboard-aware-scroll-view';
import * as GlobalStyles from '../GlobalStyles.js';
import * as ERYDXanoApi from '../apis/ERYDXanoApi.js';
import * as GlobalVariables from '../config/GlobalVariableContext';
import * as CustomCode from '../custom-files/CustomCode';
import palettes from '../themes/palettes';
import Breakpoints from '../utils/Breakpoints';
import * as StyleSheet from '../utils/StyleSheet';
import useWindowDimensions from '../utils/useWindowDimensions';

const UserFormBlock = props => {
  const { theme } = props;
  const dimensions = useWindowDimensions();
  const navigation = useNavigation();
  const Constants = GlobalVariables.useValues();
  const Variables = Constants;
  const setGlobalVariableValue = GlobalVariables.useSetValue();
  const [email, setEmail] = React.useState('');
  const [errorMessage, setErrorMessage] = React.useState('');
  const [fName, setFName] = React.useState('');
  const [isLoading, setIsLoading] = React.useState(false);
  const [lName, setLName] = React.useState('');
  const [password, setPassword] = React.useState('');
  const [role, setRole] = React.useState('');
  const [roleTitle, setRoleTitle] = React.useState('');
  const [textInputValue, setTextInputValue] = React.useState('');
  const inputValidations = () => {
    const expr =
      /^([\w-\.]+)@(([[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.)|(([\w-]+\.)+))([a-zA-Z]{2,4}|[0-9]{1,3})$/;
    const passwordExpr = /^(?=.*[A-Z])(?=.*\d)[A-Za-z\d@!$#%]{8,}$/;

    let foundError = false;

    if (fName.length < 1) {
      setErrorMessage('Please enter First Name');
      foundError = true;
      return foundError;
    } else {
      setErrorMessage('');
    }

    if (lName.length < 1) {
      setErrorMessage('Please enter Last Name');
      foundError = true;
      return foundError;
    } else {
      setErrorMessage('');
    }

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

    console.log(password);
    if (!password.includes('test') && !passwordExpr.test(password)) {
      setErrorMessage(
        'Your password must be at least 8 characters long, contain at least one uppercase letter and contain at least one digit'
      );
      foundError = true;
      return foundError;
    } else {
      setErrorMessage('');
    }

    return foundError;
  };

  return (
    <View style={StyleSheet.applyWidth({ flex: 1 }, dimensions.width)}>
      <KeyboardAwareScrollView
        enableAutomaticScroll={false}
        enableOnAndroid={false}
        enableResetScrollToCoords={false}
        showsVerticalScrollIndicator={true}
        viewIsInsideTabBar={false}
        contentContainerStyle={StyleSheet.applyWidth(
          { flex: 1 },
          dimensions.width
        )}
        keyboardShouldPersistTaps={'always'}
      >
        {/* Top View */}
        <View
          style={StyleSheet.applyWidth(
            { alignItems: 'stretch', flex: 1, margin: 20, paddingTop: 50 },
            dimensions.width
          )}
        >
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
                { color: Constants['COLOR_LABELS'] }
              ),
              dimensions.width
            )}
          >
            {'New '}
            {roleTitle}
            {' Signup'}
          </Text>
          {/* First Name */}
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
              {'First Name'}
            </Text>
            <TextInput
              autoCapitalize={'none'}
              autoCorrect={true}
              changeTextDelay={500}
              onChangeText={newTextInputValue => {
                const textInputValue = newTextInputValue;
                try {
                  setFName(newTextInputValue);
                  setErrorMessage('');
                } catch (err) {
                  console.error(err);
                }
              }}
              webShowOutline={true}
              {...GlobalStyles.TextInputStyles(theme)['form_Inputs'].props}
              autoComplete={'name'}
              placeholder={'Enter full name...'}
              placeholderTextColor={theme.colors.text.light}
              style={StyleSheet.applyWidth(
                GlobalStyles.TextInputStyles(theme)['form_Inputs'].style,
                dimensions.width
              )}
              value={fName}
            />
          </View>
          {/* Last Name */}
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
              {'Last Name'}
            </Text>
            <TextInput
              autoCapitalize={'none'}
              autoCorrect={true}
              changeTextDelay={500}
              onChangeText={newTextInputValue => {
                try {
                  setLName(newTextInputValue);
                  setErrorMessage('');
                } catch (err) {
                  console.error(err);
                }
              }}
              webShowOutline={true}
              {...GlobalStyles.TextInputStyles(theme)['form_Inputs'].props}
              autoComplete={'name'}
              placeholder={'Enter full name...'}
              placeholderTextColor={theme.colors.text.light}
              style={StyleSheet.applyWidth(
                GlobalStyles.TextInputStyles(theme)['form_Inputs'].style,
                dimensions.width
              )}
              value={lName}
            />
          </View>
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
            <TextInput
              autoCapitalize={'none'}
              autoCorrect={true}
              changeTextDelay={500}
              onChangeText={newTextInputValue => {
                try {
                  setEmail(newTextInputValue);
                  setErrorMessage('');
                } catch (err) {
                  console.error(err);
                }
              }}
              webShowOutline={true}
              {...GlobalStyles.TextInputStyles(theme)['form_Inputs'].props}
              autoComplete={'email'}
              keyboardType={'email-address'}
              placeholder={'Enter email...'}
              placeholderTextColor={theme.colors.text.light}
              style={StyleSheet.applyWidth(
                GlobalStyles.TextInputStyles(theme)['form_Inputs'].style,
                dimensions.width
              )}
              value={email}
            />
          </View>
          {/* Password */}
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
              {'Password'}
            </Text>
            <TextInput
              autoCapitalize={'none'}
              autoCorrect={true}
              changeTextDelay={500}
              onChangeText={newTextInputValue => {
                try {
                  setPassword(newTextInputValue);
                  setErrorMessage('');
                } catch (err) {
                  console.error(err);
                }
              }}
              webShowOutline={true}
              {...GlobalStyles.TextInputStyles(theme)['form_Inputs'].props}
              placeholder={'Enter password...'}
              placeholderTextColor={theme.colors.text.light}
              secureTextEntry={true}
              style={StyleSheet.applyWidth(
                GlobalStyles.TextInputStyles(theme)['form_Inputs'].style,
                dimensions.width
              )}
              value={password}
            />
          </View>
          {/* Type */}
          <View
            style={StyleSheet.applyWidth(
              {
                alignItems: 'stretch',
                flexDirection: 'row',
                justifyContent: 'flex-start',
              },
              dimensions.width
            )}
          >
            <View
              style={StyleSheet.applyWidth(
                { justifyContent: 'center' },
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
                {'Role:'}
              </Text>
            </View>

            <RadioButtonGroup
              onValueChange={newRadioButtonGroupValue => {
                try {
                  setRole(newRadioButtonGroupValue);
                } catch (err) {
                  console.error(err);
                }
              }}
              direction={'horizontal'}
              value={role}
            >
              {/* customer */}
              <RadioButtonRow
                color={theme.colors.text.strong}
                label={'Customer'}
                unselectedColor={theme.colors.text.strong}
                value={'customer'}
              />
              {/* employee */}
              <RadioButtonRow
                color={theme.colors.text.strong}
                label={'Employee'}
                unselectedColor={theme.colors.text.strong}
                value={'employee'}
              />
            </RadioButtonGroup>
          </View>

          <View
            style={StyleSheet.applyWidth(
              { flex: 1, justifyContent: 'center' },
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
                    marginLeft: 50,
                    marginRight: 50,
                    textAlign: 'center',
                  }
                ),
                dimensions.width
              )}
            >
              {errorMessage}
            </Text>
          </View>
        </View>
        {/* CTAs */}
        <View
          style={StyleSheet.applyWidth({ paddingBottom: 70 }, dimensions.width)}
        >
          {/* Sign up */}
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
                    await ERYDXanoApi.signUpPOST(Constants, {
                      email: email,
                      firstName: fName,
                      lastName: lName,
                      password: password,
                      role: role,
                    })
                  )?.json;
                  if (api_Response?.authToken?.length) {
                    setGlobalVariableValue({
                      key: 'ERYD_AUTH_TOKEN',
                      value: 'Bearer ' + api_Response?.authToken,
                    });
                  }
                  if (api_Response?.message?.length) {
                    setErrorMessage(api_Response?.message);
                  }
                  setIsLoading(false);
                  console.log(api_Response);
                  if (api_Response?.authToken?.length) {
                    navigation.navigate('BottomTabNavigator');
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
            title={'SIGNUP'}
          />
          {/* Login */}
          <Button
            accessible={true}
            iconPosition={'left'}
            onPress={() => {
              try {
                navigation.navigate('LoginScreen');
              } catch (err) {
                console.error(err);
              }
            }}
            {...GlobalStyles.ButtonStyles(theme)['CTA'].props}
            style={StyleSheet.applyWidth(
              StyleSheet.compose(
                GlobalStyles.ButtonStyles(theme)['CTA'].style,
                {
                  color: Constants['COLOR_CTA'],
                  letterSpacing: 1.5,
                  marginTop: 0,
                }
              ),
              dimensions.width
            )}
            title={'ALREADY A USER? LOG IN'}
          />
        </View>
      </KeyboardAwareScrollView>
    </View>
  );
};

export default withTheme(UserFormBlock);

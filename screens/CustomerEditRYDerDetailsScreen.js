import React from 'react';
import {
  Button,
  DatePicker,
  Icon,
  IconButton,
  Picker,
  Pressable,
  RadioButtonGroup,
  RadioButtonRow,
  ScreenContainer,
  SimpleStyleFlatList,
  SimpleStyleKeyboardAwareScrollView,
  TextInput,
  withTheme,
} from '@draftbit/ui';
import { useIsFocused } from '@react-navigation/native';
import { ActivityIndicator, Image, Text, View } from 'react-native';
import { Fetch } from 'react-request';
import * as GlobalStyles from '../GlobalStyles.js';
import * as ERYDXanoApi from '../apis/ERYDXanoApi.js';
import SideMenuBlock from '../components/SideMenuBlock';
import TopNavigationBlock from '../components/TopNavigationBlock';
import * as GlobalVariables from '../config/GlobalVariableContext';
import formatPhoneNumberAYG from '../global-functions/formatPhoneNumberAYG';
import showBasicFlashMessage from '../global-functions/showBasicFlashMessage';
import palettes from '../themes/palettes';
import Breakpoints from '../utils/Breakpoints';
import * as StyleSheet from '../utils/StyleSheet';
import imageSource from '../utils/imageSource';
import useWindowDimensions from '../utils/useWindowDimensions';

const defaultProps = { id: 136 };

const CustomerEditRYDerDetailsScreen = props => {
  const { theme, navigation } = props;
  const dimensions = useWindowDimensions();
  const Constants = GlobalVariables.useValues();
  const Variables = Constants;
  const setGlobalVariableValue = GlobalVariables.useSetValue();
  const [address, setAddress] = React.useState('');
  const [cellPhone, setCellPhone] = React.useState('');
  const [dlNumber, setDlNumber] = React.useState(0);
  const [dob, setDob] = React.useState({});
  const [email, setEmail] = React.useState('');
  const [errMsg, setErrMsg] = React.useState('');
  const [first_name, setFirst_name] = React.useState('');
  const [gender, setGender] = React.useState('');
  const [genderOptions, setGenderOptions] = React.useState([]);
  const [isAdult, setIsAdult] = React.useState(false);
  const [isEditing, setIsEditing] = React.useState(true);
  const [last_name, setLast_name] = React.useState('');
  const [parantFirstName, setParantFirstName] = React.useState('');
  const [parentLastName, setParentLastName] = React.useState('');
  const eRYDXanoUpdateCustomerProfilePUT =
    ERYDXanoApi.useUpdateCustomerProfilePUT();
  const eRYDXanoPatchRaiderInfoPATCH = ERYDXanoApi.usePatchRaiderInfoPATCH();

  return (
    <ScreenContainer scrollable={false} hasSafeArea={true}>
      <>{!Constants['SHOW_SIDE_MENU'] ? null : <SideMenuBlock />}</>
      {/* Container */}
      <View style={StyleSheet.applyWidth({ flex: 1 }, dimensions.width)}>
        <TopNavigationBlock
          isBackIconVisible={true}
          screenName={'Edit RYDer Profile'}
        />
        <View style={StyleSheet.applyWidth({ flex: 1 }, dimensions.width)}>
          <SimpleStyleKeyboardAwareScrollView
            enableOnAndroid={false}
            enableResetScrollToCoords={false}
            showsVerticalScrollIndicator={true}
            viewIsInsideTabBar={false}
            enableAutomaticScroll={true}
            keyboardShouldPersistTaps={'always'}
            style={StyleSheet.applyWidth({ height: '100%' }, dimensions.width)}
          >
            {/* Main 2 */}
            <View
              style={StyleSheet.applyWidth(
                { height: '100%', justifyContent: 'space-around' },
                dimensions.width
              )}
            >
              <ERYDXanoApi.FetchGetRaiderDetailsGET
                handlers={{
                  on401: fetchData => {
                    try {
                      /* hidden 'Set Variable' action */
                      /* hidden 'Set Variable' action */
                      /* hidden 'Set Variable' action */
                      /* hidden 'Navigate' action */
                    } catch (err) {
                      console.error(err);
                    }
                  },
                  on4xx: fetchData => {
                    try {
                      setGlobalVariableValue({
                        key: 'ZRYD_AUTH_TOKEN',
                        value: null,
                      });
                      if (navigation.canGoBack()) {
                        navigation.popToTop();
                      }
                      navigation.replace('LoginScreen');
                    } catch (err) {
                      console.error(err);
                    }
                  },
                  onData: fetchData => {
                    try {
                      /* hidden 'Set Variable' action */
                      setDlNumber(fetchData?.dl_number);
                      setCellPhone(fetchData?.phone_number);
                      setEmail(fetchData?.email);
                      setFirst_name(fetchData?.first_name);
                      setLast_name(fetchData?.last_name);
                      setIsAdult(fetchData?.is_adult);
                      undefined;
                      setParentLastName(fetchData?.parent_last_name);
                    } catch (err) {
                      console.error(err);
                    }
                  },
                }}
                rider_id={props.route?.params?.id ?? defaultProps.id}
              >
                {({ loading, error, data, refetchGetRaiderDetails }) => {
                  const fetchData = data?.json;
                  if (loading) {
                    return <ActivityIndicator />;
                  }

                  if (error || data?.status < 200 || data?.status >= 300) {
                    return <ActivityIndicator />;
                  }

                  return (
                    <>
                      {/* Top View */}
                      <View
                        style={StyleSheet.applyWidth(
                          { alignItems: 'stretch', flex: 1, margin: 20 },
                          dimensions.width
                        )}
                      >
                        {/* First */}
                        <View
                          {...GlobalStyles.ViewStyles(theme)['Form_Field_View']
                            .props}
                          style={StyleSheet.applyWidth(
                            GlobalStyles.ViewStyles(theme)['Form_Field_View']
                              .style,
                            dimensions.width
                          )}
                        >
                          <Text
                            accessible={true}
                            selectable={false}
                            {...GlobalStyles.TextStyles(theme)['form_Labels']
                              .props}
                            style={StyleSheet.applyWidth(
                              GlobalStyles.TextStyles(theme)['form_Labels']
                                .style,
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
                              try {
                                setFirst_name(newTextInputValue);
                              } catch (err) {
                                console.error(err);
                              }
                            }}
                            webShowOutline={true}
                            {...GlobalStyles.TextInputStyles(theme)[
                              'form_Inputs'
                            ].props}
                            autoComplete={'name'}
                            placeholder={'First name'}
                            placeholderTextColor={theme.colors.text.light}
                            style={StyleSheet.applyWidth(
                              StyleSheet.compose(
                                GlobalStyles.TextInputStyles(theme)[
                                  'form_Inputs'
                                ].style,
                                { borderColor: theme.colors.border.brand }
                              ),
                              dimensions.width
                            )}
                            value={first_name}
                          />
                        </View>
                        {/* Last */}
                        <View
                          {...GlobalStyles.ViewStyles(theme)['Form_Field_View']
                            .props}
                          style={StyleSheet.applyWidth(
                            GlobalStyles.ViewStyles(theme)['Form_Field_View']
                              .style,
                            dimensions.width
                          )}
                        >
                          <Text
                            accessible={true}
                            selectable={false}
                            {...GlobalStyles.TextStyles(theme)['form_Labels']
                              .props}
                            style={StyleSheet.applyWidth(
                              GlobalStyles.TextStyles(theme)['form_Labels']
                                .style,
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
                                setLast_name(newTextInputValue);
                              } catch (err) {
                                console.error(err);
                              }
                            }}
                            webShowOutline={true}
                            {...GlobalStyles.TextInputStyles(theme)[
                              'form_Inputs'
                            ].props}
                            autoComplete={'name'}
                            placeholder={'Last name...'}
                            placeholderTextColor={theme.colors.text.light}
                            style={StyleSheet.applyWidth(
                              StyleSheet.compose(
                                GlobalStyles.TextInputStyles(theme)[
                                  'form_Inputs'
                                ].style,
                                {
                                  borderColor: [
                                    {
                                      minWidth: Breakpoints.Mobile,
                                      value: theme.colors.border.brand,
                                    },
                                    {
                                      minWidth: Breakpoints.Mobile,
                                      value:
                                        /* invalid CustomFunctionCall */ undefined,
                                    },
                                  ],
                                }
                              ),
                              dimensions.width
                            )}
                            value={last_name}
                          />
                        </View>
                        {/* Phone Number  */}
                        <View
                          {...GlobalStyles.ViewStyles(theme)['Form_Field_View']
                            .props}
                          style={StyleSheet.applyWidth(
                            GlobalStyles.ViewStyles(theme)['Form_Field_View']
                              .style,
                            dimensions.width
                          )}
                        >
                          <Text
                            accessible={true}
                            selectable={false}
                            {...GlobalStyles.TextStyles(theme)['form_Labels']
                              .props}
                            style={StyleSheet.applyWidth(
                              GlobalStyles.TextStyles(theme)['form_Labels']
                                .style,
                              dimensions.width
                            )}
                          >
                            {'Phone Number'}
                          </Text>
                          <TextInput
                            autoCapitalize={'none'}
                            autoCorrect={true}
                            changeTextDelay={500}
                            onChangeText={newTextInputValue => {
                              try {
                                setCellPhone(
                                  formatPhoneNumberAYG(newTextInputValue)
                                );
                              } catch (err) {
                                console.error(err);
                              }
                            }}
                            webShowOutline={true}
                            {...GlobalStyles.TextInputStyles(theme)[
                              'form_Inputs'
                            ].props}
                            autoComplete={'email'}
                            keyboardType={'email-address'}
                            placeholder={'Enter Number...'}
                            placeholderTextColor={theme.colors.text.light}
                            style={StyleSheet.applyWidth(
                              StyleSheet.compose(
                                GlobalStyles.TextInputStyles(theme)[
                                  'form_Inputs'
                                ].style,
                                {
                                  borderColor: [
                                    {
                                      minWidth: Breakpoints.Mobile,
                                      value: theme.colors.border.brand,
                                    },
                                    {
                                      minWidth: Breakpoints.Mobile,
                                      value:
                                        /* invalid CustomFunctionCall */ undefined,
                                    },
                                  ],
                                }
                              ),
                              dimensions.width
                            )}
                            value={cellPhone}
                          />
                        </View>
                        {/* DL No. */}
                        <View
                          {...GlobalStyles.ViewStyles(theme)['Form_Field_View']
                            .props}
                          style={StyleSheet.applyWidth(
                            GlobalStyles.ViewStyles(theme)['Form_Field_View']
                              .style,
                            dimensions.width
                          )}
                        >
                          <Text
                            accessible={true}
                            selectable={false}
                            {...GlobalStyles.TextStyles(theme)['form_Labels']
                              .props}
                            style={StyleSheet.applyWidth(
                              GlobalStyles.TextStyles(theme)['form_Labels']
                                .style,
                              dimensions.width
                            )}
                          >
                            {'DL Number'}
                          </Text>
                          <TextInput
                            autoCapitalize={'none'}
                            autoCorrect={true}
                            changeTextDelay={500}
                            onChangeText={newTextInputValue => {
                              try {
                                /* 'Set Variable' action requires configuration: choose a variable */
                                setDlNumber(newTextInputValue);
                              } catch (err) {
                                console.error(err);
                              }
                            }}
                            webShowOutline={true}
                            {...GlobalStyles.TextInputStyles(theme)[
                              'form_Inputs'
                            ].props}
                            autoComplete={'email'}
                            keyboardType={'email-address'}
                            placeholder={'Please Enter Your DL no'}
                            placeholderTextColor={theme.colors.text.light}
                            style={StyleSheet.applyWidth(
                              StyleSheet.compose(
                                GlobalStyles.TextInputStyles(theme)[
                                  'form_Inputs'
                                ].style,
                                {
                                  borderColor: [
                                    {
                                      minWidth: Breakpoints.Mobile,
                                      value: theme.colors.border.brand,
                                    },
                                    {
                                      minWidth: Breakpoints.Mobile,
                                      value:
                                        /* invalid CustomFunctionCall */ undefined,
                                    },
                                  ],
                                }
                              ),
                              dimensions.width
                            )}
                            value={dlNumber}
                          />
                        </View>
                        {/* Parent First Name */}
                        <>
                          {fetchData?.is_adult ? null : (
                            <View
                              {...GlobalStyles.ViewStyles(theme)[
                                'Form_Field_View'
                              ].props}
                              style={StyleSheet.applyWidth(
                                GlobalStyles.ViewStyles(theme)[
                                  'Form_Field_View'
                                ].style,
                                dimensions.width
                              )}
                            >
                              <Text
                                accessible={true}
                                selectable={false}
                                {...GlobalStyles.TextStyles(theme)[
                                  'form_Labels'
                                ].props}
                                style={StyleSheet.applyWidth(
                                  GlobalStyles.TextStyles(theme)['form_Labels']
                                    .style,
                                  dimensions.width
                                )}
                              >
                                {'Parent First Name'}
                              </Text>
                              <TextInput
                                autoCapitalize={'none'}
                                autoCorrect={true}
                                changeTextDelay={500}
                                onChangeText={newTextInputValue => {
                                  try {
                                    setParantFirstName(newTextInputValue);
                                  } catch (err) {
                                    console.error(err);
                                  }
                                }}
                                webShowOutline={true}
                                {...GlobalStyles.TextInputStyles(theme)[
                                  'form_Inputs'
                                ].props}
                                autoComplete={'email'}
                                keyboardType={'email-address'}
                                placeholder={'Please Enter First Name'}
                                placeholderTextColor={theme.colors.text.light}
                                style={StyleSheet.applyWidth(
                                  StyleSheet.compose(
                                    GlobalStyles.TextInputStyles(theme)[
                                      'form_Inputs'
                                    ].style,
                                    {
                                      borderColor: [
                                        {
                                          minWidth: Breakpoints.Mobile,
                                          value: theme.colors.border.brand,
                                        },
                                        {
                                          minWidth: Breakpoints.Mobile,
                                          value:
                                            /* invalid CustomFunctionCall */ undefined,
                                        },
                                      ],
                                    }
                                  ),
                                  dimensions.width
                                )}
                                value={parantFirstName}
                              />
                            </View>
                          )}
                        </>
                        {/* Parent Last Name */}
                        <>
                          {fetchData?.is_adult ? null : (
                            <View
                              {...GlobalStyles.ViewStyles(theme)[
                                'Form_Field_View'
                              ].props}
                              style={StyleSheet.applyWidth(
                                GlobalStyles.ViewStyles(theme)[
                                  'Form_Field_View'
                                ].style,
                                dimensions.width
                              )}
                            >
                              <Text
                                accessible={true}
                                selectable={false}
                                {...GlobalStyles.TextStyles(theme)[
                                  'form_Labels'
                                ].props}
                                style={StyleSheet.applyWidth(
                                  GlobalStyles.TextStyles(theme)['form_Labels']
                                    .style,
                                  dimensions.width
                                )}
                              >
                                {'Parent Last Name'}
                              </Text>
                              <TextInput
                                autoCapitalize={'none'}
                                autoCorrect={true}
                                changeTextDelay={500}
                                onChangeText={newTextInputValue => {
                                  try {
                                    setParentLastName(newTextInputValue);
                                  } catch (err) {
                                    console.error(err);
                                  }
                                }}
                                webShowOutline={true}
                                {...GlobalStyles.TextInputStyles(theme)[
                                  'form_Inputs'
                                ].props}
                                autoComplete={'email'}
                                keyboardType={'email-address'}
                                placeholder={'Please Enter Last Name'}
                                placeholderTextColor={theme.colors.text.light}
                                style={StyleSheet.applyWidth(
                                  StyleSheet.compose(
                                    GlobalStyles.TextInputStyles(theme)[
                                      'form_Inputs'
                                    ].style,
                                    {
                                      borderColor: [
                                        {
                                          minWidth: Breakpoints.Mobile,
                                          value: theme.colors.border.brand,
                                        },
                                        {
                                          minWidth: Breakpoints.Mobile,
                                          value:
                                            /* invalid CustomFunctionCall */ undefined,
                                        },
                                      ],
                                    }
                                  ),
                                  dimensions.width
                                )}
                                value={parentLastName}
                              />
                            </View>
                          )}
                        </>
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
                            {errMsg}
                          </Text>
                        </View>
                        {/* CTAs */}
                        <View
                          style={StyleSheet.applyWidth(
                            {
                              backgroundColor: theme.colors.background.danger,
                              justifyContent: 'center',
                              marginTop: 5,
                              width: '100%',
                            },
                            dimensions.width
                          )}
                        >
                          {/* save btn */}
                          <Button
                            accessible={true}
                            iconPosition={'left'}
                            onPress={() => {
                              const handler = async () => {
                                try {
                                  const isEmptyName = !(
                                    first_name || last_name
                                  );
                                  if (isEmptyName) {
                                    showBasicFlashMessage(
                                      'Name can not be empty!',
                                      'error',
                                      undefined,
                                      undefined,
                                      undefined,
                                      undefined
                                    );
                                  }
                                  if (!(first_name || last_name)) {
                                    return;
                                  }
                                  const api_Response = (
                                    await eRYDXanoPatchRaiderInfoPATCH.mutateAsync(
                                      {
                                        First_name: first_name,
                                        customer_id: fetchData?.customer_id,
                                        dl_number: dlNumber,
                                        dl_variff_id: fetchData?.dl_veriff_id,
                                        email: email,
                                        is_adult: isAdult,
                                        is_customer: fetchData?.is_customer,
                                        last_name: last_name,
                                        parent_first_name: parantFirstName,
                                        parent_id: fetchData?.parent_id,
                                        parent_last_name: parentLastName,
                                        phone_no: cellPhone,
                                        raider_id:
                                          props.route?.params?.id ??
                                          defaultProps.id,
                                        signature: null,
                                      }
                                    )
                                  )?.json;
                                  setErrMsg(api_Response?.message);
                                  if (api_Response?.code) {
                                    return;
                                  }
                                  setIsEditing(!isEditing);
                                  if (!errMsg) {
                                    showBasicFlashMessage(
                                      'succesfully Edited RYDer info.',
                                      undefined,
                                      undefined,
                                      undefined,
                                      undefined,
                                      undefined
                                    );
                                  }
                                  if (!errMsg) {
                                    navigation.navigate('BottomTabNavigator', {
                                      screen: 'CustomerRyders',
                                      params: {
                                        screen: 'CustomerRydersScreen',
                                      },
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
                                { color: Constants['COLOR_CTA'], margin: null }
                              ),
                              dimensions.width
                            )}
                            title={'Save'}
                          />
                        </View>
                      </View>
                    </>
                  );
                }}
              </ERYDXanoApi.FetchGetRaiderDetailsGET>
            </View>
          </SimpleStyleKeyboardAwareScrollView>
        </View>
      </View>
    </ScreenContainer>
  );
};

export default withTheme(CustomerEditRYDerDetailsScreen);

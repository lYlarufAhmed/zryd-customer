import React from 'react';
import {
  Button,
  Checkbox,
  Icon,
  IconButton,
  Markdown,
  Picker,
  Pressable,
  RadioButtonGroup,
  RadioButtonRow,
  ScreenContainer,
  SimpleStyleFlatList,
  SimpleStyleKeyboardAwareScrollView,
  SimpleStyleScrollView,
  TextInput,
  withTheme,
} from '@draftbit/ui';
import { useIsFocused } from '@react-navigation/native';
import { BlurView } from 'expo-blur';
import {
  ActivityIndicator,
  Image,
  Modal,
  Platform,
  Text,
  View,
} from 'react-native';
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

const CustomerViewRYDerDetailsScreen = props => {
  const { theme, navigation } = props;
  const dimensions = useWindowDimensions();
  const Constants = GlobalVariables.useValues();
  const Variables = Constants;
  const setGlobalVariableValue = GlobalVariables.useSetValue();
  const [RiderId, setRiderId] = React.useState(0);
  const [address, setAddress] = React.useState('');
  const [cartActionMode, setCartActionMode] = React.useState('');
  const [cellPhone, setCellPhone] = React.useState('');
  const [checkboxValue, setCheckboxValue] = React.useState(false);
  const [dob, setDob] = React.useState({});
  const [editingItemId, setEditingItemId] = React.useState(0);
  const [errMsg, setErrMsg] = React.useState('');
  const [errorMsg, setErrorMsg] = React.useState('');
  const [first_name, setFirst_name] = React.useState('');
  const [gender, setGender] = React.useState('');
  const [genderOptions, setGenderOptions] = React.useState([]);
  const [insuranceCount, setInsuranceCount] = React.useState(0);
  const [isChecked, setIsChecked] = React.useState(false);
  const [isEditing, setIsEditing] = React.useState(false);
  const [isLoading, setIsLoading] = React.useState(false);
  const [last_name, setLast_name] = React.useState('');
  const [showDeleteConfirm, setShowDeleteConfirm] = React.useState(false);
  const [showPadModal, setShowPadModal] = React.useState(false);
  const [show_sig_pad, setShow_sig_pad] = React.useState(false);
  const [sigBase, setSigBase] = React.useState('');
  const [tempID, setTempID] = React.useState(0);
  const [tempSigBase64, setTempSigBase64] = React.useState('');
  const eRYDXanoUpdateCustomerProfilePUT =
    ERYDXanoApi.useUpdateCustomerProfilePUT();
  const eRYDXanoDeleteRiderDELETE = ERYDXanoApi.useDeleteRiderDELETE();

  return (
    <ScreenContainer
      scrollable={false}
      hasSafeArea={true}
      hasTopSafeArea={true}
    >
      <>{!Constants['SHOW_SIDE_MENU'] ? null : <SideMenuBlock />}</>
      {/* Container */}
      <View style={StyleSheet.applyWidth({ flex: 1 }, dimensions.width)}>
        <TopNavigationBlock
          isBackIconVisible={true}
          screenName={'RYDer Profile'}
        />
        <View style={StyleSheet.applyWidth({ flex: 1 }, dimensions.width)}>
          <SimpleStyleKeyboardAwareScrollView
            enableAutomaticScroll={false}
            enableOnAndroid={false}
            enableResetScrollToCoords={false}
            showsVerticalScrollIndicator={true}
            viewIsInsideTabBar={false}
            keyboardShouldPersistTaps={'always'}
            style={StyleSheet.applyWidth({ height: '100%' }, dimensions.width)}
          >
            {/* Main */}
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
                      setGlobalVariableValue({
                        key: 'ZRYD_AUTH_TOKEN',
                        value: null,
                      });
                      setGlobalVariableValue({
                        key: 'ZRYD_AUTH_USER_UUID',
                        value: null,
                      });
                      setGlobalVariableValue({
                        key: 'ZRYD_AUTH_ROLE',
                        value: null,
                      });
                      navigation.navigate('LoginScreen');
                    } catch (err) {
                      console.error(err);
                    }
                  },
                  on4xx: fetchData => {
                    try {
                      /* hidden 'Set Variable' action */
                      /* hidden 'Navigate' action */
                    } catch (err) {
                      console.error(err);
                    }
                  },
                  onData: fetchData => {
                    try {
                      const onData = setGlobalVariableValue({
                        key: 'ONBOARDING_USER',
                        value: fetchData,
                      });
                      setAddress(fetchData?.profile?.address);
                      setCellPhone(fetchData?.profile?.phone_number);
                      if (fetchData?.profile?.gender) {
                        setGender(fetchData?.profile?.gender);
                      }
                      if (fetchData?.profile?.dob) {
                        setDob(fetchData?.profile?.dob);
                      }
                      setFirst_name(fetchData?.profile?.first_name);
                      setLast_name(fetchData?.profile?.last_name);
                      setTempSigBase64(fetchData?.signature?.url);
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
                            webShowOutline={true}
                            {...GlobalStyles.TextInputStyles(theme)[
                              'form_Inputs'
                            ].props}
                            autoComplete={'name'}
                            defaultValue={fetchData?.first_name}
                            disabled={isEditing}
                            editable={false}
                            placeholder={''}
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
                            webShowOutline={true}
                            {...GlobalStyles.TextInputStyles(theme)[
                              'form_Inputs'
                            ].props}
                            autoComplete={'name'}
                            defaultValue={fetchData?.last_name}
                            disabled={isEditing}
                            editable={false}
                            placeholder={''}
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
                            webShowOutline={true}
                            {...GlobalStyles.TextInputStyles(theme)[
                              'form_Inputs'
                            ].props}
                            autoComplete={'email'}
                            defaultValue={formatPhoneNumberAYG(
                              fetchData?.phone_number
                            )}
                            disabled={isEditing}
                            editable={false}
                            keyboardType={'email-address'}
                            placeholder={''}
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
                            webShowOutline={true}
                            {...GlobalStyles.TextInputStyles(theme)[
                              'form_Inputs'
                            ].props}
                            autoComplete={'email'}
                            defaultValue={fetchData?.dl_number}
                            disabled={isEditing}
                            editable={false}
                            keyboardType={'email-address'}
                            placeholder={''}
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
                          />
                        </View>
                        {/* Email */}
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
                            {'Email'}
                          </Text>
                          <TextInput
                            autoCapitalize={'none'}
                            autoCorrect={true}
                            changeTextDelay={500}
                            webShowOutline={true}
                            {...GlobalStyles.TextInputStyles(theme)[
                              'form_Inputs'
                            ].props}
                            autoComplete={'email'}
                            defaultValue={fetchData?.email}
                            disabled={isEditing}
                            editable={false}
                            keyboardType={'email-address'}
                            placeholder={''}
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
                                webShowOutline={true}
                                {...GlobalStyles.TextInputStyles(theme)[
                                  'form_Inputs'
                                ].props}
                                autoComplete={'email'}
                                defaultValue={fetchData?.parent_first_name}
                                editable={false}
                                keyboardType={'email-address'}
                                placeholder={''}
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
                                webShowOutline={true}
                                {...GlobalStyles.TextInputStyles(theme)[
                                  'form_Inputs'
                                ].props}
                                autoComplete={'email'}
                                defaultValue={fetchData?.parent_last_name}
                                editable={false}
                                keyboardType={'email-address'}
                                placeholder={''}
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
                          {/* Review T&C */}
                          <Button
                            accessible={true}
                            iconPosition={'left'}
                            onPress={() => {
                              try {
                                setShowPadModal(true);
                              } catch (err) {
                                console.error(err);
                              }
                            }}
                            style={StyleSheet.applyWidth(
                              {
                                backgroundColor: 'rgba(0, 0, 0, 0)',
                                borderColor: palettes.App.Primary,
                                borderRadius: 8,
                                borderWidth: 1,
                                color: palettes.App.Primary,
                                fontFamily: 'System',
                                fontWeight: '700',
                              },
                              dimensions.width
                            )}
                            title={'Review Waivers'}
                          />
                        </View>
                      </View>
                      {/* Acton Buttons */}
                      <View
                        style={StyleSheet.applyWidth(
                          {
                            flexDirection: 'row',
                            justifyContent: 'space-between',
                            marginBottom: 20,
                            marginLeft: '3%',
                            marginRight: '3%',
                          },
                          dimensions.width
                        )}
                      >
                        {/* Delete button */}
                        <Button
                          accessible={true}
                          iconPosition={'left'}
                          onPress={() => {
                            try {
                              setShowDeleteConfirm(true);
                            } catch (err) {
                              console.error(err);
                            }
                          }}
                          {...GlobalStyles.ButtonStyles(theme)['Button'].props}
                          style={StyleSheet.applyWidth(
                            StyleSheet.compose(
                              GlobalStyles.ButtonStyles(theme)['Button'].style,
                              {
                                backgroundColor: theme.colors.background.danger,
                                borderRadius: 4,
                                width: '48%',
                              }
                            ),
                            dimensions.width
                          )}
                          title={'Delete'}
                        />
                        {/* Edit Button */}
                        <Button
                          accessible={true}
                          iconPosition={'left'}
                          onPress={() => {
                            try {
                              setIsEditing(true);
                              navigation.navigate('BottomTabNavigator', {
                                screen: 'CustomerRyders',
                                params: {
                                  screen: 'CustomerEditRYDerDetailsScreen',
                                  params: {
                                    id:
                                      props.route?.params?.id ??
                                      defaultProps.id,
                                  },
                                },
                              });
                            } catch (err) {
                              console.error(err);
                            }
                          }}
                          {...GlobalStyles.ButtonStyles(theme)['Button'].props}
                          style={StyleSheet.applyWidth(
                            StyleSheet.compose(
                              GlobalStyles.ButtonStyles(theme)['Button'].style,
                              {
                                backgroundColor: theme.colors.text.strong,
                                borderRadius: 4,
                                width: '48%',
                              }
                            ),
                            dimensions.width
                          )}
                          title={'Edit Now'}
                        />
                      </View>
                    </>
                  );
                }}
              </ERYDXanoApi.FetchGetRaiderDetailsGET>
            </View>
          </SimpleStyleKeyboardAwareScrollView>
        </View>
      </View>
      {/* Modals */}
      <View>
        {/* Delete Modal */}
        <Modal
          animationType={'none'}
          supportedOrientations={['portrait', 'landscape']}
          transparent={true}
          visible={showDeleteConfirm}
        >
          <BlurView
            {...GlobalStyles.BlurViewStyles(theme)['Blur View'].props}
            intensity={20}
            style={StyleSheet.applyWidth(
              StyleSheet.compose(
                GlobalStyles.BlurViewStyles(theme)['Blur View'].style,
                {
                  bottom: 0,
                  justifyContent: 'center',
                  left: 0,
                  position: 'absolute',
                  right: 0,
                  top: 0,
                }
              ),
              dimensions.width
            )}
            tint={'dark'}
          >
            {/* Confirm CheckBox */}
            <View
              style={StyleSheet.applyWidth(
                {
                  backgroundColor: theme.colors.background.brand,
                  borderColor: theme.colors.border.brand,
                  borderRadius: 10,
                  borderWidth: 1,
                  marginLeft: 30,
                  marginRight: 30,
                  paddingTop: 25,
                },
                dimensions.width
              )}
            >
              <View
                style={StyleSheet.applyWidth(
                  {
                    alignItems: 'center',
                    flexDirection: 'row',
                    gap: 6,
                    justifyContent: 'center',
                  },
                  dimensions.width
                )}
              >
                <View
                  style={StyleSheet.applyWidth(
                    { justifyContent: 'center', paddingBottom: 6 },
                    dimensions.width
                  )}
                >
                  {/* Text 2 */}
                  <Text
                    accessible={true}
                    selectable={false}
                    {...GlobalStyles.TextStyles(theme)['Tab_Menu'].props}
                    style={StyleSheet.applyWidth(
                      StyleSheet.compose(
                        GlobalStyles.TextStyles(theme)['Tab_Menu'].style,
                        {
                          color: theme.colors.text.strong,
                          fontFamily: 'Poppins_700Bold',
                          fontSize: 17,
                          marginTop: 8,
                          textAlign: 'center',
                        }
                      ),
                      dimensions.width
                    )}
                  >
                    {'Delete This User?'}
                  </Text>
                </View>
              </View>
              {/* Buttons */}
              <View
                style={StyleSheet.applyWidth(
                  {
                    alignItems: 'center',
                    borderColor: theme.colors.border.brand,
                    borderTopWidth: 2,
                    flexDirection: 'row',
                    justifyContent: 'space-between',
                    marginTop: 20,
                  },
                  dimensions.width
                )}
              >
                {/* Cancel */}
                <Button
                  accessible={true}
                  iconPosition={'left'}
                  onPress={() => {
                    try {
                      setShowDeleteConfirm(false);
                    } catch (err) {
                      console.error(err);
                    }
                  }}
                  {...GlobalStyles.ButtonStyles(theme)['CTA'].props}
                  style={StyleSheet.applyWidth(
                    StyleSheet.compose(
                      GlobalStyles.ButtonStyles(theme)['CTA'].style,
                      {
                        backgroundColor: 'rgba(0, 0, 0, 0)',
                        borderColor: theme.colors.border.brand,
                        borderRadius: 0,
                        borderRightWidth: 1,
                        color: theme.colors.text.strong,
                        height: 50,
                        margin: 0,
                        width: '50%',
                      }
                    ),
                    dimensions.width
                  )}
                  title={'No'}
                />
                {/* Delete Btn */}
                <Button
                  accessible={true}
                  iconPosition={'left'}
                  onPress={() => {
                    const handler = async () => {
                      try {
                        setIsLoading(true);
                        const res = (
                          await eRYDXanoDeleteRiderDELETE.mutateAsync({
                            rider_id:
                              props.route?.params?.id ?? defaultProps.id,
                          })
                        )?.json;
                        navigation.navigate('BottomTabNavigator', {
                          screen: 'CustomerRyders',
                          params: { screen: 'CustomerRydersScreen' },
                        });
                        setIsLoading(false);
                        /* hidden 'Navigate Back' action */
                        setShowDeleteConfirm(false);
                        showBasicFlashMessage(
                          'RYDer Deleted Succesfully',
                          undefined,
                          undefined,
                          undefined,
                          undefined,
                          undefined
                        );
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
                        backgroundColor: 'rgba(0, 0, 0, 0)',
                        borderColor: theme.colors.border.brand,
                        borderLeftWidth: 1,
                        borderRadius: 0,
                        color: theme.colors.background.danger,
                        height: 50,
                        margin: 0,
                        width: '50%',
                      }
                    ),
                    dimensions.width
                  )}
                  title={'Yes'}
                />
              </View>
            </View>
          </BlurView>
        </Modal>
        {/* Waiver Modal */}
        <Modal
          animationType={'none'}
          supportedOrientations={['portrait', 'landscape']}
          transparent={false}
          presentationStyle={'fullScreen'}
          visible={showPadModal}
        >
          {/* View 3 */}
          <View
            style={StyleSheet.applyWidth(
              {
                backgroundColor: palettes.Brand.Surface,
                flexDirection: 'row',
                marginTop: Platform.OS === 'ios' ? 40 : undefined,
                paddingBottom: 4,
                paddingLeft: 8,
                paddingTop: '2%',
              },
              dimensions.width
            )}
          >
            {/* Close */}
            <IconButton
              onPress={() => {
                try {
                  setShowPadModal(false);
                } catch (err) {
                  console.error(err);
                }
              }}
              color={theme.colors.text.strong}
              icon={'AntDesign/closecircleo'}
              size={32}
            />
          </View>
          {/* Main */}
          <View
            style={StyleSheet.applyWidth(
              {
                flex: 1,
                justifyContent: 'center',
                marginBottom: 30,
                paddingTop: '2%',
              },
              dimensions.width
            )}
          >
            <SimpleStyleScrollView
              bounces={true}
              horizontal={false}
              keyboardShouldPersistTaps={'never'}
              nestedScrollEnabled={false}
              showsHorizontalScrollIndicator={true}
              showsVerticalScrollIndicator={true}
              style={StyleSheet.applyWidth({ flex: 1 }, dimensions.width)}
            >
              <ERYDXanoApi.FetchExistingRYDerWaveerGET
                refetchInterval={3000}
                ryderId={props.route?.params?.id ?? defaultProps.id}
              >
                {({ loading, error, data, refetchExistingRYDerWaveer }) => {
                  const fetchData = data?.json;
                  if (loading) {
                    return <ActivityIndicator />;
                  }

                  if (error || data?.status < 200 || data?.status >= 300) {
                    return <ActivityIndicator />;
                  }

                  return (
                    <>
                      <Markdown
                        style={StyleSheet.applyWidth(
                          { paddingLeft: '3%', paddingRight: '3%' },
                          dimensions.width
                        )}
                      >
                        {fetchData}
                      </Markdown>
                      {/* Signature */}
                      <View
                        style={StyleSheet.applyWidth(
                          { gap: 5, padding: '3%' },
                          dimensions.width
                        )}
                      >
                        {/* Title */}
                        <View
                          style={StyleSheet.applyWidth(
                            {
                              flexDirection: 'row',
                              justifyContent: 'space-between',
                            },
                            dimensions.width
                          )}
                        >
                          <Text
                            accessible={true}
                            selectable={false}
                            {...GlobalStyles.TextStyles(theme)['Text'].props}
                            style={StyleSheet.applyWidth(
                              GlobalStyles.TextStyles(theme)['Text'].style,
                              dimensions.width
                            )}
                          >
                            {'Signature'}
                          </Text>
                        </View>
                        {/* Signature */}
                        <View
                          {...GlobalStyles.ViewStyles(theme)['sig wrapper']
                            .props}
                          style={StyleSheet.applyWidth(
                            GlobalStyles.ViewStyles(theme)['sig wrapper'].style,
                            dimensions.width
                          )}
                        >
                          <Image
                            resizeMode={'cover'}
                            {...GlobalStyles.ImageStyles(theme)['Image'].props}
                            source={imageSource(`${tempSigBase64}`)}
                            style={StyleSheet.applyWidth(
                              StyleSheet.compose(
                                GlobalStyles.ImageStyles(theme)['Image'].style,
                                { width: 200 }
                              ),
                              dimensions.width
                            )}
                          />
                        </View>
                      </View>
                    </>
                  );
                }}
              </ERYDXanoApi.FetchExistingRYDerWaveerGET>
            </SimpleStyleScrollView>
          </View>
        </Modal>
      </View>
    </ScreenContainer>
  );
};

export default withTheme(CustomerViewRYDerDetailsScreen);

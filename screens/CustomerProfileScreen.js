import React from 'react';
import {
  BottomSheet,
  Button,
  DatePicker,
  Icon,
  IconButton,
  Link,
  Markdown,
  Picker,
  Pressable,
  ScreenContainer,
  SimpleStyleFlatList,
  SimpleStyleKeyboardAwareScrollView,
  SimpleStyleScrollView,
  TextInput,
  withTheme,
} from '@draftbit/ui';
import { useIsFocused } from '@react-navigation/native';
import { ActivityIndicator, Image, Modal, Text, View } from 'react-native';
import { Fetch } from 'react-request';
import * as GlobalStyles from '../GlobalStyles.js';
import * as ERYDXanoApi from '../apis/ERYDXanoApi.js';
import SideMenuBlock from '../components/SideMenuBlock';
import TopNavigationBlock from '../components/TopNavigationBlock';
import * as GlobalVariables from '../config/GlobalVariableContext';
import * as CustomCode from '../custom-files/CustomCode';
import * as DBCoreModules from '../custom-files/DBCoreModules';
import * as ExternalPackages from '../custom-files/ExternalPackages';
import formatPhoneNumberAYG from '../global-functions/formatPhoneNumberAYG';
import getNationalNumber from '../global-functions/getNationalNumber';
import palettes from '../themes/palettes';
import Breakpoints from '../utils/Breakpoints';
import * as StyleSheet from '../utils/StyleSheet';
import imageSource from '../utils/imageSource';
import useWindowDimensions from '../utils/useWindowDimensions';
import waitUtil from '../utils/wait';

const CustomerProfileScreen = props => {
  const { theme, navigation } = props;
  const dimensions = useWindowDimensions();
  const Constants = GlobalVariables.useValues();
  const Variables = Constants;
  const setGlobalVariableValue = GlobalVariables.useSetValue();
  const [address, setAddress] = React.useState('');
  const [cardStatement, setCardStatement] = React.useState('');
  const [cellPhone, setCellPhone] = React.useState('');
  const [checkboxValue, setCheckboxValue] = React.useState(false);
  const [dob, setDob] = React.useState(null);
  const [errMsg, setErrMsg] = React.useState('');
  const [errorMsg, setErrorMsg] = React.useState('');
  const [first_name, setFirst_name] = React.useState('');
  const [gender, setGender] = React.useState('male');
  const [genderOptions, setGenderOptions] = React.useState([
    { label: 'Female', value: 'female' },
    { label: 'Male', value: 'male' },
  ]);
  const [isCheckingTheCards, setIsCheckingTheCards] = React.useState(false);
  const [isEditing, setIsEditing] = React.useState(false);
  const [isLoading, setIsLoading] = React.useState(false);
  const [last_name, setLast_name] = React.useState('');
  const [selectedCardID, setSelectedCardID] = React.useState('');
  const [selectedCardIndex, setSelectedCardIndex] = React.useState(0);
  const [showCardDrawer, setShowCardDrawer] = React.useState(false);
  const [showPadModal, setShowPadModal] = React.useState(false);
  const [show_sig_pad, setShow_sig_pad] = React.useState(false);
  const [sigBase, setSigBase] = React.useState('');
  const getBorderColor = () => {
    return isEditing ? 'rgba(165, 173, 183, 1)' : 'rgba(0, 0, 0, 0)';
  };

  const onCardEntryCancel = () => {
    console.log('card entry canceled!');
  };

  const onCardEntryComplete = () => {
    console.log('card entry done!');
  };

  const onCardNonceRequestSuccess = async cardDetails => {
    try {
      // take payment with the card details
      // await chargeCard(cardDetails);
      console.log('on nonce request', cardDetails);
      try {
        (
          await eRYDXanoCreateCardPOST.mutateAsync({
            month: cardDetails?.card.expirationMonth,
            source_id: cardDetails?.nonce,
            year: cardDetails?.card.expirationYear,
          })
        )?.json;
      } catch (err) {
        console.error(err);
      }
      // payment finished successfully
      // you must call this method to close card entry
      await ExternalPackages.SQIPCardEntry.completeCardEntry(
        onCardEntryComplete()
      );
    } catch (ex) {
      // payment failed to complete due to error
      // notify card entry to show processing error
      await ExternalPackages.SQIPCardEntry.showCardNonceProcessingError(
        ex.message
      );
      console.log('Processing failed!');
    }
  };

  const startCardEntry = async () => {
    const cardEntryConfig = {
      collectPostalCode: false,
    };
    console.log('start card entry');
    try {
      await ExternalPackages.SQIPCardEntry.startCardEntryFlow(
        cardEntryConfig,
        onCardNonceRequestSuccess,
        onCardEntryCancel
      );
    } catch (e) {
      console.log('error in on start function', e.message);
    }
  };

  const validateInput = () => {
    // regex supprting usa phone number e.g. 123-456-7890, (123) 456-7890, 123.456.7890, and +1 123-456-7890
    const phoneRegex = /^(?:\+\d{1,2}\s?)?\(?\d{3}\)?[-.\s]?\d{3}[-.\s]?\d{4}$/;

    if (!first_name) {
      setErrMsg('First name is required!');
      return false; // is invalid
    }

    if (!last_name) {
      setErrMsg('Last name is required!');
      return false; // is invalid
    }

    if (!cellPhone.length) {
      setErrMsg('Phone number is required!');
      return false; // is invalid
    }

    if (cellPhone.length != 14) {
      setErrMsg('Please provide a valid phone number');
      return false; // is invalid
    }

    return true; // is valid form
  };
  const eRYDXanoCreateCardPOST = DBCoreModules.ERYDXanoApi.useCreateCardPOST();
  const eRYDXanoEditCustomerProfilePUT =
    ERYDXanoApi.useEditCustomerProfilePUT();

  return (
    <ScreenContainer
      scrollable={false}
      hasSafeArea={true}
      hasTopSafeArea={false}
    >
      <>{!Constants['SHOW_SIDE_MENU'] ? null : <SideMenuBlock />}</>
      {/* Container */}
      <View style={StyleSheet.applyWidth({ flex: 1 }, dimensions.width)}>
        <TopNavigationBlock isBackIconVisible={false} screenName={'Profile'} />
        <View style={StyleSheet.applyWidth({ flex: 1 }, dimensions.width)}>
          <SimpleStyleKeyboardAwareScrollView
            enableOnAndroid={false}
            enableResetScrollToCoords={false}
            keyboardShouldPersistTaps={'never'}
            showsVerticalScrollIndicator={true}
            enableAutomaticScroll={true}
            viewIsInsideTabBar={true}
          >
            <View>
              {/* Button 2 */}
              <Button
                accessible={true}
                iconPosition={'left'}
                onPress={() => {
                  try {
                    /* hidden 'Run a Custom Function' action */
                    /* hidden 'Refetch Data' action */
                    setShowCardDrawer(true);
                  } catch (err) {
                    console.error(err);
                  }
                }}
                {...GlobalStyles.ButtonStyles(theme)['CTA'].props}
                style={StyleSheet.applyWidth(
                  GlobalStyles.ButtonStyles(theme)['CTA'].style,
                  dimensions.width
                )}
                title={'View Payment Method'}
              />
            </View>

            <ERYDXanoApi.FetchAuthMeGET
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
                    const onData = setGlobalVariableValue({
                      key: 'ONBOARDING_USER',
                      value: fetchData,
                    });
                    setAddress(fetchData?.profile?.address);
                    if (fetchData?.profile?.phone_number) {
                      setCellPhone(
                        formatPhoneNumberAYG(fetchData?.profile?.phone_number)
                      );
                    }
                    if (fetchData?.profile?.gender) {
                      setGender(fetchData?.profile?.gender);
                    }
                    if (fetchData?.profile?.dob) {
                      setDob(fetchData?.profile?.dob);
                    }
                    setFirst_name(fetchData?.profile?.first_name);
                    setLast_name(fetchData?.profile?.last_name);
                    setSigBase(fetchData?.profile?.signature?.url);
                  } catch (err) {
                    console.error(err);
                  }
                },
              }}
            >
              {({ loading, error, data, refetchAuthMe }) => {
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
                            try {
                              setFirst_name(newTextInputValue);
                            } catch (err) {
                              console.error(err);
                            }
                          }}
                          webShowOutline={true}
                          {...GlobalStyles.TextInputStyles(theme)['form_Inputs']
                            .props}
                          editable={isEditing}
                          placeholder={'Enter address...'}
                          placeholderTextColor={theme.colors.text.light}
                          returnKeyType={'next'}
                          style={StyleSheet.applyWidth(
                            StyleSheet.compose(
                              GlobalStyles.TextInputStyles(theme)['form_Inputs']
                                .style,
                              { borderColor: getBorderColor() }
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
                              setLast_name(newTextInputValue);
                            } catch (err) {
                              console.error(err);
                            }
                          }}
                          webShowOutline={true}
                          {...GlobalStyles.TextInputStyles(theme)['form_Inputs']
                            .props}
                          editable={isEditing}
                          placeholder={'Last name...'}
                          placeholderTextColor={theme.colors.text.light}
                          returnKeyType={'next'}
                          style={StyleSheet.applyWidth(
                            StyleSheet.compose(
                              GlobalStyles.TextInputStyles(theme)['form_Inputs']
                                .style,
                              { borderColor: getBorderColor() }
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
                            GlobalStyles.TextStyles(theme)['form_Labels'].style,
                            dimensions.width
                          )}
                        >
                          {'Phone Number'}
                        </Text>
                        <TextInput
                          autoCapitalize={'none'}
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
                          {...GlobalStyles.TextInputStyles(theme)['form_Inputs']
                            .props}
                          autoComplete={'email'}
                          autoCorrect={false}
                          editable={isEditing}
                          keyboardType={'number-pad'}
                          maxLength={17}
                          placeholder={'(555) 555-1234'}
                          placeholderTextColor={theme.colors.text.light}
                          style={StyleSheet.applyWidth(
                            StyleSheet.compose(
                              GlobalStyles.TextInputStyles(theme)['form_Inputs']
                                .style,
                              { borderColor: getBorderColor() }
                            ),
                            dimensions.width
                          )}
                          textContentType={'telephoneNumber'}
                          value={formatPhoneNumberAYG(cellPhone)}
                        />
                      </View>
                      {/* DOB */}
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
                            GlobalStyles.TextStyles(theme)['form_Labels'].style,
                            dimensions.width
                          )}
                        >
                          {'DOB'}
                        </Text>

                        <View>
                          <DatePicker
                            autoDismissKeyboard={true}
                            hideLabel={false}
                            inline={false}
                            leftIconMode={'inset'}
                            mode={'date'}
                            onDateChange={newDatePickerValue => {
                              try {
                                setDob(newDatePickerValue);
                              } catch (err) {
                                console.error(err);
                              }
                            }}
                            type={'solid'}
                            date={dob}
                            disabled={true}
                            label={''}
                            style={StyleSheet.applyWidth(
                              {
                                borderColor: theme.colors.text.light,
                                paddingTop: 6,
                              },
                              dimensions.width
                            )}
                          />
                        </View>
                      </View>
                      {/* Gender */}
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
                            GlobalStyles.TextStyles(theme)['form_Labels'].style,
                            dimensions.width
                          )}
                        >
                          {'Gender'}
                        </Text>

                        <View>
                          <Picker
                            autoDismissKeyboard={true}
                            dropDownBackgroundColor={
                              theme.colors.background.brand
                            }
                            dropDownBorderColor={theme.colors.border.brand}
                            dropDownBorderRadius={8}
                            dropDownBorderWidth={1}
                            dropDownTextColor={theme.colors.text.strong}
                            iconSize={24}
                            leftIconMode={'inset'}
                            mode={'native'}
                            onValueChange={newPickerValue => {
                              try {
                                setGender(newPickerValue);
                              } catch (err) {
                                console.error(err);
                              }
                            }}
                            placeholder={'Select an option'}
                            selectedIconColor={theme.colors.text.strong}
                            selectedIconName={'Feather/check'}
                            selectedIconSize={20}
                            type={'solid'}
                            disabled={!isEditing}
                            options={genderOptions}
                            style={StyleSheet.applyWidth(
                              { paddingBottom: 6, paddingTop: 6 },
                              dimensions.width
                            )}
                            value={gender}
                          />
                        </View>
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
                          {errMsg}
                        </Text>
                      </View>
                      {/* View 2 */}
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
                              setShow_sig_pad(true);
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
                  </>
                );
              }}
            </ERYDXanoApi.FetchAuthMeGET>
          </SimpleStyleKeyboardAwareScrollView>
        </View>
        {/* View 2 */}
        <View
          style={StyleSheet.applyWidth(
            {
              backgroundColor: theme.colors.background.brand,
              gap: 2,
              paddingTop: 8,
            },
            dimensions.width
          )}
        >
          {/* cancel */}
          <>
            {!isEditing ? null : (
              <Link
                accessible={true}
                onPress={() => {
                  try {
                    setIsEditing(false);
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
                      padding: 2,
                      textAlign: 'center',
                    }
                  ),
                  dimensions.width
                )}
                title={'Cancel'}
              />
            )}
          </>
          {/* Continue */}
          <>
            {!isEditing ? null : (
              <Button
                accessible={true}
                iconPosition={'left'}
                onPress={() => {
                  const handler = async () => {
                    try {
                      if (!validateInput()) {
                        return;
                      }
                      setIsLoading(true);
                      const api_Response = (
                        await eRYDXanoEditCustomerProfilePUT.mutateAsync({
                          address: address,
                          dob: dob,
                          first_name: first_name,
                          gender: gender,
                          last_name: last_name,
                          phone_number: getNationalNumber(cellPhone),
                        })
                      )?.json;
                      setIsLoading(false);
                      /* hidden 'Log to Console' action */
                      setErrMsg(api_Response?.message);
                      if (api_Response?.code) {
                        return;
                      }
                      setIsEditing(!isEditing);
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
                title={'Save'}
              />
            )}
          </>
          {/* Edit Profile */}
          <>
            {isEditing ? null : (
              <Button
                accessible={true}
                iconPosition={'left'}
                onPress={() => {
                  try {
                    setIsEditing(true);
                  } catch (err) {
                    console.error(err);
                  }
                }}
                {...GlobalStyles.ButtonStyles(theme)['Button'].props}
                style={StyleSheet.applyWidth(
                  StyleSheet.compose(
                    GlobalStyles.ButtonStyles(theme)['Button'].style,
                    { borderRadius: 4, margin: 20, textTransform: 'capitalize' }
                  ),
                  dimensions.width
                )}
                title={'edit profile'}
              />
            )}
          </>
        </View>
        <>
          {!showCardDrawer ? null : (
            <BottomSheet
              borderColor={theme.colors.border.brand}
              borderWidth={1}
              bottomSnapPosition={'80%'}
              bounces={true}
              enableOverScroll={false}
              friction={0.95}
              handleColor={theme.colors.border.brand}
              keyboardShouldPersistTaps={'never'}
              middleSnapPosition={'50%'}
              nestedScrollEnabled={false}
              showHandle={true}
              showsVerticalScrollIndicator={true}
              topBorderRadius={20}
              topSnapPosition={'10%'}
              {...GlobalStyles.BottomSheetStyles(theme)['Bottom Sheet'].props}
              initialSnapPosition={'top'}
              style={StyleSheet.applyWidth(
                GlobalStyles.BottomSheetStyles(theme)['Bottom Sheet'].style,
                dimensions.width
              )}
            >
              {/* Container */}
              <View
                style={StyleSheet.applyWidth({ gap: 16 }, dimensions.width)}
              >
                <View
                  style={StyleSheet.applyWidth(
                    {
                      alignItems: 'center',
                      flexDirection: 'row',
                      justifyContent: 'space-between',
                    },
                    dimensions.width
                  )}
                >
                  <IconButton
                    onPress={() => {
                      try {
                        setShowCardDrawer(false);
                      } catch (err) {
                        console.error(err);
                      }
                    }}
                    size={32}
                    color={theme.colors.text.strong}
                    icon={'Entypo/cross'}
                  />
                  <Text
                    accessible={true}
                    selectable={false}
                    {...GlobalStyles.TextStyles(theme)['Text'].props}
                    style={StyleSheet.applyWidth(
                      StyleSheet.compose(
                        GlobalStyles.TextStyles(theme)['Text'].style,
                        { fontFamily: 'Poppins_500Medium' }
                      ),
                      dimensions.width
                    )}
                  >
                    {'Your Cards'}
                  </Text>
                  <View
                    style={StyleSheet.applyWidth(
                      { width: 32 },
                      dimensions.width
                    )}
                  />
                </View>
                {/* Button 2 */}
                <Button
                  accessible={true}
                  iconPosition={'left'}
                  onPress={() => {
                    try {
                      /* hidden 'Refetch Data' action */
                      navigation.navigate('AddPaymentMethodScreen');
                      /* hidden 'Set Variable' action */
                    } catch (err) {
                      console.error(err);
                    }
                  }}
                  {...GlobalStyles.ButtonStyles(theme)['CTA'].props}
                  icon={'FontAwesome/credit-card-alt'}
                  iconSize={18}
                  style={StyleSheet.applyWidth(
                    GlobalStyles.ButtonStyles(theme)['CTA'].style,
                    dimensions.width
                  )}
                  title={'Add a new Card'}
                />
                <ERYDXanoApi.FetchGetUserCardsGET
                  handlers={{
                    onData: fetchData => {
                      try {
                        console.log(fetchData);
                      } catch (err) {
                        console.error(err);
                      }
                    },
                  }}
                >
                  {({ loading, error, data, refetchGetUserCards }) => {
                    const fetchData = data?.json;
                    if (loading) {
                      return <ActivityIndicator />;
                    }

                    if (error || data?.status < 200 || data?.status >= 300) {
                      return <ActivityIndicator />;
                    }

                    return (
                      <>
                        {/* Cards List */}
                        <SimpleStyleFlatList
                          data={fetchData}
                          horizontal={false}
                          inverted={false}
                          keyExtractor={(cardsListData, index) =>
                            cardsListData?.id ??
                            cardsListData?.uuid ??
                            index?.toString() ??
                            JSON.stringify(cardsListData)
                          }
                          keyboardShouldPersistTaps={'never'}
                          listKey={'MwOgPzb9'}
                          nestedScrollEnabled={false}
                          numColumns={1}
                          onEndReachedThreshold={0.5}
                          renderItem={({ item, index }) => {
                            const cardsListData = item;
                            return (
                              <Pressable
                                onPress={() => {
                                  const handler = async () => {
                                    try {
                                      setIsCheckingTheCards(true);
                                      const response = (
                                        await ERYDXanoApi.randomTrueOrFalseGET(
                                          Constants
                                        )
                                      )?.json;
                                      await waitUtil({ milliseconds: 2000 });
                                      if (response) {
                                        setSelectedCardID(cardsListData?.id);
                                        setShowCardDrawer(false);
                                      } else {
                                        setCardStatement('Not Enough Fund.');
                                        await waitUtil({ milliseconds: 2000 });
                                        setShowCardDrawer(true);
                                      }

                                      setIsCheckingTheCards(false);
                                      setCardStatement(null);
                                    } catch (err) {
                                      console.error(err);
                                    }
                                  };
                                  handler();
                                }}
                              >
                                {/* cards container */}
                                <View
                                  style={StyleSheet.applyWidth(
                                    {
                                      borderStyle: 'solid',
                                      borderWidth: 1,
                                      flexDirection: 'row',
                                      gap: 16,
                                      padding: 16,
                                    },
                                    dimensions.width
                                  )}
                                >
                                  {/* Header */}
                                  <View
                                    style={StyleSheet.applyWidth(
                                      {
                                        alignItems: 'center',
                                        backgroundColor:
                                          theme.colors.text.strong,
                                        justifyContent: 'center',
                                        paddingLeft: 8,
                                        paddingRight: 8,
                                        width: 120,
                                      },
                                      dimensions.width
                                    )}
                                  >
                                    <Text
                                      accessible={true}
                                      selectable={false}
                                      {...GlobalStyles.TextStyles(theme)['Text']
                                        .props}
                                      ellipsizeMode={'tail'}
                                      style={StyleSheet.applyWidth(
                                        StyleSheet.compose(
                                          GlobalStyles.TextStyles(theme)['Text']
                                            .style,
                                          {
                                            color:
                                              theme.colors.background.brand,
                                            fontSize:
                                              dimensions.width < 400
                                                ? 12
                                                : undefined,
                                            textAlign: 'center',
                                            textTransform: 'uppercase',
                                          }
                                        ),
                                        dimensions.width
                                      )}
                                    >
                                      {cardsListData?.card_type}
                                    </Text>
                                  </View>

                                  <View
                                    style={StyleSheet.applyWidth(
                                      {
                                        alignItems: 'center',
                                        flex: 1,
                                        flexDirection: 'row',
                                        justifyContent: 'space-between',
                                      },
                                      dimensions.width
                                    )}
                                  >
                                    <Text
                                      accessible={true}
                                      selectable={false}
                                      {...GlobalStyles.TextStyles(theme)['Text']
                                        .props}
                                      style={StyleSheet.applyWidth(
                                        GlobalStyles.TextStyles(theme)['Text']
                                          .style,
                                        dimensions.width
                                      )}
                                    >
                                      {'Number: ******-'}
                                      {cardsListData?.last4}
                                      {'\nEXP: '}
                                      {cardsListData?.expiry_month}
                                      {'/'}
                                      {cardsListData?.expiry_year}
                                    </Text>
                                  </View>
                                </View>
                              </Pressable>
                            );
                          }}
                          showsHorizontalScrollIndicator={true}
                          showsVerticalScrollIndicator={true}
                          style={StyleSheet.applyWidth(
                            { gap: 8 },
                            dimensions.width
                          )}
                        />
                      </>
                    );
                  }}
                </ERYDXanoApi.FetchGetUserCardsGET>
              </View>
            </BottomSheet>
          )}
        </>
      </View>
      {/* Modal Waiver */}
      <Modal
        supportedOrientations={['portrait', 'landscape']}
        transparent={false}
        animationType={'fade'}
        presentationStyle={'pageSheet'}
        visible={show_sig_pad}
      >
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
          {/* View 3 */}
          <View
            style={StyleSheet.applyWidth(
              { alignItems: 'flex-start', paddingLeft: '2%', paddingTop: '3%' },
              dimensions.width
            )}
          >
            <IconButton
              onPress={() => {
                try {
                  setShow_sig_pad(false);
                } catch (err) {
                  console.error(err);
                }
              }}
              color={palettes.App.Primary}
              icon={'AntDesign/closecircleo'}
              size={32}
            />
          </View>

          <SimpleStyleScrollView
            bounces={true}
            horizontal={false}
            keyboardShouldPersistTaps={'never'}
            nestedScrollEnabled={false}
            showsHorizontalScrollIndicator={true}
            showsVerticalScrollIndicator={true}
            style={StyleSheet.applyWidth({ flex: 1 }, dimensions.width)}
          >
            <ERYDXanoApi.FetchGetSignupWaiverGET>
              {({ loading, error, data, refetchGetSignupWaiver }) => {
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
                      {fetchData?.split('**Sign Date:') &&
                        (fetchData?.split('**Sign Date:'))[0]}
                    </Markdown>

                    <View
                      {...GlobalStyles.ViewStyles(theme)['sig wrapper'].props}
                      style={StyleSheet.applyWidth(
                        StyleSheet.compose(
                          GlobalStyles.ViewStyles(theme)['sig wrapper'].style,
                          { margin: '3%', marginBottom: 0, marginTop: 0 }
                        ),
                        dimensions.width
                      )}
                    >
                      <Image
                        resizeMode={'cover'}
                        {...GlobalStyles.ImageStyles(theme)['Image'].props}
                        source={imageSource(`${sigBase}`)}
                        style={StyleSheet.applyWidth(
                          GlobalStyles.ImageStyles(theme)['Image'].style,
                          dimensions.width
                        )}
                      />
                    </View>
                  </>
                );
              }}
            </ERYDXanoApi.FetchGetSignupWaiverGET>
          </SimpleStyleScrollView>
        </View>
      </Modal>
    </ScreenContainer>
  );
};

export default withTheme(CustomerProfileScreen);

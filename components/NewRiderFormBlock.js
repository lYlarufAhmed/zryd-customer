import React from 'react';
import {
  Button,
  Checkbox,
  IconButton,
  Link,
  Markdown,
  Picker,
  SimpleStyleKeyboardAwareScrollView,
  SimpleStyleScrollView,
  Surface,
  TextInput,
  withTheme,
} from '@draftbit/ui';
import { useIsFocused, useNavigation } from '@react-navigation/native';
import { ActivityIndicator, Image, Text, View } from 'react-native';
import { Fetch } from 'react-request';
import * as GlobalStyles from '../GlobalStyles.js';
import * as ERYDXanoApi from '../apis/ERYDXanoApi.js';
import * as GlobalVariables from '../config/GlobalVariableContext';
import * as CustomCode from '../custom-files/CustomCode';
import * as SignatureCanvas from '../custom-files/SignatureCanvas';
import formatTS from '../global-functions/formatTS';
import showBasicFlashMessage from '../global-functions/showBasicFlashMessage';
import palettes from '../themes/palettes';
import * as Utils from '../utils';
import Breakpoints from '../utils/Breakpoints';
import * as StyleSheet from '../utils/StyleSheet';
import imageSource from '../utils/imageSource';
import useWindowDimensions from '../utils/useWindowDimensions';

const defaultProps = { parentName: null, toggleForm: () => {}, type: 'guest' };

const NewRiderFormBlock = props => {
  const { theme } = props;
  const dimensions = useWindowDimensions();
  const navigation = useNavigation();
  const Constants = GlobalVariables.useValues();
  const Variables = Constants;
  const setGlobalVariableValue = GlobalVariables.useSetValue();
  const [checkboxValue, setCheckboxValue] = React.useState(false);
  const [emailInput, setEmailInput] = React.useState('');
  const [errorMsg, setErrorMsg] = React.useState('');
  const [fnameInput, setFnameInput] = React.useState('');
  const [formErr, setFormErr] = React.useState('');
  const [isSaving, setIsSaving] = React.useState(false);
  const [is_minor, setIs_minor] = React.useState(false);
  const [is_my_minor, setIs_my_minor] = React.useState(false);
  const [licenseInput, setLicenseInput] = React.useState('');
  const [lnameInput, setLnameInput] = React.useState('');
  const [minorFName, setMinorFName] = React.useState('');
  const [minorLName, setMinorLName] = React.useState('');
  const [minorSigBase, setMinorSigBase] = React.useState('');
  const [onBehalf, setOnBehalf] = React.useState(false);
  const [phoneInput, setPhoneInput] = React.useState('');
  const [riderSigBase, setRiderSigBase] = React.useState('');
  const [selectedRiderIds, setSelectedRiderIds] = React.useState([]);
  const [showSignaturePad, setShowSignaturePad] = React.useState(false);
  const [signingOnbehalf, setSigningOnbehalf] = React.useState(false);
  const [title, setTitle] = React.useState('');
  const createVehicleArr = obj => {
    let arr = [];

    Object.entries(obj).map(([model_id, cartObj]) => {
      const tempModels = new Array(cartObj.count).fill({
        model_id,
        image: cartObj.image,
        rent: cartObj.rent,
      });

      arr = [
        ...arr,
        ...tempModels.map((item, index) => ({
          ...item,
          id: `m${model_id}-i${index}`,
        })),
      ];
    });

    // console.log('models array', arr)
    const res = arr.map((item, index) => ({ ...item, index }));

    console.log('vehicles', res);
    return res;
  };

  const filterOptions = options => {
    const res = options.filter(
      item =>
        !selectedRiderIds.includes(
          String(item.value)
          // item.value
        )
    );
    console.log('filtered options', res, options, selectedRiderIds);

    return res;
  };

  const getRiderName = riderId => {
    console.log(
      riderOptions,
      riderOptions.find(item => item.value === riderId)?.label
    );

    return (
      riderOptions?.length &&
      riderOptions.find(item => item.value === riderId)?.label
    );
  };

  const getSelectedRiderId = (ids, item) => {
    return ids?.length ? ids[item.index] : '';
  };

  const handleSaveSig = sig => {
    try {
      // console.log('handling save sig', sig, signingRole)
      setShowSignaturePad(false);
      if (!sig) {
        return;
      }
      if (signingOnbehalf) {
        setMinorSigBase(
          (() => {
            const e = sig;
            // console.log('rider signature', e);
            return e;
          })()
        );
      } else
        setRiderSigBase(
          (() => {
            const e = sig;
            // console.log('rider signature', e);
            return e;
          })()
        );
    } catch (err) {
      console.error(err);
    }
  };

  const handleSelectedRider = (prev, riderId) => {
    return prev.includes(riderId)
      ? prev.filter(id => id !== riderId)
      : [...prev, riderId];
  };

  const isAlreadySelected = riderId => {
    return selectedRiderIds.includes(riderId);
  };

  const isValidForm = () => {
    // return true

    const emailExp =
      /^([\w-\.]+)@(([[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.)|(([\w-]+\.)+))([a-zA-Z]{2,4}|[0-9]{1,3})$/;

    //validation for usa number only
    const phoneExp = /^(?:\+\d{1,2}\s?)?\(?\d{3}\)?[-.\s]?\d{3}[-.\s]?\d{4}$/;
    const licenseExp = /^[A-Za-z0-9]{6,12}$/;

    // if (!phoneInput || !fnameInput || !lnameInput || (onBehalf & (!gaurdianLName || !gardianFName))) {
    //     setFormErr("All the required field should be filled out!")
    //     return false
    // } else {
    //     setFormErr("")

    // }
    let requiredFieldsFilled = false;

    if (
      props?.type.includes('minor') &&
      minorLName &&
      minorFName &&
      onBehalf &&
      minorSigBase
    ) {
      if (!props?.type.includes('guest')) requiredFieldsFilled = true;
      else if (phoneInput && fnameInput && lnameInput && riderSigBase)
        requiredFieldsFilled = true;
    }
    if (
      props?.type.includes('guest') &&
      phoneInput &&
      fnameInput &&
      lnameInput &&
      riderSigBase
    ) {
      if (!props?.type.includes('minor')) requiredFieldsFilled = true;
      else if (minorLName && minorFName && onBehalf && minorSigBase)
        requiredFieldsFilled = true;
    }

    if (!requiredFieldsFilled) {
      setFormErr('All the required field should be filled out!');
      return false;
    }

    if (phoneInput && !phoneExp.test(phoneInput)) {
      setFormErr('Please enter a valid phone number');
      return false;
    } else {
      setFormErr('');
    }

    if (emailInput && !emailExp.test(emailInput)) {
      setFormErr('Please enter a valid email');
      return false;
    } else {
      setFormErr('');
    }

    if (licenseInput && !licenseExp.test(licenseInput)) {
      setFormErr('Please enter a valid license number');
      return false;
    } else {
      setFormErr('');
    }

    return true;
  };

  const prepareRiderOptions = (Variables, riders) => {
    // console.log('preparing options selected rider ids', selectedRiderIds)
    setRiderOptions(
      riders
        // .filter(item => !selectedRiderIds.includes(item.id))
        .map(item => {
          // console.log('each item id', item.id)
          return {
            label: item.Name, // Variables?.ONBOARDING_USER?.profile?.id == item.id ? 'Me' : item.Name,
            value: item.id,
          };
        })
    );
  };

  const processBeforeApiCall = arr => {
    console.log('before processing', arr);
    return arr.map(item => ({
      model_id: item.model_id,
      Cost: Math.round(
        item.rent * (props.route?.params?.duration ?? 0.5) * 100
      ), // convert in cent
      rider_id: item.rider?.id,
    }));
  };

  const setRider = (modelId, riderId, riderName) => {
    console.log('setting rider', modelId, riderId);

    setVehicles(prevVehicles =>
      prevVehicles.map(item =>
        item.id === modelId
          ? { ...item, rider_id: riderId, rider_name: riderName }
          : item
      )
    );
  };

  const updateVehicleObj = (field, value, index) => {
    setVehicles(prev =>
      prev.map(item => (item.id === index ? { ...item, [field]: value } : item))
    );
  };
  const eRYDXanoAddRyderPOST = ERYDXanoApi.useAddRyderPOST();
  React.useEffect(() => {
    try {
      /* 'Set Variable' action requires configuration: choose a variable */
      if ((props.type ?? defaultProps.type).includes('guest')) {
        setTitle('Guest Details');
      } else {
        setTitle('Minor Details');
      }
    } catch (err) {
      console.error(err);
    }
  }, []);

  return (
    <View
      onLayout={event => {
        try {
          console.log(Constants['ONBOARDING_USER']);
          setIs_minor(
            (props.type ?? defaultProps.type).includes('minor') ? true : false
          );
          setIs_my_minor(
            (props.type ?? defaultProps.type).includes('minor')
              ? (props.type ?? defaultProps.type).includes('guest')
                ? false
                : true
              : false
          );
        } catch (err) {
          console.error(err);
        }
      }}
      style={StyleSheet.applyWidth(
        {
          backgroundColor: theme.colors.background.brand,
          bottom: 0,
          flex: 1,
          left: 0,
          position: 'absolute',
          right: 0,
          top: 0,
          zIndex: 111,
        },
        dimensions.width
      )}
    >
      {/* Header */}
      <View
        style={StyleSheet.applyWidth(
          {
            alignItems: 'center',
            backgroundColor: Constants['APP_THEME'],
            flexDirection: 'row',
            justifyContent: 'space-between',
            padding: '3%',
          },
          dimensions.width
        )}
      >
        <IconButton
          onPress={() => {
            try {
              props.toggleForm?.();
            } catch (err) {
              console.error(err);
            }
          }}
          size={32}
          color={theme.colors.background.brand}
          icon={'Entypo/cross'}
        />
        {/* Heading */}
        <Text
          accessible={true}
          selectable={false}
          {...GlobalStyles.TextStyles(theme)['Text'].props}
          style={StyleSheet.applyWidth(
            StyleSheet.compose(GlobalStyles.TextStyles(theme)['Text'].style, {
              color: palettes.Brand.Surface,
              fontSize: 24,
              marginBottom: 5,
            }),
            dimensions.width
          )}
        >
          {title}
        </Text>
        <View
          style={StyleSheet.applyWidth(
            { height: 32, width: 32 },
            dimensions.width
          )}
        />
      </View>

      <SimpleStyleKeyboardAwareScrollView
        enableResetScrollToCoords={false}
        showsVerticalScrollIndicator={true}
        viewIsInsideTabBar={false}
        enableAutomaticScroll={true}
        enableOnAndroid={true}
        keyboardShouldPersistTaps={'always'}
        style={StyleSheet.applyWidth({ flex: 1 }, dimensions.width)}
      >
        {/* Top View */}
        <View
          style={StyleSheet.applyWidth(
            { alignItems: 'stretch', flex: 1, margin: 20, marginTop: 0 },
            dimensions.width
          )}
        >
          {/* Guest Section */}
          <>
            {!(props.type ?? defaultProps.type).includes('guest') ? null : (
              <View>
                {/* Rider First Name */}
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
                    {'First Name*'}
                  </Text>
                  <TextInput
                    autoCapitalize={'none'}
                    autoCorrect={true}
                    changeTextDelay={500}
                    onChangeText={newTextInputValue => {
                      try {
                        setFnameInput(newTextInputValue);
                      } catch (err) {
                        console.error(err);
                      }
                    }}
                    webShowOutline={true}
                    {...GlobalStyles.TextInputStyles(theme)['form_Inputs']
                      .props}
                    autoComplete={'name'}
                    placeholder={'First name...'}
                    placeholderTextColor={theme.colors.text.light}
                    style={StyleSheet.applyWidth(
                      GlobalStyles.TextInputStyles(theme)['form_Inputs'].style,
                      dimensions.width
                    )}
                    value={fnameInput}
                  />
                </View>
                {/* Rider Last Name */}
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
                    {'Last Name*'}
                  </Text>
                  <TextInput
                    autoCapitalize={'none'}
                    autoCorrect={true}
                    changeTextDelay={500}
                    onChangeText={newTextInputValue => {
                      try {
                        setLnameInput(newTextInputValue);
                      } catch (err) {
                        console.error(err);
                      }
                    }}
                    webShowOutline={true}
                    {...GlobalStyles.TextInputStyles(theme)['form_Inputs']
                      .props}
                    autoComplete={'name'}
                    placeholder={'Last name...'}
                    placeholderTextColor={theme.colors.text.light}
                    style={StyleSheet.applyWidth(
                      GlobalStyles.TextInputStyles(theme)['form_Inputs'].style,
                      dimensions.width
                    )}
                    value={lnameInput}
                  />
                </View>
                {/* Mobile Number */}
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
                    {'Mobile Number*'}
                  </Text>
                  <TextInput
                    autoCapitalize={'none'}
                    autoCorrect={true}
                    changeTextDelay={500}
                    onChangeText={newTextInputValue => {
                      try {
                        setPhoneInput(newTextInputValue);
                      } catch (err) {
                        console.error(err);
                      }
                    }}
                    webShowOutline={true}
                    {...GlobalStyles.TextInputStyles(theme)['form_Inputs']
                      .props}
                    placeholder={'Enter mobile number...'}
                    placeholderTextColor={theme.colors.text.light}
                    secureTextEntry={false}
                    style={StyleSheet.applyWidth(
                      GlobalStyles.TextInputStyles(theme)['form_Inputs'].style,
                      dimensions.width
                    )}
                    value={phoneInput}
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
                        setEmailInput(newTextInputValue);
                      } catch (err) {
                        console.error(err);
                      }
                    }}
                    webShowOutline={true}
                    {...GlobalStyles.TextInputStyles(theme)['form_Inputs']
                      .props}
                    autoComplete={'email'}
                    placeholder={'Enter email...'}
                    placeholderTextColor={theme.colors.text.light}
                    style={StyleSheet.applyWidth(
                      GlobalStyles.TextInputStyles(theme)['form_Inputs'].style,
                      dimensions.width
                    )}
                    value={emailInput}
                  />
                </View>
                {/* Driving License */}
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
                    {'License Number'}
                  </Text>
                  <TextInput
                    autoCapitalize={'none'}
                    autoCorrect={true}
                    changeTextDelay={500}
                    onChangeText={newTextInputValue => {
                      try {
                        setLicenseInput(newTextInputValue);
                      } catch (err) {
                        console.error(err);
                      }
                    }}
                    webShowOutline={true}
                    {...GlobalStyles.TextInputStyles(theme)['form_Inputs']
                      .props}
                    autoComplete={'email'}
                    placeholder={'Enter License number..'}
                    placeholderTextColor={theme.colors.text.light}
                    style={StyleSheet.applyWidth(
                      GlobalStyles.TextInputStyles(theme)['form_Inputs'].style,
                      dimensions.width
                    )}
                    value={licenseInput}
                  />
                </View>
                {/* Signature UX */}
                <View
                  onLayout={event => {
                    try {
                      props.togglePad?.();
                    } catch (err) {
                      console.error(err);
                    }
                  }}
                  style={StyleSheet.applyWidth(
                    { alignItems: 'flex-end', padding: 4, paddingTop: 12 },
                    dimensions.width
                  )}
                >
                  <>
                    {!riderSigBase ? null : (
                      <Image
                        resizeMode={'cover'}
                        {...GlobalStyles.ImageStyles(theme)['Image'].props}
                        source={imageSource(`${riderSigBase}`)}
                        style={StyleSheet.applyWidth(
                          StyleSheet.compose(
                            GlobalStyles.ImageStyles(theme)['Image'].style,
                            { height: 50, marginTop: 12, width: 50 }
                          ),
                          dimensions.width
                        )}
                      />
                    )}
                  </>
                  <Link
                    accessible={true}
                    onPress={() => {
                      try {
                        if (fnameInput?.length > 0) {
                          setShowSignaturePad(true);
                          setSigningOnbehalf(false);
                        } else {
                          showBasicFlashMessage(
                            'Please complete the from first.',
                            'error',
                            undefined,
                            undefined,
                            undefined,
                            undefined
                          );
                        }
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
                          color: palettes.App.Primary,
                          textDecorationLine: 'underline',
                        }
                      ),
                      dimensions.width
                    )}
                    title={'Sign Waiver*'}
                  />
                </View>
              </View>
            )}
          </>
          {/* Minor Section */}
          <>
            {!(props.type ?? defaultProps.type).includes('minor') ? null : (
              <View>
                {/* Heading 2 */}
                <>
                  {!(
                    (props.type ?? defaultProps.type) === 'guest&minor'
                  ) ? null : (
                    <Text
                      accessible={true}
                      selectable={false}
                      {...GlobalStyles.TextStyles(theme)[
                        'Onboarding_Screen_Headers'
                      ].props}
                      style={StyleSheet.applyWidth(
                        StyleSheet.compose(
                          GlobalStyles.TextStyles(theme)[
                            'Onboarding_Screen_Headers'
                          ].style,
                          {
                            color: Constants['COLOR_LABELS'],
                            fontFamily: 'Poppins_500Medium',
                            fontSize: 18,
                            marginBottom: 5,
                            textAlign: 'left',
                          }
                        ),
                        dimensions.width
                      )}
                    >
                      {'Minor Details'}
                    </Text>
                  )}
                </>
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
                    {'First Name*'}
                  </Text>
                  <TextInput
                    autoCapitalize={'none'}
                    autoCorrect={true}
                    changeTextDelay={500}
                    onChangeText={newTextInputValue => {
                      try {
                        setMinorFName(newTextInputValue);
                      } catch (err) {
                        console.error(err);
                      }
                    }}
                    webShowOutline={true}
                    {...GlobalStyles.TextInputStyles(theme)['form_Inputs']
                      .props}
                    autoComplete={'name'}
                    placeholder={'First name...'}
                    placeholderTextColor={theme.colors.text.light}
                    style={StyleSheet.applyWidth(
                      GlobalStyles.TextInputStyles(theme)['form_Inputs'].style,
                      dimensions.width
                    )}
                    value={minorFName}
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
                    {'Last Name*'}
                  </Text>
                  <TextInput
                    autoCapitalize={'none'}
                    autoCorrect={true}
                    changeTextDelay={500}
                    onChangeText={newTextInputValue => {
                      try {
                        setMinorLName(newTextInputValue);
                      } catch (err) {
                        console.error(err);
                      }
                    }}
                    webShowOutline={true}
                    {...GlobalStyles.TextInputStyles(theme)['form_Inputs']
                      .props}
                    autoComplete={'name'}
                    placeholder={'Last name...'}
                    placeholderTextColor={theme.colors.text.light}
                    style={StyleSheet.applyWidth(
                      GlobalStyles.TextInputStyles(theme)['form_Inputs'].style,
                      dimensions.width
                    )}
                    value={minorLName}
                  />
                </View>
                {/* Sigining on behalf */}
                <>
                  {!(minorFName && minorLName) ? null : (
                    <View
                      style={StyleSheet.applyWidth(
                        { alignItems: 'center', flexDirection: 'row' },
                        dimensions.width
                      )}
                    >
                      {/* View 2 */}
                      <View
                        style={StyleSheet.applyWidth(
                          { justifyContent: 'center' },
                          dimensions.width
                        )}
                      >
                        {/* on behalf */}
                        <Checkbox
                          onPress={newOnBehalfValue => {
                            try {
                              setOnBehalf(newOnBehalfValue);
                            } catch (err) {
                              console.error(err);
                            }
                          }}
                          color={theme.colors.text.strong}
                          status={onBehalf}
                          uncheckedColor={theme.colors.text.strong}
                        />
                      </View>

                      <View
                        style={StyleSheet.applyWidth(
                          {
                            alignItems: 'center',
                            flexDirection: 'row',
                            flexWrap: 'wrap',
                            paddingLeft: 3,
                          },
                          dimensions.width
                        )}
                      >
                        {/* I am */}
                        <>
                          {!(
                            (props.type ?? defaultProps.type) === 'minor'
                          ) ? null : (
                            <Text
                              accessible={true}
                              selectable={false}
                              {...GlobalStyles.TextStyles(theme)['Text'].props}
                              style={StyleSheet.applyWidth(
                                GlobalStyles.TextStyles(theme)['Text'].style,
                                dimensions.width
                              )}
                            >
                              {'I am'}
                            </Text>
                          )}
                        </>
                        {/* Guest */}
                        <>
                          {!(
                            (props.type ?? defaultProps.type) === 'guest&minor'
                          ) ? null : (
                            <Text
                              accessible={true}
                              selectable={false}
                              {...GlobalStyles.TextStyles(theme)['Text'].props}
                              style={StyleSheet.applyWidth(
                                GlobalStyles.TextStyles(theme)['Text'].style,
                                dimensions.width
                              )}
                            >
                              {fnameInput} {lnameInput}
                              {' is'}
                            </Text>
                          )}
                        </>
                        {/* Rest */}
                        <Text
                          accessible={true}
                          selectable={false}
                          {...GlobalStyles.TextStyles(theme)['Text'].props}
                          style={StyleSheet.applyWidth(
                            GlobalStyles.TextStyles(theme)['Text'].style,
                            dimensions.width
                          )}
                        >
                          {' signing on behalf of a Minor*'}
                        </Text>
                      </View>
                    </View>
                  )}
                </>
                {/* Signature UX 2 */}
                <View
                  onLayout={event => {
                    try {
                      props.togglePad?.();
                    } catch (err) {
                      console.error(err);
                    }
                  }}
                  style={StyleSheet.applyWidth(
                    { alignItems: 'flex-end', padding: 4, paddingTop: 12 },
                    dimensions.width
                  )}
                >
                  <>
                    {!minorSigBase ? null : (
                      <Image
                        resizeMode={'cover'}
                        {...GlobalStyles.ImageStyles(theme)['Image'].props}
                        source={imageSource(`${minorSigBase}`)}
                        style={StyleSheet.applyWidth(
                          StyleSheet.compose(
                            GlobalStyles.ImageStyles(theme)['Image'].style,
                            { height: 50, marginTop: 12, width: 50 }
                          ),
                          dimensions.width
                        )}
                      />
                    )}
                  </>
                  <Link
                    accessible={true}
                    onPress={() => {
                      try {
                        if (minorFName?.length > 0) {
                          if (is_my_minor) {
                            setShowSignaturePad(true);
                            setSigningOnbehalf(true);
                          } else {
                            if (fnameInput?.length > 0) {
                              setShowSignaturePad(true);
                              setSigningOnbehalf(true);
                            } else {
                              showBasicFlashMessage(
                                'Please Complete the From First.',
                                'error',
                                undefined,
                                undefined,
                                undefined,
                                undefined
                              );
                            }
                          }
                        } else {
                          showBasicFlashMessage(
                            'Please Complete the From First.',
                            'error',
                            undefined,
                            undefined,
                            undefined,
                            undefined
                          );
                        }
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
                          color: palettes.App.Primary,
                          textDecorationLine: 'underline',
                        }
                      ),
                      dimensions.width
                    )}
                    title={'Sign Waiver*'}
                  />
                </View>
              </View>
            )}
          </>
        </View>
      </SimpleStyleKeyboardAwareScrollView>
      {/* CTAs */}
      <View
        style={StyleSheet.applyWidth({ paddingBottom: 8 }, dimensions.width)}
      >
        <View
          style={StyleSheet.applyWidth(
            {
              alignItems: 'center',
              flexDirection: 'row',
              justifyContent: 'space-between',
              marginBottom: 12,
              marginLeft: 8,
              marginRight: 8,
              marginTop: 12,
            },
            dimensions.width
          )}
        >
          {/* Error */}
          <Text
            accessible={true}
            selectable={false}
            {...GlobalStyles.TextStyles(theme)['Text'].props}
            style={StyleSheet.applyWidth(
              StyleSheet.compose(GlobalStyles.TextStyles(theme)['Text'].style, {
                color: theme.colors.background.danger,
                fontSize: 12,
              }),
              dimensions.width
            )}
          >
            {formErr}
          </Text>
          {/* Hint */}
          <Text
            accessible={true}
            selectable={false}
            {...GlobalStyles.TextStyles(theme)['Text'].props}
            style={StyleSheet.applyWidth(
              StyleSheet.compose(GlobalStyles.TextStyles(theme)['Text'].style, {
                color: theme.colors.text.strong,
                flex: 1,
                fontSize: 12,
                textAlign: 'right',
              }),
              dimensions.width
            )}
          >
            {'* required fields.'}
          </Text>
        </View>
        {/* Save */}
        <Button
          accessible={true}
          iconPosition={'left'}
          onPress={() => {
            const handler = async () => {
              try {
                const isValid = isValidForm();
                if (isValid) {
                  setFormErr(null);
                  setIsSaving(true);
                  if ((props.type ?? defaultProps.type) === 'guest') {
                    const riderRes = (
                      await eRYDXanoAddRyderPOST.mutateAsync({
                        bs64: riderSigBase,
                        dlNum: licenseInput,
                        email: emailInput,
                        isAdult: true,
                        pFName: null,
                        pLName: null,
                        parent_id: null,
                        phone: phoneInput,
                        rFName: fnameInput,
                        rLName: lnameInput,
                      })
                    )?.json;
                  } else {
                    if ((props.type ?? defaultProps.type) === 'minor') {
                      (
                        await eRYDXanoAddRyderPOST.mutateAsync({
                          bs64: minorSigBase,
                          dlNum: null,
                          email: null,
                          isAdult: false,
                          pFName: (() => {
                            const e =
                              Constants['ONBOARDING_USER']?.profile?.first_name;
                            console.log(e);
                            return e;
                          })(),
                          pLName: (() => {
                            const e =
                              Constants['ONBOARDING_USER']?.profile?.last_name;
                            console.log(e);
                            return e;
                          })(),
                          parent_id:
                            Constants['ONBOARDING_USER']?.profile?.rider_id,
                          phone: null,
                          rFName: minorFName,
                          rLName: minorLName,
                        })
                      )?.json;
                    } else {
                      const riderRes2 = (
                        await eRYDXanoAddRyderPOST.mutateAsync({
                          bs64: riderSigBase,
                          dlNum: licenseInput,
                          email: emailInput,
                          isAdult: true,
                          pFName: null,
                          pLName: null,
                          parent_id: null,
                          phone: phoneInput,
                          rFName: fnameInput,
                          rLName: lnameInput,
                        })
                      )?.json;
                      (
                        await eRYDXanoAddRyderPOST.mutateAsync({
                          bs64: minorSigBase,
                          dlNum: null,
                          email: null,
                          isAdult: false,
                          pFName: fnameInput,
                          pLName: lnameInput,
                          parent_id: riderRes2?.id,
                          phone: null,
                          rFName: minorFName,
                          rLName: minorLName,
                        })
                      )?.json;
                    }
                  }

                  setIsSaving(false);
                  if (false) {
                    showBasicFlashMessage(
                      riderRes?.message,
                      'danger',
                      undefined,
                      undefined,
                      undefined,
                      undefined
                    );
                  } else {
                    /* hidden 'Run a Custom Function' action */
                    setFnameInput(null);
                    setLnameInput(null);
                    undefined;
                    setOnBehalf(false);
                    setLicenseInput(null);
                    setEmailInput(null);
                    setPhoneInput(null);
                    props.toggleForm?.();
                  }
                } else {
                  showBasicFlashMessage(
                    'Form Invalid',
                    'warning',
                    undefined,
                    undefined,
                    undefined,
                    undefined
                  );
                }
              } catch (err) {
                console.error(err);
              }
            };
            handler();
          }}
          {...GlobalStyles.ButtonStyles(theme)['CTA'].props}
          loading={isSaving}
          style={StyleSheet.applyWidth(
            StyleSheet.compose(GlobalStyles.ButtonStyles(theme)['CTA'].style, {
              color: Constants['COLOR_CTA'],
              marginTop: 0,
            }),
            dimensions.width
          )}
          title={'Save'}
        />
      </View>
      {/* signature pad modal */}
      <>
        {!showSignaturePad ? null : (
          <View
            {...GlobalStyles.ViewStyles(theme)['Custom Modal'].props}
            style={StyleSheet.applyWidth(
              GlobalStyles.ViewStyles(theme)['Custom Modal'].style,
              dimensions.width
            )}
          >
            {/* Modal Container */}
            <View
              {...GlobalStyles.ViewStyles(theme)['Modal Container'].props}
              style={StyleSheet.applyWidth(
                StyleSheet.compose(
                  GlobalStyles.ViewStyles(theme)['Modal Container'].style,
                  {
                    alignItems: 'center',
                    bottom: 0,
                    flex: 0,
                    justifyContent: 'center',
                    left: 0,
                    opacity: 0.75,
                    position: 'absolute',
                    right: 0,
                    top: 0,
                  }
                ),
                dimensions.width
              )}
            >
              <Button
                accessible={true}
                iconPosition={'left'}
                onPress={() => {
                  try {
                    return;
                    /* 'If/Else' action requires configuration: select If Condition */
                  } catch (err) {
                    console.error(err);
                  }
                }}
                title={'Get Started'}
                {...GlobalStyles.ButtonStyles(theme)['Button'].props}
                style={StyleSheet.applyWidth(
                  StyleSheet.compose(
                    GlobalStyles.ButtonStyles(theme)['Button'].style,
                    {
                      backgroundColor: 'rgba(0, 0, 0, 0)',
                      height: '100%',
                      width: '100%',
                    }
                  ),
                  dimensions.width
                )}
              />
            </View>
            {/* Main */}
            <View
              style={StyleSheet.applyWidth(
                {
                  backgroundColor: palettes.Brand.Surface,
                  flex: 1,
                  justifyContent: 'center',
                  paddingTop: '2%',
                },
                dimensions.width
              )}
            >
              {/* View 3 */}
              <View
                style={StyleSheet.applyWidth(
                  { flexDirection: 'row', paddingLeft: 4, paddingTop: 4 },
                  dimensions.width
                )}
              >
                <IconButton
                  onPress={() => {
                    try {
                      setShowSignaturePad(false);
                    } catch (err) {
                      console.error(err);
                    }
                  }}
                  color={theme.colors.text.strong}
                  icon={'AntDesign/closecircleo'}
                  size={24}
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
                <ERYDXanoApi.FetchAddNewRyderWaverGET
                  fname={fnameInput}
                  isMinor={is_minor}
                  lname={lnameInput}
                  minorFname={minorFName}
                  minorLname={minorLName}
                  myMinor={is_my_minor}
                >
                  {({ loading, error, data, refetchAddNewRyderWaver }) => {
                    const fetchData = data?.json;
                    if (loading) {
                      return <ActivityIndicator />;
                    }

                    if (error || data?.status < 200 || data?.status >= 300) {
                      return <ActivityIndicator />;
                    }

                    return (
                      <Markdown
                        style={StyleSheet.applyWidth(
                          { paddingLeft: '3%', paddingRight: '3%' },
                          dimensions.width
                        )}
                      >
                        {fetchData}
                      </Markdown>
                    );
                  }}
                </ERYDXanoApi.FetchAddNewRyderWaverGET>
              </SimpleStyleScrollView>
              {/* View 3 */}
              <View
                style={StyleSheet.applyWidth(
                  { paddingBottom: '5%', paddingLeft: '3%', paddingTop: '5%' },
                  dimensions.width
                )}
              >
                {/* View 2 */}
                <View
                  style={StyleSheet.applyWidth(
                    { flexDirection: 'row', gap: 6 },
                    dimensions.width
                  )}
                >
                  <Checkbox
                    onPress={newCheckboxValue => {
                      const checkboxValue = newCheckboxValue;
                      try {
                        setCheckboxValue(newCheckboxValue);
                      } catch (err) {
                        console.error(err);
                      }
                    }}
                    color={theme.colors.text.strong}
                    status={checkboxValue}
                    style={StyleSheet.applyWidth(
                      { marginRight: '2%' },
                      dimensions.width
                    )}
                    uncheckedColor={theme.colors.text.strong}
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
                    {
                      'By checking this box, I agree to the Terms and Conditions and consent to sign electronically.'
                    }
                  </Text>
                </View>
                <>
                  {!checkboxValue ? null : (
                    <View
                      style={StyleSheet.applyWidth(
                        { paddingLeft: '3%', paddingRight: '3%' },
                        dimensions.width
                      )}
                    >
                      <Utils.CustomCodeErrorBoundary>
                        <SignatureCanvas.Index
                          theme={props.theme}
                          setSig={handleSaveSig}
                        />
                      </Utils.CustomCodeErrorBoundary>
                      {/* Error */}
                      <Text
                        accessible={true}
                        selectable={false}
                        {...GlobalStyles.TextStyles(theme)['Text'].props}
                        style={StyleSheet.applyWidth(
                          GlobalStyles.TextStyles(theme)['Text'].style,
                          dimensions.width
                        )}
                      >
                        {errorMsg}
                      </Text>
                    </View>
                  )}
                </>
              </View>
            </View>
          </View>
        )}
      </>
    </View>
  );
};

export default withTheme(NewRiderFormBlock);

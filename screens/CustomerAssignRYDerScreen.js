import React from 'react';
import {
  BottomSheet,
  Button,
  Checkbox,
  Divider,
  Icon,
  IconButton,
  Pressable,
  ScreenContainer,
  SimpleStyleFlatList,
  SimpleStyleKeyboardAwareScrollView,
  Spacer,
  TextInput,
  withTheme,
} from '@draftbit/ui';
import { useIsFocused } from '@react-navigation/native';
import { ActivityIndicator, Image, Modal, Text, View } from 'react-native';
import { Fetch } from 'react-request';
import * as GlobalStyles from '../GlobalStyles.js';
import * as ERYDXanoApi from '../apis/ERYDXanoApi.js';
import LargeActivityModalBlock from '../components/LargeActivityModalBlock';
import SideMenuBlock from '../components/SideMenuBlock';
import TopNavigationBlock from '../components/TopNavigationBlock';
import * as GlobalVariables from '../config/GlobalVariableContext';
import * as CustomCode from '../custom-files/CustomCode';
import showBasicFlashMessage from '../global-functions/showBasicFlashMessage';
import palettes from '../themes/palettes';
import Breakpoints from '../utils/Breakpoints';
import * as StyleSheet from '../utils/StyleSheet';
import imageSource from '../utils/imageSource';
import useWindowDimensions from '../utils/useWindowDimensions';
import waitUtil from '../utils/wait';

const defaultProps = {
  all_ryders: [
    {
      id: 132,
      email: 'moe@eryd.us',
      is_adult: true,
      dl_number: '',
      last_name: 'Bitaraf',
      signature: {
        url: 'https://x5uk-6qv5-rgut.n7c.xano.io/vault/TVgF7KZf/KHOGYY5YMYdCGze59WvoORmHiKI/4aagfg../Betmaker+-+Icono+Google+Play+Store.png',
      },
    },
  ],
  cartMap: {
    1: {
      rent: 20,
      count: 2,
      image:
        'https://x5uk-6qv5-rgut.n7c.xano.io/vault/TVgF7KZf/Sy3l-xYM3kBLTEkIyrIoYYKD_FU/HBvHpQ../WhatsApp+Image+2024-07-30+at+11.17.41+AM.jpeg',
      seats: 1,
      totalRent: 40,
      dl_required: false,
      insuranceCount: 1,
    },
    2: {
      rent: 42,
      count: 1,
      image:
        'https://x5uk-6qv5-rgut.n7c.xano.io/vault/TVgF7KZf/X50Ahye9z8kkJgEJ88kFvUVsWeM/o6xIpw../WhatsApp+Image+2024-07-30+at+11.24.18+AM.jpeg',
      seats: 1,
      totalRent: 42,
      dl_required: true,
      insuranceCount: 1,
    },
    3: {
      rent: 50,
      count: 0,
      image:
        'https://x5uk-6qv5-rgut.n7c.xano.io/vault/TVgF7KZf/U7D8gFFdjjRrkgEmAd_bqNtRIe4/BIJrtQ../file-3a95cf.jpeg',
      seats: 2,
      totalRent: 0,
      dl_required: true,
      insuranceCount: 0,
    },
    5: {
      rent: 50,
      count: 0,
      image:
        'https://x5uk-6qv5-rgut.n7c.xano.io/vault/TVgF7KZf/KWSOZ-bWwg7CEfAiVJa2IJxJexo/-BSu1A../WhatsApp+Image+2024-07-30+at+11.58.54+AM.jpeg',
      seats: 1,
      totalRent: 0,
      dl_required: true,
      insuranceCount: 0,
    },
    6: {
      rent: 60,
      count: 0,
      image:
        'https://x5uk-6qv5-rgut.n7c.xano.io/vault/TVgF7KZf/ZWrb5TVKEzu6sw7dcFDqlz2L5U8/b8OGAw../WhatsApp+Image+2024-07-30+at+11.58.54+AM.jpeg',
      seats: 2,
      totalRent: 0,
      dl_required: true,
      insuranceCount: 0,
    },
  },
  duration: 1,
  takingInsurance: false,
  total: 0,
  totalInsurance: 3,
  web: null,
};

const CustomerAssignRYDerScreen = props => {
  const { theme, navigation } = props;
  const dimensions = useWindowDimensions();
  const Constants = GlobalVariables.useValues();
  const Variables = Constants;
  const setGlobalVariableValue = GlobalVariables.useSetValue();
  const createVehicleArr = (Variables, obj, duration, insCount) => {
    let arr = [];
    let total = 0;
    let insTotal = 0;
    let addedIns = 0;

    Object.entries(obj).map(([model_id, cartObj]) => {
      let addedInsPerModel = cartObj.insuranceCount;

      const tempModels = new Array(cartObj.count).fill({
        model_id,
        image: cartObj.image,
        rent: cartObj.rent * (1 + Variables.TAX_RAT),
        rent_without_tax: cartObj.rent,
        seats: cartObj.seats,
        dl_required: cartObj.dl_required,
      }); // create an array to show a list for assigning rider

      arr = [
        ...arr,
        ...tempModels.map((item, index) => {
          // total += item.rent * 60;

          const takingInsurance = addedInsPerModel > 0; //!!(cartObj.insuranceCount && addedInsPerModel < cartObj.insuranceCount); // set to true if that vehicle type has insurance and remaining isurance is there
          // && addedIns < insCount
          if (takingInsurance) {
            // addedIns++;
            addedInsPerModel--;
          }

          return {
            ...item,
            id: `m${model_id}-i${index}`,
            takingInsurance,
          };
        }),
      ]; // merge the list for differnt type of vehicle

      if (addedIns < insCount) addedIns++;
    });

    if (arr.length == 1) {
      arr = arr.map(item => ({
        ...item,
        rider: {
          id: Variables.ONBOARDING_USER?.profile?.rider_id,
          first_name: 'Me',
        },
      }));
    }

    // console.log('models array', arr)
    const res = arr.map((item, index) => ({ ...item, index }));

    // console.log('vehicles', res)
    return res;
  };

  const convertObjectToArray = obj => {
    // console.log('cart map ', obj)

    return Object.keys(obj)
      .filter(key => obj[key].count !== 0)
      .map(key => ({
        id: key,
        count: obj[key].count,
        image: obj[key].image,
        rent: obj[key].rent,
        rent_without_tax: obj[key].rent_without_tax,
        seats: obj[key].seats,
        totalRent: obj[key].totalRent,
        dl_required: obj[key].dl_required,
        insuranceCount: obj[key].insuranceCount,
      }));
  };
  const [addingNew, setAddingNew] = React.useState(false);
  const [addingNew2, setAddingNew2] = React.useState(false);
  const [addingSecondRider, setAddingSecondRider] = React.useState(false);
  const [agreeBeforeSign, setAgreeBeforeSign] = React.useState(false);
  const [agreementFullName, setAgreementFullName] = React.useState('');
  const [assigingVehicleIndex, setAssigingVehicleIndex] = React.useState(0);
  const [assignedRiders, setAssignedRiders] = React.useState([]);
  const [canCarryPass, setCanCarryPass] = React.useState(false);
  const [cardStatement, setCardStatement] = React.useState('');
  const [cardsInfo, setCardsInfo] = React.useState([]);
  const [cart_array, setCart_array] = React.useState(
    convertObjectToArray(props.route?.params?.cartMap ?? defaultProps.cartMap)
  );
  const [checkboxValue, setCheckboxValue] = React.useState(false);
  const [couponCodeInput, setCouponCodeInput] = React.useState('');
  const [discountPercent, setDiscountPercent] = React.useState(5);
  const [discountPrice, setDiscountPrice] = React.useState(0);
  const [dlRequired, setDlRequired] = React.useState(false);
  const [dl_required, setDl_required] = React.useState(false);
  const [editingModelId, setEditingModelId] = React.useState(0);
  const [emailInput, setEmailInput] = React.useState('');
  const [errorCoupon, setErrorCoupon] = React.useState(false);
  const [existingRiders, setExistingRiders] = React.useState([]);
  const [fetchingRiders, setFetchingRiders] = React.useState(false);
  const [fnameInput, setFnameInput] = React.useState('');
  const [formErr, setFormErr] = React.useState('');
  const [guardianFName, setGuardianFName] = React.useState('');
  const [guardianLName, setGuardianLName] = React.useState('');
  const [hasCoupon, setHasCoupon] = React.useState(false);
  const [hasPassenger, setHasPassenger] = React.useState(false);
  const [insuranceTotal, setInsuranceTotal] = React.useState(0);
  const [isCheckOut, setIsCheckOut] = React.useState(false);
  const [isCheckingTheCards, setIsCheckingTheCards] = React.useState(false);
  const [isSaving, setIsSaving] = React.useState(false);
  const [licenseInput, setLicenseInput] = React.useState('');
  const [lnameInput, setLnameInput] = React.useState('');
  const [noCoupon, setNoCoupon] = React.useState(true);
  const [no_of_rider, setNo_of_rider] = React.useState(0);
  const [onBehalf, setOnBehalf] = React.useState(false);
  const [passSigBase, setPassSigBase] = React.useState('');
  const [passengerFName, setPassengerFName] = React.useState('');
  const [passengerLName, setPassengerLName] = React.useState('');
  const [phoneInput, setPhoneInput] = React.useState('');
  const [prefiledRider2Id, setPrefiledRider2Id] = React.useState('');
  const [prefiledRiderId, setPrefiledRiderId] = React.useState('');
  const [r2emailInput, setR2emailInput] = React.useState('');
  const [r2fnameInput, setR2fnameInput] = React.useState('');
  const [r2licenseInput, setR2licenseInput] = React.useState('');
  const [r2lnameInput, setR2lnameInput] = React.useState('');
  const [r2phoneInput, setR2phoneInput] = React.useState('');
  const [rider2HasSignature, setRider2HasSignature] = React.useState(false);
  const [rider2SigBase, setRider2SigBase] = React.useState('');
  const [riderHasSignature, setRiderHasSignature] = React.useState(false);
  const [riderOptions, setRiderOptions] = React.useState('');
  const [riderPickerPlaceHolder, setRiderPickerPlaceHolder] =
    React.useState('');
  const [riderSigBase, setRiderSigBase] = React.useState('');
  const [rydFeeTotal, setRydFeeTotal] = React.useState(0);
  const [secondRiderExist, setSecondRiderExist] = React.useState(false);
  const [selectedCardID, setSelectedCardID] = React.useState('');
  const [selectedRiderIds, setSelectedRiderIds] = React.useState([]);
  const [showCardDrawer, setShowCardDrawer] = React.useState(false);
  const [showFormModal, setShowFormModal] = React.useState(false);
  const [showInsuranceModal, setShowInsuranceModal] = React.useState(false);
  const [showPadModal, setShowPadModal] = React.useState(false);
  const [showSigPad, setShowSigPad] = React.useState(false);
  const [showSpinner, setShowSpinner] = React.useState(false);
  const [show_signature_field, setShow_signature_field] = React.useState(false);
  const [signingRole, setSigningRole] = React.useState('');
  const [subTotal, setSubTotal] = React.useState(0);
  const [sumTotal, setSumTotal] = React.useState(
    props.route?.params?.total ?? defaultProps.total
  );
  const [switchValue, setSwitchValue] = React.useState(false);
  const [tempCoupon, setTempCoupon] = React.useState('TEST27');
  const [tempRiderId, setTempRiderId] = React.useState(0);
  const [tempSigBase64, setTempSigBase64] = React.useState('');
  const [useCoupon, setUseCoupon] = React.useState(false);
  const [vehicle_idx, setVehicle_idx] = React.useState(0);
  const [vehicles, setVehicles] = React.useState(
    createVehicleArr(
      Variables,
      props.route?.params?.cartMap ?? defaultProps.cartMap,
      props.route?.params?.duration ?? defaultProps.duration,
      props.route?.params?.totalInsurance ?? defaultProps.totalInsurance
    )
  );
  const SetRider2 = (modelId, rider2Id) => {
    console.log('setting rider 2', modelId, rider2Id);
    const { first_name, last_name, is_customer } = existingRiders.find(
      item => item.id == riderId
    );

    const rider2Name = is_customer ? 'Me' : `${first_name} ${last_name}`;

    setVehicles(prevVehicles =>
      prevVehicles.map(item =>
        item.id === modelId
          ? {
              ...item,
              rider2: { id: rider2Id, first_name: rider2Name },
              updated: true,
            }
          : item
      )
    );
  };

  const addChosenFieldToExsistingRider = data => {
    data.forEach(obj => {
      obj.chosen = false;
    });
    return data;
  };

  const canAddPeople = vehicle => {
    // if (!item) return

    // const { rider, passenger } = item

    // // console.log("adding people ", !rider?.id || !passenger?.id)

    // // return vehicles.length > 1 ? (!rider?.id || (item.seats > 1 && !passenger?.id)) : (item.seats > 1 && !passenger?.id)
    // return (vehicles.length > 1 && !rider?.id) || (item.seats > 1 && !passenger?.id)

    // if (vehicle.seats === 2 && vehicle.rider && vehicle.rider2) {
    //         return false;
    //     }
    // Check if the vehicle is not a 2-seater and rider is assigned
    if (vehicle.rider) {
      return false;
    }
    return true;
  };

  const canAddsecondRider = vehicle => {
    if (vehicle.seats === 2 && vehicle.rider2) {
      return false;
    }
    return true;
  };

  const checkPrefilRider2Signature = riderId => {
    const selectedRider = existingRiders.find(item => item.id == riderId);
    setRider2HasSignature(
      selectedRider?.is_customer || !!selectedRider?.signature?.url
    );
  };

  const checkPrefilRiderSignature = riderId => {
    const selectedRider = existingRiders.find(item => item.id == riderId);
    setRiderHasSignature(
      selectedRider?.is_customer || !!selectedRider?.signature?.url
    );

    console.log(riderHasSignature, selectedRider);
  };

  const constructSelectedRiderId = () => {
    // const riderIds = vehicles.map(item => assigingVehicleIndex !== item.id ? item?.rider?.id || 'null' : 'null')
    // console.log('selected riders', riderIds)

    // setSelectedRiderIds(riderIds)
    //prev.length ? prev.filter(item => !riderIds.includes(item.value)) :
    setRiderOptions(prev => prepareRiderOptions(existingRiders));
  };

  const dlCheck = dl_no => {
    if (dl_required) {
      if (dl_no) {
        return true;
      }
      return false;
    }
    return true;
  };

  const filterAdults = items => {
    // console.log('filtering adults')

    const res = items.filter(item => item.is_adult);

    // console.log('filtered data', res)

    return res;
  };

  const getGrossTotal = Variables => {
    let grs = (rydFeeTotal + insuranceTotal) * (1 + Variables.TAX_RAT);
    console.log(grs);
    return grs.toFixed(2);
  };

  const getRiderName = riderId => {
    // console.log(riderOptions, riderOptions.find(item => item.value == riderId)?.label)

    const { first_name, last_name, is_customer } = existingRiders.find(
      item => item.id == riderId
    );

    return is_customer ? 'Me' : `${first_name} ${last_name}`;
  };

  const getSelectedRiderId = (ids, item) => {
    return ids?.length ? ids[item.index] : '';
  };

  const handleSaveSig = sig => {
    try {
      // console.log('handling save sig', sig, signingRole)
      setShowSigPad(false);
      if (!sig) {
        return;
      }
      if (signingRole === 'rider') {
        setRiderSigBase(
          (() => {
            const e = sig;
            // console.log('rider signature', e);
            return e;
          })()
        );
      } else {
        setRider2SigBase(sig);
      }

      setTempSigBase64('');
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

  const isRidersSet = () => {
    return (
      vehicles.length == 1 ||
      vehicles.every(item => item?.rider?.id || item?.rider2?.id)
    );
  };

  const isValidForm = () => {
    // return false

    const emailExp =
      /^([\w-\.]+)@(([[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.)|(([\w-]+\.)+))([a-zA-Z]{2,4}|[0-9]{1,3})$/;

    //validation for usa number only
    const phoneExp = /^(?:\+\d{1,2}\s?)?\(?\d{3}\)?[-.\s]?\d{3}[-.\s]?\d{4}$/;
    const licenseExp = /^[A-Za-z0-9]{6,12}$/;
    console.log(
      prefiledRiderId,
      !phoneInput,
      !fnameInput,
      !lnameInput,
      riderSigBase,
      onBehalf && (!guardianFName || !guardianLName)
    );
    // console.log({ prefiledRiderId, riderHasSignature, riderSigBase })

    // if (
    //     (!prefiledRiderId && (!phoneInput || !fnameInput || !lnameInput || !emailInput || !riderSigBase))
    //     ||
    //     (onBehalf && (!guardianFName || !guardianLName))
    //     ||
    //     (hasPassenger && (!passengerLName || !passengerFName || !passSigBase))
    //     // ||
    //     // (prefiledRiderId && !riderHasSignature && !riderSigBase)
    // ) {
    //     setFormErr(addingNew ? "All the required field should be filled out!" : "Please select a rider!")
    //     return false
    // }

    if (!prefiledRiderId) {
      // if (!addingNew) {
      //     setFormErr("Please select a rider!")
      //     return false
      // }

      if (!fnameInput) {
        setFormErr('First name can not be empty.');
        return false;
      }
      if (!lnameInput) {
        setFormErr('Last name can not be empty.');
        return false;
      }
      if (!phoneInput) {
        setFormErr('Phone number can not be empty.');
        return false;
      }
      if (!emailInput) {
        setFormErr('Email can not be empty.');
        return false;
      }
      if (!riderSigBase) {
        setFormErr('Please sign the waiver!');
        return false;
      }
    }

    if (onBehalf) {
      if (!guardianFName) {
        setFormErr('First name can not be empty.');
        return false;
      }

      if (!guardianLName) {
        setFormErr('Last name can not be empty.');
        return false;
      }
    }

    if (hasPassenger) {
      if (!passengerLName) {
        setFormErr('First name can not be empty.');
        return false;
      }

      if (!passengerLName) {
        setFormErr('Last name can not be empty.');
        return false;
      }
      if (!passSigBase) {
        setFormErr('Please sign the waiver!');
        return false;
      }
    }

    if (prefiledRiderId && !riderHasSignature && !riderSigBase) {
      setFormErr('Please sign the waiver!');
      return false;
    }

    if (!prefiledRiderId) {
      if (!phoneExp.test(phoneInput)) {
        setFormErr('Please enter a valid phone number');
        return false;
      }

      if (!emailExp.test(emailInput)) {
        setFormErr('Please enter a valid email');
        return false;
      }

      if (licenseInput && !licenseExp.test(licenseInput)) {
        setFormErr('Please enter a valid license number');
        return false;
      }
    }

    setFormErr('');

    return true;
  };

  const isValidFormR2 = () => {
    const emailExp =
      /^([\w-\.]+)@(([[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.)|(([\w-]+\.)+))([a-zA-Z]{2,4}|[0-9]{1,3})$/;

    //validation for usa number only
    const phoneExp = /^(?:\+\d{1,2}\s?)?\(?\d{3}\)?[-.\s]?\d{3}[-.\s]?\d{4}$/;
    const licenseExp = /^[A-Za-z0-9]{6,12}$/;
    if (!prefiledRiderId) {
      if (!addingNew && !secondRiderExist) {
        setFormErr('Please select a rider!');
        return false;
      }
      if (!fnameInput) {
        setFormErr('First name can not be empty.');
        return false;
      }
      if (!lnameInput) {
        setFormErr('Last name can not be empty.');
        return false;
      }
      if (!phoneInput) {
        setFormErr('Phone number can not be empty.');
        return false;
      }
      if (!emailInput) {
        setFormErr('Email can not be empty.');
        return false;
      }
      if (!riderSigBase) {
        setFormErr('Please sign the waiver!');
        return false;
      }
    }

    if (onBehalf) {
      if (!guardianFName) {
        setFormErr('First name can not be empty.');
        return false;
      }

      if (!guardianLName) {
        setFormErr('Last name can not be empty.');
        return false;
      }
    }

    if (prefiledRiderId && !riderHasSignature && !riderSigBase) {
      setFormErr('Please sign the waiver!');
      return false;
    }

    if (!prefiledRiderId) {
      if (!phoneExp.test(phoneInput)) {
        setFormErr('Please enter a valid phone number');
        return false;
      }

      if (!emailExp.test(emailInput)) {
        setFormErr('Please enter a valid email');
        return false;
      }

      if (licenseInput && !licenseExp.test(licenseInput)) {
        setFormErr('Please enter a valid license number');
        return false;
      }
    }

    setFormErr('');

    if (secondRiderExist) {
      if (!prefiledRider2Id) {
        if (!addingNew2 || addingNew) {
          setFormErr('Please select a second rider!');
          return false;
        }

        if (!r2fnameInput) {
          setFormErr('For second rider; First name can not be empty.');
          return false;
        }

        if (!r2lnameInput) {
          setFormErr('For second rider; Last name can not be empty.');
          return false;
        }

        if (!r2phoneInput) {
          setFormErr('For second rider; Phone number can not be empty.');
          return false;
        }

        if (!r2emailInput) {
          setFormErr('For second rider; Email can not be empty.');
          return false;
        }

        if (!rider2SigBase) {
          setFormErr('For second rider; Please sign the waiver!');
          return false;
        }
      }

      if (prefiledRider2Id && !rider2HasSignature && !rider2SigBase) {
        setFormErr('Please sign the waiver!');
        return false;
      }

      if (!prefiledRider2Id) {
        if (!phoneExp.test(r2phoneInput)) {
          setFormErr('For second rider; Please enter a valid phone number');
          return false;
        }

        if (!emailExp.test(r2emailInput)) {
          setFormErr('For second rider; Please enter a valid email');
          return false;
        }

        if (r2licenseInput && !licenseExp.test(licenseInput)) {
          setFormErr('For second rider; Please enter a valid license number');
          return false;
        }
      }
    }

    setFormErr('');

    return true;
  };

  const navigateToSearchRider = (navigation, vehicle_idx) => {
    try {
      navigation.navigate('CustomerAddRYDerScreen', {
        settingRiderFunc: updateChoosenFieldOfExistingRider,
        ryders_list: existingRiders,
        vehicle_arr: vehicles,
        assigning_id: vehicle_idx,
      });
    } catch (e) {
      console.log(e.message);
    }
  };

  const prepareRiderOptions = riders => {
    // console.log('preparing options selected rider ids', riders)
    // setRiderOptions(

    return riders?.length
      ? riders
          // .filter(item => !selectedRiderIds.includes(item.id))
          .map(item => {
            // console.log('each item id', item.id)
            return {
              label: item.is_customer
                ? 'Me'
                : `${item.first_name} ${item.last_name}`, // Variables?.ONBOARDING_USER?.profile?.id == item.id ? 'Me' : item.Name,
              value: String(item.id),
            };
          })
      : [];
    // )
  };

  const processBeforeApiCall = (Variables, arr) => {
    // console.log('before processing', arr)
    return arr.map(item => ({
      model_id: item.model_id,
      cost: Math.round(
        item.rent * (props.route?.params?.duration ?? 0.5) * 100
      ), // convert in cent,
      cost_without_tax: Math.round(
        item.rent_without_tax * (props.route?.params?.duration ?? 0.5) * 100
      ),
      rider_id: item.rider?.id || Variables.ONBOARDING_USER?.profile?.rider_id,
      rider2_id: item.rider2?.id,
      insurance: item.takingInsurance ? Variables.INSURANCE_PER_UNIT * 100 : 0,
    }));
  };

  const riderPickerOptions = (arr, prefiledRiderId) => {
    return arr?.length
      ? arr
          .map(item => {
            //.filter(item => item.id !== parseInt(prefiledRiderId))
            return {
              label: item.first_name + ' ' + item.last_name,
              value: item.id,
            };
          })
          .sort((a, b) => {
            return a.label.localeCompare(b.label);
          })
      : [];
  };

  const setRider = (modelId, riderId) => {
    console.log('setting rider', modelId, riderId, riderName);
    // modelId is index
    const { first_name, last_name, is_customer } = existingRiders.find(
      item => item.id == riderId
    );

    const riderName = is_customer ? 'Me' : `${first_name} ${last_name}`;
    setVehicles(prevVehicles =>
      prevVehicles.map(item =>
        item.id === modelId
          ? {
              ...item,
              rider: { id: riderId, first_name: riderName },
              updated: true,
            }
          : item
      )
    );

    console.log('after adding rider ', vehicles);
  };

  const setTotals = (Variables, arr) => {
    console.log(arr);
    if (!arr) return;

    let total = arr.reduce(
      (prevValue, currValue) => prevValue + currValue.totalRent,
      0
    );

    let ins = arr.reduce(
      (prevValue, currValue) =>
        prevValue + currValue.insuranceCount * Variables.INSURANCE_PER_UNIT,
      0
    );

    console.log({ ins, total });
    setRydFeeTotal(total);
    setInsuranceTotal(ins);
  };

  const showAddPeopleButton = item => {
    return item.seats > 1 && !item.updated;
  };

  const updateChoosenFieldOfExistingRider = (
    rider_id,
    vehicle_id,
    riderName,
    addingSecondRider
  ) => {
    console.log('inside vehicle : -1 ', rider_id, vehicle_id, riderName);
    // const updatedRiders = [...existingRiders];
    // console.log("updatedRiders : ", updatedRiders)
    const updatedVehicles = [...vehicles];

    // const newRider = updatedRiders.find(rider => rider.id === rider_id);
    // // console.log("new rider ", newRider)
    // const isCustomer = newRider.is_customer;
    // const riderName = isCustomer ? "Me" : `${newRider.first_name} ${newRider.last_name}`;
    // console.log('inside vehicle : 4 ')

    const vehicleIndex = updatedVehicles.findIndex(
      vehicle => vehicle.id === vehicle_id
    );
    if (vehicleIndex === -1) {
      console.error(`Vehicle with id ${vehicle_id} not found.`);
      return;
    }

    const vehicle = updatedVehicles[vehicleIndex];

    if (addingSecondRider) {
      vehicle.rider2 = { id: rider_id, first_name: riderName };
      setAddingSecondRider(false);
    } else {
      vehicle.rider = { id: rider_id, first_name: riderName };
    }
    // const tempRidersID = updatedRiders.filter(rider => rider.chosen).map(rider => rider.id);

    // setExistingRiders(updatedRiders);
    setVehicles(updatedVehicles);

    // console.log("tempRiders ID : ", tempRidersID)

    // console.log("vehicles : ", vehicles)
  };

  const updateVehicleObj = (field, value, index) => {
    setVehicles(prev =>
      prev.map(item =>
        item.id === index ? { ...item, [field]: value, updated: true } : item
      )
    );
    console.log(' updated vehicles : ', vehicles);
  };
  React.useMemo(constructSelectedRiderId, [vehicles, existingRiders]);
  const eRYDXanoAssignRiderPOST = ERYDXanoApi.useAssignRiderPOST();
  const isFocused = useIsFocused();
  React.useEffect(() => {
    try {
      if (!isFocused) {
        return;
      }
      setSumTotal(props.route?.params?.total ?? defaultProps.total);
    } catch (err) {
      console.error(err);
    }
  }, [isFocused]);

  return (
    <ScreenContainer scrollable={false} hasSafeArea={true}>
      <>{!Constants['SHOW_SIDE_MENU'] ? null : <SideMenuBlock />}</>
      {/* Container */}
      <View style={StyleSheet.applyWidth({ flex: 1 }, dimensions.width)}>
        <TopNavigationBlock screenName={'Assign RYDer'} />
        {/* Main */}
        <View
          style={StyleSheet.applyWidth(
            { flex: 1, justifyContent: 'space-between' },
            dimensions.width
          )}
        >
          <View
            style={StyleSheet.applyWidth(
              {
                alignItems: 'flex-end',
                marginBottom: 8,
                marginTop: 20,
                paddingRight: 20,
              },
              dimensions.width
            )}
          >
            <Pressable
              onPress={() => {
                try {
                  navigation.navigate('BottomTabNavigator', {
                    screen: 'CustomerHome',
                    params: { screen: 'CustomerChooseRYDScreen' },
                  });
                } catch (err) {
                  console.error(err);
                }
              }}
            >
              <View
                style={StyleSheet.applyWidth(
                  { flexDirection: 'row', gap: 4 },
                  dimensions.width
                )}
              >
                <Icon size={24} name={'FontAwesome/edit'} />
                <View
                  style={StyleSheet.applyWidth(
                    { justifyContent: 'center' },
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
                    {'Edit RYDs'}
                  </Text>
                </View>
              </View>
            </Pressable>
          </View>
          {/* Vahicle Container */}
          <View
            style={StyleSheet.applyWidth(
              { flex: 1, padding: 16 },
              dimensions.width
            )}
          >
            {/* Vehicles */}
            <SimpleStyleFlatList
              data={vehicles}
              horizontal={false}
              inverted={false}
              keyExtractor={(vehiclesData, index) => index}
              keyboardShouldPersistTaps={'never'}
              listKey={'aaucI5N2'}
              nestedScrollEnabled={false}
              numColumns={1}
              onEndReachedThreshold={0.5}
              renderItem={({ item, index }) => {
                const vehiclesData = item;
                return (
                  <>
                    <>
                      {!vehiclesData?.index ? null : (
                        <Divider
                          {...GlobalStyles.DividerStyles(theme)['Divider']
                            .props}
                          color={palettes.App.Primary}
                          style={StyleSheet.applyWidth(
                            StyleSheet.compose(
                              GlobalStyles.DividerStyles(theme)['Divider']
                                .style,
                              { marginBottom: '5%', marginTop: '5%' }
                            ),
                            dimensions.width
                          )}
                        />
                      )}
                    </>
                    {/* Container */}
                    <View
                      style={StyleSheet.applyWidth(
                        {
                          alignItems: 'stretch',
                          flexDirection: 'row',
                          justifyContent: 'space-between',
                        },
                        dimensions.width
                      )}
                    >
                      <Image
                        {...GlobalStyles.ImageStyles(theme)['Image'].props}
                        resizeMode={'contain'}
                        source={imageSource(`${vehiclesData?.image}`)}
                        style={StyleSheet.applyWidth(
                          GlobalStyles.ImageStyles(theme)['Image'].style,
                          dimensions.width
                        )}
                      />
                      {/* View 3 */}
                      <View
                        style={StyleSheet.applyWidth(
                          { flex: 1, flexDirection: 'row' },
                          dimensions.width
                        )}
                      >
                        {/* filled up */}
                        <View
                          style={StyleSheet.applyWidth(
                            { flex: 1, justifyContent: 'center' },
                            dimensions.width
                          )}
                        >
                          {/* Rider 1 */}
                          <View>
                            {/* Rider Title */}
                            <>
                              {!vehiclesData?.rider ? null : (
                                <Text
                                  accessible={true}
                                  selectable={false}
                                  {...GlobalStyles.TextStyles(theme)['Text']
                                    .props}
                                  style={StyleSheet.applyWidth(
                                    StyleSheet.compose(
                                      GlobalStyles.TextStyles(theme)['Text']
                                        .style,
                                      { fontFamily: 'Poppins_500Medium' }
                                    ),
                                    dimensions.width
                                  )}
                                >
                                  {'Rider : '}
                                </Text>
                              )}
                            </>
                            {/* Rider Name */}
                            <>
                              {!vehiclesData?.rider ? null : (
                                <Text
                                  accessible={true}
                                  selectable={false}
                                  {...GlobalStyles.TextStyles(theme)['Text']
                                    .props}
                                  style={StyleSheet.applyWidth(
                                    StyleSheet.compose(
                                      GlobalStyles.TextStyles(theme)['Text']
                                        .style,
                                      { textTransform: 'capitalize' }
                                    ),
                                    dimensions.width
                                  )}
                                >
                                  {vehiclesData?.rider?.first_name}
                                </Text>
                              )}
                            </>
                          </View>
                          {/* Rider 2 */}
                          <View>
                            {/* Rider 2 Title */}
                            <>
                              {!vehiclesData?.rider2 ? null : (
                                <Text
                                  accessible={true}
                                  selectable={false}
                                  {...GlobalStyles.TextStyles(theme)['Text']
                                    .props}
                                  style={StyleSheet.applyWidth(
                                    StyleSheet.compose(
                                      GlobalStyles.TextStyles(theme)['Text']
                                        .style,
                                      { fontFamily: 'Poppins_500Medium' }
                                    ),
                                    dimensions.width
                                  )}
                                >
                                  {'2nd Rider: '}
                                </Text>
                              )}
                            </>
                            {/* Rider 2 name */}
                            <>
                              {!vehiclesData?.rider2 ? null : (
                                <Text
                                  accessible={true}
                                  selectable={false}
                                  {...GlobalStyles.TextStyles(theme)['Text']
                                    .props}
                                  style={StyleSheet.applyWidth(
                                    StyleSheet.compose(
                                      GlobalStyles.TextStyles(theme)['Text']
                                        .style,
                                      { textTransform: 'capitalize' }
                                    ),
                                    dimensions.width
                                  )}
                                >
                                  {' '}
                                  {vehiclesData?.rider2?.first_name}
                                </Text>
                              )}
                            </>
                          </View>
                        </View>

                        <View>
                          {/* Actions */}
                          <View
                            style={StyleSheet.applyWidth(
                              { justifyContent: 'center' },
                              dimensions.width
                            )}
                          >
                            <Spacer bottom={8} left={8} right={8} top={8} />
                            {/* Add Rider screen */}
                            <Button
                              accessible={true}
                              iconPosition={'left'}
                              onPress={() => {
                                try {
                                  /* hidden 'Set Variable' action */
                                  setAddingSecondRider(false);
                                  /* hidden 'Set Variable' action */
                                  /* hidden 'Set Variable' action */
                                  /* hidden 'Run a Custom Function' action */
                                  navigation.navigate(
                                    'CustomerAddRYDerScreen',
                                    {
                                      ryders_list: existingRiders,
                                      addingSecondRider: false,
                                      settingRiderFunc: (
                                        rider_id,
                                        vehicle_id,
                                        riderName,
                                        addingSecondRider
                                      ) =>
                                        updateChoosenFieldOfExistingRider(
                                          rider_id,
                                          vehicle_id,
                                          riderName,
                                          addingSecondRider
                                        ),
                                      vehicle_arr: vehicles,
                                      assigning_id: vehiclesData?.id,
                                    }
                                  );
                                } catch (err) {
                                  console.error(err);
                                }
                              }}
                              {...GlobalStyles.ButtonStyles(theme)['Button']
                                .props}
                              style={StyleSheet.applyWidth(
                                StyleSheet.compose(
                                  GlobalStyles.ButtonStyles(theme)['Button']
                                    .style,
                                  { borderRadius: 0, width: 100 }
                                ),
                                dimensions.width
                              )}
                              title={`${
                                vehiclesData?.rider?.id
                                  ? 'Change'
                                  : 'Add ' + (Constants['RYD_SPELL'] + 'er')
                              }`}
                            />
                          </View>
                          <Spacer bottom={8} left={8} right={8} top={8} />
                          {/* Actions 2 */}
                          <>
                            {!(
                              vehiclesData?.seats > 1 && vehiclesData?.rider?.id
                            ) ? null : (
                              <View
                                style={StyleSheet.applyWidth(
                                  { justifyContent: 'center' },
                                  dimensions.width
                                )}
                              >
                                {/* Add Rider screen 2 */}
                                <Button
                                  accessible={true}
                                  iconPosition={'left'}
                                  onPress={() => {
                                    try {
                                      /* hidden 'Set Variable' action */
                                      setAddingSecondRider(true);
                                      /* hidden 'Set Variable' action */
                                      /* hidden 'Set Variable' action */
                                      /* hidden 'Run a Custom Function' action */
                                      navigation.navigate(
                                        'CustomerAddRYDerScreen',
                                        {
                                          ryders_list: existingRiders,
                                          addingSecondRider: true,
                                          settingRiderFunc: (
                                            rider_id,
                                            vehicle_id,
                                            riderName,
                                            addingSecondRider
                                          ) =>
                                            updateChoosenFieldOfExistingRider(
                                              rider_id,
                                              vehicle_id,
                                              riderName,
                                              addingSecondRider
                                            ),
                                          vehicle_arr: vehicles,
                                          assigning_id: vehiclesData?.id,
                                        }
                                      );
                                    } catch (err) {
                                      console.error(err);
                                    }
                                  }}
                                  {...GlobalStyles.ButtonStyles(theme)['Button']
                                    .props}
                                  style={StyleSheet.applyWidth(
                                    StyleSheet.compose(
                                      GlobalStyles.ButtonStyles(theme)['Button']
                                        .style,
                                      { borderRadius: 0, width: 100 }
                                    ),
                                    dimensions.width
                                  )}
                                  title={`${
                                    vehiclesData?.rider2?.id
                                      ? 'Change'
                                      : 'Add ' + (Constants['RYD_SPELL'] + 'er')
                                  }`}
                                />
                              </View>
                            )}
                          </>
                        </View>
                      </View>
                    </View>
                  </>
                );
              }}
              showsHorizontalScrollIndicator={false}
              showsVerticalScrollIndicator={false}
            />
            <View
              style={StyleSheet.applyWidth({ flex: 1 }, dimensions.width)}
            />
            {/* Check Out Button */}
            <View>
              <Button
                accessible={true}
                iconPosition={'left'}
                onPress={() => {
                  try {
                    const allSet = isRidersSet();
                    if (allSet) {
                      setIsCheckOut(true);
                    } else {
                      showBasicFlashMessage(
                        'Please assign all the ryder first!',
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
                {...GlobalStyles.ButtonStyles(theme)['Button'].props}
                style={StyleSheet.applyWidth(
                  StyleSheet.compose(
                    GlobalStyles.ButtonStyles(theme)['Button'].style,
                    {
                      borderRadius: 4,
                      fontFamily: 'Poppins_600SemiBold',
                      textTransform: 'capitalize',
                    }
                  ),
                  dimensions.width
                )}
                title={'Check Out'}
              />
            </View>
          </View>
        </View>
      </View>
      {/* Modals */}
      <View>
        {/* Check Out Modal */}
        <Modal
          animationType={'none'}
          supportedOrientations={['portrait', 'landscape']}
          transparent={false}
          visible={isCheckOut}
        >
          {/* Modal Container */}
          <View
            style={StyleSheet.applyWidth(
              { height: '100%', justifyContent: 'space-between', padding: 30 },
              dimensions.width
            )}
          >
            {/* Modal Header */}
            <View
              style={StyleSheet.applyWidth(
                {
                  alignItems: 'center',
                  flexDirection: 'row',
                  justifyContent: 'space-between',
                  marginTop: 20,
                  padding: 4,
                },
                dimensions.width
              )}
            >
              <View>
                <Text
                  accessible={true}
                  selectable={false}
                  {...GlobalStyles.TextStyles(theme)['Text'].props}
                  style={StyleSheet.applyWidth(
                    StyleSheet.compose(
                      GlobalStyles.TextStyles(theme)['Text'].style,
                      { fontFamily: 'Poppins_700Bold' }
                    ),
                    dimensions.width
                  )}
                >
                  {'My RYDs'}
                </Text>
              </View>
              {/* View 2 */}
              <View>
                <Pressable
                  onPress={() => {
                    try {
                      navigation.navigate('BottomTabNavigator', {
                        screen: 'CustomerHome',
                        params: { screen: 'CustomerChooseRYDScreen' },
                      });
                      setIsCheckOut(false);
                    } catch (err) {
                      console.error(err);
                    }
                  }}
                >
                  <Text
                    accessible={true}
                    selectable={false}
                    {...GlobalStyles.TextStyles(theme)['Text'].props}
                    style={StyleSheet.applyWidth(
                      StyleSheet.compose(
                        GlobalStyles.TextStyles(theme)['Text'].style,
                        { fontFamily: 'Poppins_700Bold' }
                      ),
                      dimensions.width
                    )}
                  >
                    {'Edit RYDs'}
                  </Text>
                </Pressable>
              </View>
            </View>
            {/* Check Outs */}
            <View
              style={StyleSheet.applyWidth({ height: '45%' }, dimensions.width)}
            >
              <SimpleStyleFlatList
                data={cart_array}
                horizontal={false}
                inverted={false}
                keyExtractor={(listData, index) => index}
                keyboardShouldPersistTaps={'never'}
                listKey={'zHeBb2Hr'}
                nestedScrollEnabled={false}
                numColumns={1}
                onEndReachedThreshold={0.5}
                renderItem={({ item, index }) => {
                  const listData = item;
                  return (
                    <View
                      style={StyleSheet.applyWidth(
                        {
                          borderWidth: 1,
                          flexDirection: 'row',
                          gap: 8,
                          justifyContent: 'space-around',
                          margin: 1,
                          marginTop: 5,
                          padding: 3,
                        },
                        dimensions.width
                      )}
                    >
                      <Image
                        {...GlobalStyles.ImageStyles(theme)['Image'].props}
                        resizeMode={'contain'}
                        source={imageSource(`${listData?.image}`)}
                        style={StyleSheet.applyWidth(
                          GlobalStyles.ImageStyles(theme)['Image'].style,
                          dimensions.width
                        )}
                      />
                      <View
                        style={StyleSheet.applyWidth(
                          { justifyContent: 'center' },
                          dimensions.width
                        )}
                      >
                        {/* total Ryd */}
                        <View
                          style={StyleSheet.applyWidth(
                            { flexDirection: 'row', justifyContent: 'center' },
                            dimensions.width
                          )}
                        >
                          {/* Count */}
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
                            {'Total RYD : '}
                          </Text>
                          {/* Count 2 */}
                          <Text
                            accessible={true}
                            selectable={false}
                            {...GlobalStyles.TextStyles(theme)['Text'].props}
                            style={StyleSheet.applyWidth(
                              GlobalStyles.TextStyles(theme)['Text'].style,
                              dimensions.width
                            )}
                          >
                            {' '}
                            {listData?.count}
                          </Text>
                        </View>
                        {/* Amount */}
                        <View
                          style={StyleSheet.applyWidth(
                            { flexDirection: 'row', justifyContent: 'center' },
                            dimensions.width
                          )}
                        >
                          {/* Amount */}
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
                            {'Amount : '}
                          </Text>
                          {/* Amount 2 */}
                          <Text
                            accessible={true}
                            selectable={false}
                            {...GlobalStyles.TextStyles(theme)['Text'].props}
                            style={StyleSheet.applyWidth(
                              GlobalStyles.TextStyles(theme)['Text'].style,
                              dimensions.width
                            )}
                          >
                            {'$'}
                            {listData?.count *
                              listData?.rent *
                              (props.route?.params?.duration ??
                                defaultProps.duration)}
                          </Text>
                        </View>
                      </View>
                    </View>
                  );
                }}
                showsHorizontalScrollIndicator={true}
                showsVerticalScrollIndicator={true}
              />
            </View>
            {/* View 2 */}
            <View
              style={StyleSheet.applyWidth({ flex: 1 }, dimensions.width)}
            />
            {/* Cards Info */}
            <View>
              <>
                {!selectedCardID ? null : (
                  <SimpleStyleFlatList
                    data={cardsInfo}
                    horizontal={false}
                    inverted={false}
                    keyExtractor={(listData, index) => listData?.id}
                    keyboardShouldPersistTaps={'never'}
                    listKey={'6hfVrItS'}
                    nestedScrollEnabled={false}
                    numColumns={1}
                    onEndReachedThreshold={0.5}
                    renderItem={({ item, index }) => {
                      const listData = item;
                      return (
                        <>
                          {/* cards container */}
                          <>
                            {!(listData?.id === selectedCardID) ? null : (
                              <View
                                style={StyleSheet.applyWidth(
                                  { flexDirection: 'row', gap: 8 },
                                  dimensions.width
                                )}
                              >
                                {/* Header */}
                                <View
                                  style={StyleSheet.applyWidth(
                                    {
                                      alignItems: 'center',
                                      backgroundColor: palettes.App.Primary,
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
                                    style={StyleSheet.applyWidth(
                                      StyleSheet.compose(
                                        GlobalStyles.TextStyles(theme)['Text']
                                          .style,
                                        {
                                          color: theme.colors.background.brand,
                                          textAlign: 'center',
                                          textTransform: 'capitalize',
                                        }
                                      ),
                                      dimensions.width
                                    )}
                                  >
                                    {'Choose\nPayment'}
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
                                    {'Card No: \n******-'}
                                    {listData?.last4}
                                    {'\nEXP: '}
                                    {listData?.expiry_month}
                                    {'/'}
                                    {listData?.expiry_year}
                                  </Text>
                                  <Button
                                    accessible={true}
                                    iconPosition={'left'}
                                    onPress={() => {
                                      try {
                                        setShowCardDrawer(true);
                                      } catch (err) {
                                        console.error(err);
                                      }
                                    }}
                                    {...GlobalStyles.ButtonStyles(theme)['CTA']
                                      .props}
                                    style={StyleSheet.applyWidth(
                                      StyleSheet.compose(
                                        GlobalStyles.ButtonStyles(theme)['CTA']
                                          .style,
                                        { margin: 13 }
                                      ),
                                      dimensions.width
                                    )}
                                    title={'Change'}
                                  />
                                </View>
                              </View>
                            )}
                          </>
                        </>
                      );
                    }}
                    showsHorizontalScrollIndicator={true}
                    showsVerticalScrollIndicator={true}
                  />
                )}
              </>
              <>
                {selectedCardID ? null : (
                  <Pressable
                    onPress={() => {
                      try {
                        setShowCardDrawer(true);
                      } catch (err) {
                        console.error(err);
                      }
                    }}
                  >
                    {/* Header */}
                    <View
                      style={StyleSheet.applyWidth(
                        {
                          alignItems: 'center',
                          backgroundColor: palettes.App.Primary,
                          justifyContent: 'center',
                          paddingBottom: 8,
                          paddingLeft: 8,
                          paddingRight: 8,
                          paddingTop: 8,
                          width: '100%',
                        },
                        dimensions.width
                      )}
                    >
                      <Text
                        accessible={true}
                        selectable={false}
                        {...GlobalStyles.TextStyles(theme)['Text'].props}
                        style={StyleSheet.applyWidth(
                          StyleSheet.compose(
                            GlobalStyles.TextStyles(theme)['Text'].style,
                            {
                              color: palettes.App.Peoplebit_Salmon_Red,
                              textAlign: 'center',
                              textTransform: 'capitalize',
                            }
                          ),
                          dimensions.width
                        )}
                      >
                        {'No payment method.'}
                      </Text>
                      {/* Text 2 */}
                      <Text
                        accessible={true}
                        selectable={false}
                        {...GlobalStyles.TextStyles(theme)['Text'].props}
                        style={StyleSheet.applyWidth(
                          StyleSheet.compose(
                            GlobalStyles.TextStyles(theme)['Text'].style,
                            {
                              color: theme.colors.background.brand,
                              textAlign: 'center',
                              textTransform: 'capitalize',
                            }
                          ),
                          dimensions.width
                        )}
                      >
                        {'Please Select one.'}
                      </Text>
                    </View>
                  </Pressable>
                )}
              </>
            </View>
            {/* Total Amount */}
            <View
              style={StyleSheet.applyWidth(
                { marginBottom: 6, marginTop: 6 },
                dimensions.width
              )}
            >
              {/* Header */}
              <View
                style={StyleSheet.applyWidth(
                  { backgroundColor: palettes.App.Primary, width: '100%' },
                  dimensions.width
                )}
              >
                <Text
                  accessible={true}
                  selectable={false}
                  {...GlobalStyles.TextStyles(theme)['Text'].props}
                  style={StyleSheet.applyWidth(
                    StyleSheet.compose(
                      GlobalStyles.TextStyles(theme)['Text'].style,
                      {
                        color: theme.colors.background.brand,
                        fontFamily: 'Poppins_600SemiBold',
                        textAlign: 'center',
                      }
                    ),
                    dimensions.width
                  )}
                >
                  {'Check Out'}
                </Text>
              </View>
              {/* View 2 */}
              <View
                onLayout={event => {
                  try {
                    setTotals(Variables, cart_array);
                  } catch (err) {
                    console.error(err);
                  }
                }}
                style={StyleSheet.applyWidth(
                  {
                    borderLeftWidth: 1,
                    borderRightWidth: 1,
                    flexDirection: 'row',
                    gap: 8,
                  },
                  dimensions.width
                )}
              >
                <View
                  style={StyleSheet.applyWidth(
                    { alignItems: 'flex-end', gap: 5, width: '50%' },
                    dimensions.width
                  )}
                >
                  {/* RYD Fee */}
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
                    {'Your RYD'}
                  </Text>
                  {/* Incurance Fee */}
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
                    {'Insurance'}
                  </Text>
                  {/* Tax Fee */}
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
                    {'Tax'}
                  </Text>
                  {/* Discount */}
                  <>
                    {!useCoupon ? null : (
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
                        {'Discount'}
                      </Text>
                    )}
                  </>
                </View>
                {/* View 2 */}
                <View
                  style={StyleSheet.applyWidth(
                    { alignItems: 'flex-start', gap: 5, width: '50%' },
                    dimensions.width
                  )}
                >
                  {/* RYD Fee $ */}
                  <Text
                    accessible={true}
                    selectable={false}
                    {...GlobalStyles.TextStyles(theme)['Text'].props}
                    style={StyleSheet.applyWidth(
                      GlobalStyles.TextStyles(theme)['Text'].style,
                      dimensions.width
                    )}
                  >
                    {'$'}
                    {rydFeeTotal?.toFixed(2)}
                  </Text>
                  {/* Insurance Fee $ */}
                  <Text
                    accessible={true}
                    selectable={false}
                    {...GlobalStyles.TextStyles(theme)['Text'].props}
                    style={StyleSheet.applyWidth(
                      GlobalStyles.TextStyles(theme)['Text'].style,
                      dimensions.width
                    )}
                  >
                    {'$'}
                    {insuranceTotal?.toFixed(2)}
                  </Text>
                  {/* Tax Fee $ */}
                  <Text
                    accessible={true}
                    selectable={false}
                    {...GlobalStyles.TextStyles(theme)['Text'].props}
                    style={StyleSheet.applyWidth(
                      GlobalStyles.TextStyles(theme)['Text'].style,
                      dimensions.width
                    )}
                  >
                    {'$'}
                    {(
                      (rydFeeTotal + insuranceTotal) *
                      Constants['TAX_RAT']
                    )?.toFixed(2)}
                  </Text>
                  {/* Discount $ */}
                  <>
                    {!useCoupon ? null : (
                      <Text
                        accessible={true}
                        selectable={false}
                        {...GlobalStyles.TextStyles(theme)['Text'].props}
                        style={StyleSheet.applyWidth(
                          GlobalStyles.TextStyles(theme)['Text'].style,
                          dimensions.width
                        )}
                      >
                        {'-$'}
                        {discountPrice}
                      </Text>
                    )}
                  </>
                </View>
              </View>
              {/* View 3 */}
              <View
                style={StyleSheet.applyWidth(
                  { borderWidth: 1, flexDirection: 'row', gap: 8 },
                  dimensions.width
                )}
              >
                <View
                  style={StyleSheet.applyWidth(
                    {
                      alignItems: 'flex-end',
                      backgroundColor: palettes.App.Primary,
                      width: '50%',
                    },
                    dimensions.width
                  )}
                >
                  {/* total */}
                  <Text
                    accessible={true}
                    selectable={false}
                    {...GlobalStyles.TextStyles(theme)['Text'].props}
                    style={StyleSheet.applyWidth(
                      StyleSheet.compose(
                        GlobalStyles.TextStyles(theme)['Text'].style,
                        {
                          color: theme.colors.background.brand,
                          fontFamily: 'Poppins_700Bold',
                        }
                      ),
                      dimensions.width
                    )}
                  >
                    {'Total'}
                  </Text>
                </View>
                {/* View 2 */}
                <View
                  style={StyleSheet.applyWidth(
                    { width: '50%' },
                    dimensions.width
                  )}
                >
                  {/* total $ */}
                  <Text
                    accessible={true}
                    selectable={false}
                    {...GlobalStyles.TextStyles(theme)['Text'].props}
                    style={StyleSheet.applyWidth(
                      StyleSheet.compose(
                        GlobalStyles.TextStyles(theme)['Text'].style,
                        { fontFamily: 'Poppins_700Bold' }
                      ),
                      dimensions.width
                    )}
                  >
                    {'$'}
                    {getGrossTotal(Variables)}
                  </Text>
                </View>
              </View>
            </View>
            {/* Summary */}
            <View>
              {/* Row */}
              <View
                style={StyleSheet.applyWidth(
                  {
                    alignItems: 'center',
                    flexDirection: 'row',
                    justifyContent: 'flex-start',
                  },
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
                  color={palettes.App.Primary}
                  status={checkboxValue}
                  uncheckedColor={palettes.App.Primary}
                />
                {/* value */}
                <Text
                  accessible={true}
                  selectable={false}
                  {...GlobalStyles.TextStyles(theme)['Text'].props}
                  style={StyleSheet.applyWidth(
                    StyleSheet.compose(
                      GlobalStyles.TextStyles(theme)['Text'].style,
                      { fontFamily: 'Poppins_500Medium', fontSize: 14 }
                    ),
                    dimensions.width
                  )}
                >
                  {
                    ' I authorize service provider to store my credit card information on file for future transactions on my account.'
                  }
                </Text>
              </View>
            </View>
            {/* Action */}
            <View
              style={StyleSheet.applyWidth(
                {
                  alignItems: 'center',
                  flexDirection: 'row',
                  justifyContent: 'space-between',
                  paddingBottom: '2%',
                  paddingLeft: '5%',
                  paddingRight: '5%',
                  paddingTop: '2%',
                },
                dimensions.width
              )}
            >
              {/* Cancel */}
              <Button
                accessible={true}
                iconPosition={'left'}
                onPress={() => {
                  console.log('Cancel ON_PRESS Start');
                  let error = null;
                  try {
                    console.log('Start ON_PRESS:0 NAVIGATE');
                    /* hidden 'Navigate' action */ console.log(
                      'Complete ON_PRESS:0 NAVIGATE'
                    );
                    console.log('Start ON_PRESS:1 SET_VARIABLE');
                    setIsCheckOut(false);
                    console.log('Complete ON_PRESS:1 SET_VARIABLE');
                  } catch (err) {
                    console.error(err);
                    error = err.message ?? err;
                  }
                  console.log(
                    'Cancel ON_PRESS Complete',
                    error ? { error } : 'no error'
                  );
                }}
                {...GlobalStyles.ButtonStyles(theme)['Button'].props}
                style={StyleSheet.applyWidth(
                  StyleSheet.compose(
                    GlobalStyles.ButtonStyles(theme)['Button'].style,
                    {
                      backgroundColor: 'rgba(0, 0, 0, 0)',
                      borderRadius: 0,
                      borderWidth: 1,
                      color: theme.colors.background.danger,
                    }
                  ),
                  dimensions.width
                )}
                title={'Cancel'}
              />
              {/* Authorize */}
              <Button
                accessible={true}
                iconPosition={'left'}
                onPress={() => {
                  const handler = async () => {
                    console.log('Authorize ON_PRESS Start');
                    let error = null;
                    try {
                      console.log('Start ON_PRESS:0 NAVIGATE');
                      /* hidden 'Navigate' action */ console.log(
                        'Complete ON_PRESS:0 NAVIGATE'
                      );
                      console.log('Start ON_PRESS:1 CONDITIONAL_STOP');
                      /* hidden 'Conditional Stop' action */ console.log(
                        'Complete ON_PRESS:1 CONDITIONAL_STOP'
                      );
                      console.log('Start ON_PRESS:2 CUSTOM_FUNCTION');
                      const allSet = isRidersSet();
                      console.log('Complete ON_PRESS:2 CUSTOM_FUNCTION', {
                        allSet,
                      });
                      console.log('Start ON_PRESS:3 IF');
                      if (allSet) {
                        setIsSaving(true);
                        const assignRes = (
                          await eRYDXanoAssignRiderPOST.mutateAsync({
                            durationHour:
                              props.route?.params?.duration ??
                              defaultProps.duration,
                            modelArr: processBeforeApiCall(Variables, vehicles),
                            source_id: 'pm-' + selectedCardID,
                          })
                        )?.json;
                        setIsSaving(false);
                        console.log(assignRes, 'the res');
                        if (
                          (() => {
                            const e = assignRes?.code;
                            console.log(e);
                            return e;
                          })()
                        ) {
                          showBasicFlashMessage(
                            assignRes?.code,
                            'error',
                            undefined,
                            undefined,
                            undefined,
                            true
                          );
                        } else {
                          setGlobalVariableValue({
                            key: 'RESET_REQUIRED',
                            value: true,
                          });
                          if (
                            (() => {
                              const e = Constants['IS_ONE_TIME_LOGIN'];
                              console.log(e);
                              return e;
                            })()
                          ) {
                            setGlobalVariableValue({
                              key: 'ZRYD_AUTH_TOKEN',
                              value: null,
                            });
                            navigation.navigate('LoginScreen');
                          } else {
                            console.log(Constants['IS_ONE_TIME_LOGIN']);
                            navigation.navigate('BottomTabNavigator', {
                              screen: 'CustomerRyd',
                              params: { screen: 'CustomerRYDScreen' },
                            });
                          }

                          setIsCheckOut(false);
                        }
                      } else {
                        showBasicFlashMessage(
                          'Please set all the riders!',
                          'warning',
                          4000,
                          undefined,
                          undefined,
                          true
                        );
                      }
                      console.log('Complete ON_PRESS:3 IF');
                    } catch (err) {
                      console.error(err);
                      error = err.message ?? err;
                    }
                    console.log(
                      'Authorize ON_PRESS Complete',
                      error ? { error } : 'no error'
                    );
                  };
                  handler();
                }}
                {...GlobalStyles.ButtonStyles(theme)['Button'].props}
                disabled={
                  checkboxValue ? (selectedCardID ? false : true) : true
                }
                loading={isSaving}
                style={StyleSheet.applyWidth(
                  StyleSheet.compose(
                    GlobalStyles.ButtonStyles(theme)['Button'].style,
                    { borderRadius: 0 }
                  ),
                  dimensions.width
                )}
                title={'Authorize'}
              />
            </View>
          </View>
          {/* Choose card */}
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
                  StyleSheet.compose(
                    GlobalStyles.BottomSheetStyles(theme)['Bottom Sheet'].style,
                    { zIndex: 100 }
                  ),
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
                      {'Your saved cards.'}
                    </Text>
                    <View
                      style={StyleSheet.applyWidth(
                        { width: 32 },
                        dimensions.width
                      )}
                    />
                  </View>
                  {/* Add card */}
                  <Button
                    accessible={true}
                    iconPosition={'left'}
                    onPress={() => {
                      try {
                        setIsCheckOut(false);
                        setShowCardDrawer(false);
                        navigation.navigate('AddPaymentMethodScreen');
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
                          setCardsInfo(fetchData);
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
                        return (
                          <>
                            {/* Empty */}
                            <View
                              style={StyleSheet.applyWidth(
                                {
                                  alignItems: 'center',
                                  flex: 1,
                                  gap: 12,
                                  justifyContent: 'center',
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
                                  GlobalStyles.TextStyles(theme)['Text'].style,
                                  dimensions.width
                                )}
                              >
                                {
                                  "You don't have any payment method! Please add a card and try again."
                                }
                              </Text>
                            </View>
                          </>
                        );
                      }

                      return (
                        <>
                          {/* Cards List */}
                          <SimpleStyleFlatList
                            data={fetchData}
                            horizontal={false}
                            inverted={false}
                            keyExtractor={(cardsListData, index) => index}
                            keyboardShouldPersistTaps={'never'}
                            listKey={'On839bQI'}
                            nestedScrollEnabled={false}
                            numColumns={1}
                            onEndReachedThreshold={0.5}
                            renderItem={({ item, index }) => {
                              const cardsListData = item;
                              return (
                                <Pressable
                                  onPress={() => {
                                    try {
                                      /* hidden 'Set Variable' action */
                                      /* hidden 'API Request' action */
                                      /* hidden 'Wait' action */
                                      /* hidden 'If/Else' action */
                                      /* hidden 'Set Variable' action */
                                      setSelectedCardID(cardsListData?.id);
                                      setShowCardDrawer(false);
                                      /* hidden 'Set Variable' action */
                                    } catch (err) {
                                      console.error(err);
                                    }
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
                                        paddingBottom: 6,
                                      },
                                      dimensions.width
                                    )}
                                  >
                                    {/* Header */}
                                    <View
                                      style={StyleSheet.applyWidth(
                                        {
                                          alignItems: 'center',
                                          backgroundColor: palettes.App.Primary,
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
                                        {...GlobalStyles.TextStyles(theme)[
                                          'Text'
                                        ].props}
                                        ellipsizeMode={'tail'}
                                        style={StyleSheet.applyWidth(
                                          StyleSheet.compose(
                                            GlobalStyles.TextStyles(theme)[
                                              'Text'
                                            ].style,
                                            {
                                              color:
                                                theme.colors.background.brand,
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
                                        {...GlobalStyles.TextStyles(theme)[
                                          'Text'
                                        ].props}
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
                                      <>
                                        {!(
                                          cardsListData?.id === selectedCardID
                                        ) ? null : (
                                          <Icon
                                            size={24}
                                            color={theme.colors.text.strong}
                                            name={'FontAwesome/check-circle'}
                                          />
                                        )}
                                      </>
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
                          {/* Empty 2 */}
                          <>
                            {fetchData?.length ? null : (
                              <View
                                style={StyleSheet.applyWidth(
                                  {
                                    alignItems: 'center',
                                    flex: 1,
                                    gap: 12,
                                    justifyContent: 'center',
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
                                  {
                                    "You don't have any payment method! Please add a card."
                                  }
                                </Text>
                              </View>
                            )}
                          </>
                        </>
                      );
                    }}
                  </ERYDXanoApi.FetchGetUserCardsGET>
                </View>
              </BottomSheet>
            )}
          </>
          {/* View 2 */}
          <>
            {!isCheckingTheCards ? null : (
              <View
                style={StyleSheet.applyWidth(
                  {
                    alignItems: 'center',
                    backgroundColor: theme.colors.background.brand,
                    height: '100%',
                    justifyContent: 'center',
                    position: 'absolute',
                    width: '100%',
                  },
                  dimensions.width
                )}
              >
                <>
                  {cardStatement ? null : (
                    <View>
                      <LargeActivityModalBlock />
                      <Text
                        accessible={true}
                        selectable={false}
                        {...GlobalStyles.TextStyles(theme)['Text'].props}
                        style={StyleSheet.applyWidth(
                          StyleSheet.compose(
                            GlobalStyles.TextStyles(theme)['Text'].style,
                            {
                              fontFamily: 'Poppins_700Bold',
                              paddingTop: '70%',
                              textAlign: 'center',
                              textTransform: 'uppercase',
                            }
                          ),
                          dimensions.width
                        )}
                      >
                        {'Checking the Card Statement.'}
                      </Text>
                    </View>
                  )}
                </>
                {/* View 2 */}
                <>
                  {!cardStatement ? null : (
                    <View>
                      <Text
                        accessible={true}
                        selectable={false}
                        {...GlobalStyles.TextStyles(theme)['Text'].props}
                        style={StyleSheet.applyWidth(
                          StyleSheet.compose(
                            GlobalStyles.TextStyles(theme)['Text'].style,
                            { fontFamily: 'Poppins_700Bold' }
                          ),
                          dimensions.width
                        )}
                      >
                        {cardStatement}
                      </Text>
                    </View>
                  )}
                </>
              </View>
            )}
          </>
        </Modal>
      </View>
    </ScreenContainer>
  );
};

export default withTheme(CustomerAssignRYDerScreen);

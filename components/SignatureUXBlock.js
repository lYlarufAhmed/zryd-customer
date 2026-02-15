import React from 'react';
import { Link, withTheme } from '@draftbit/ui';
import { Image, View } from 'react-native';
import * as GlobalStyles from '../GlobalStyles.js';
import * as GlobalVariables from '../config/GlobalVariableContext';
import * as CustomCode from '../custom-files/CustomCode';
import palettes from '../themes/palettes';
import Breakpoints from '../utils/Breakpoints';
import * as StyleSheet from '../utils/StyleSheet';
import imageSource from '../utils/imageSource';
import useWindowDimensions from '../utils/useWindowDimensions';

const defaultProps = { togglePad: () => {} };

const SignatureUXBlock = props => {
  const { theme } = props;
  const dimensions = useWindowDimensions();
  const Constants = GlobalVariables.useValues();
  const Variables = Constants;
  const [riderSigBase, setRiderSigBase] = React.useState('');
  const checkPrefilRiderSignature = riderId => {
    const selectedRider = existingRiders.find(item => item.id == riderId);
    setRiderHasSignature(
      selectedRider?.is_customer || !!selectedRider?.signature?.url
    );
  };

  const constructSelectedRiderId = () => {
    const riderIds = vehicles.map(item => item?.rider?.id || 'null');
    console.log('selected riders', riderIds);

    // setSelectedRiderIds(riderIds)

    setRiderOptions(prev =>
      prev.length
        ? prev.filter(item => !riderIds.includes(item.value))
        : prepareRiderOptions(existingRiders)
    );
  };

  const createVehicleArr = (Variables, obj, duration, insCount) => {
    let arr = [];
    let total = 0;
    let addedIns = 0;
    Object.entries(obj).map(([model_id, cartObj]) => {
      const tempModels = new Array(cartObj.count).fill({
        model_id,
        image: cartObj.image,
        rent: cartObj.rent,
        seats: cartObj.seats,
      });

      arr = [
        ...arr,
        ...tempModels.map((item, index) => {
          total += item.rent * duration;
          return {
            ...item,
            id: `m${model_id}-i${index}`,
            takingInsurance: addedIns < insCount ? true : false,
          };
        }),
      ];

      if (addedIns < insCount) addedIns++;
    });
    // setSubTotal(total)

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

  const getRiderName = riderId => {
    console.log(
      riderOptions,
      riderOptions.find(item => item.value == riderId)?.label
    );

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
        setPassSigBase(sig);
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
    return vehicles.length == 1 || vehicles.every(item => item?.rider?.id);
  };

  const isValidForm = () => {
    // return true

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

    if (
      (!prefiledRiderId &&
        (!phoneInput ||
          !fnameInput ||
          !lnameInput ||
          !emailInput ||
          !riderSigBase)) ||
      (onBehalf && (!guardianFName || !guardianLName)) ||
      (hasPassenger && (!passengerLName || !passengerFName || !passSigBase)) ||
      (prefiledRiderId && !riderHasSignature && !riderSigBase)
    ) {
      setFormErr('All the required field should be filled out!');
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

  const prepareRiderOptions = riders => {
    // console.log('preparing options selected rider ids', riders)
    // setRiderOptions(

    return (
      riders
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
    );
    // )
  };

  const processBeforeApiCall = (Variables, arr) => {
    // console.log('before processing', arr)
    return arr.map(item => ({
      model_id: item.model_id,
      cost: Math.round(
        item.rent * (props.route?.params?.duration ?? 0.5) * 100
      ), // convert in cent
      rider_id: item.rider?.id || Variables.ONBOARDING_USER?.profile?.rider_id,
      passenger_id: item.passenger?.id,
      insurance: Variables.INSURANCE_PER_UNIT * 100,
    }));
  };

  const setRider = (modelId, riderId, riderName) => {
    console.log('setting rider', modelId, riderId, riderName);
    // modelId is index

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
  };

  const showAddPeopleButton = item => {
    return item.seats > 1 && !item.updated;
  };

  const updateVehicleObj = (field, value, index) => {
    setVehicles(prev =>
      prev.map(item =>
        item.id === index ? { ...item, [field]: value, updated: true } : item
      )
    );
  };

  return (
    <View
      onLayout={event => {
        try {
          props.togglePad?.();
        } catch (err) {
          console.error(err);
        }
      }}
      style={StyleSheet.applyWidth({ padding: 4 }, dimensions.width)}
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
        selectable={false}
        {...GlobalStyles.LinkStyles(theme)['Link'].props}
        style={StyleSheet.applyWidth(
          StyleSheet.compose(GlobalStyles.LinkStyles(theme)['Link'].style, {
            color: theme.colors.text.strong,
            textDecorationLine: 'underline',
          }),
          dimensions.width
        )}
        title={'Sign Weaver*'}
      />
    </View>
  );
};

export default withTheme(SignatureUXBlock);

import React from 'react';
import { Button, Divider, withTheme } from '@draftbit/ui';
import { FlatList, Image, Text, View } from 'react-native';
import * as GlobalStyles from '../GlobalStyles.js';
import * as GlobalVariables from '../config/GlobalVariableContext';
import * as CustomCode from '../custom-files/CustomCode';
import palettes from '../themes/palettes';
import Breakpoints from '../utils/Breakpoints';
import * as StyleSheet from '../utils/StyleSheet';
import imageSource from '../utils/imageSource';
import useWindowDimensions from '../utils/useWindowDimensions';

const VehicleListBlock = props => {
  const { theme } = props;
  const dimensions = useWindowDimensions();
  const Constants = GlobalVariables.useValues();
  const Variables = Constants;
  const [lnameInput, setLnameInput] = React.useState('');
  const [vehicles, setVehicles] = React.useState([]);
  const canAddPeople = item => {
    if (!item) return;

    const { rider, passenger } = item;

    console.log('adding people ', !rider?.id || !passenger?.id);

    return !rider?.id || !passenger?.id;
  };

  const createVehicleArr = (Variables, obj) => {
    let arr = [];

    Object.entries(obj).map(([model_id, cartObj]) => {
      const tempModels = new Array(cartObj.count).fill({
        model_id,
        image: cartObj.image,
        rent: cartObj.rent,
        seats: cartObj.seats,
      });

      arr = [
        ...arr,
        ...tempModels.map((item, index) => ({
          ...item,
          id: `m${model_id}-i${index}`,
        })),
      ];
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
      riderOptions.find(item => item.value == riderId)?.label
    );

    return (
      riderOptions?.length &&
      riderOptions.find(item => item.value == riderId)?.label
    );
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
      (canCarryPass && (!passengerLName || !passengerFName || !passSigBase))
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
    // console.log('preparing options selected rider ids', selectedRiderIds)
    setRiderOptions(
      riders
        // .filter(item => !selectedRiderIds.includes(item.id))
        .map(item => {
          // console.log('each item id', item.id)
          return {
            label: item.is_customer
              ? 'Me'
              : `${item.first_name} ${item.last_name}`, // Variables?.ONBOARDING_USER?.profile?.id == item.id ? 'Me' : item.Name,
            value: item.id,
          };
        })
    );
  };

  const processBeforeApiCall = arr => {
    // console.log('before processing', arr)
    return arr.map(item => ({
      model_id: item.model_id,
      cost: Math.round(
        item.rent * (props.route?.params?.duration ?? 0.5) * 100
      ), // convert in cent
      rider_id: item.rider?.id,
      passenger_id: item.passenger?.id,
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

  const updateVehicleObj = (field, value, index) => {
    setVehicles(prev =>
      prev.map(item =>
        item.id === index ? { ...item, [field]: value, updated: true } : item
      )
    );
  };

  return (
    <FlatList
      data={(() => {
        const e = vehicles;
        console.log(e);
        return e;
      })()}
      horizontal={false}
      inverted={false}
      keyExtractor={(vehiclesData, index) => vehiclesData?.id}
      keyboardShouldPersistTaps={'never'}
      listKey={'LaR0eEQm'}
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
                  {...GlobalStyles.DividerStyles(theme)['Divider'].props}
                  color={theme.colors.text.strong}
                  style={StyleSheet.applyWidth(
                    StyleSheet.compose(
                      GlobalStyles.DividerStyles(theme)['Divider'].style,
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
                  alignItems: 'center',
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
              <View>
                {/* Rider */}
                <>
                  {!vehiclesData?.rider ? null : (
                    <Text
                      accessible={true}
                      selectable={false}
                      {...GlobalStyles.TextStyles(theme)['Text'].props}
                      style={StyleSheet.applyWidth(
                        GlobalStyles.TextStyles(theme)['Text'].style,
                        dimensions.width
                      )}
                    >
                      {'Rider: '}
                      {vehiclesData?.rider?.first_name}{' '}
                      {vehiclesData?.rider?.last_name}
                    </Text>
                  )}
                </>
                {/* Passenger */}
                <>
                  {!vehiclesData?.passenger ? null : (
                    <Text
                      accessible={true}
                      selectable={false}
                      {...GlobalStyles.TextStyles(theme)['Text'].props}
                      style={StyleSheet.applyWidth(
                        GlobalStyles.TextStyles(theme)['Text'].style,
                        dimensions.width
                      )}
                    >
                      {'Passenger:'}
                      {vehiclesData?.passenger?.first_name}{' '}
                      {vehiclesData?.passenger?.last_name}
                    </Text>
                  )}
                </>
              </View>
              {/* Add Rider */}
              <>
                {vehiclesData?.updated ? null : (
                  <Button
                    accessible={true}
                    iconPosition={'left'}
                    onPress={() => {
                      try {
                        setLnameInput('');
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
                          borderRadius: 0,
                        }
                      ),
                      dimensions.width
                    )}
                    title={'Add People'}
                  />
                )}
              </>
            </View>
          </>
        );
      }}
      showsHorizontalScrollIndicator={false}
      showsVerticalScrollIndicator={false}
    />
  );
};

export default withTheme(VehicleListBlock);

import React from 'react';
import { IconButton, withTheme } from '@draftbit/ui';
import { Alert, Text, View } from 'react-native';
import * as GlobalStyles from '../GlobalStyles.js';
import * as GlobalVariables from '../config/GlobalVariableContext';
import * as CustomCode from '../custom-files/CustomCode';
import * as DBCoreModules from '../custom-files/DBCoreModules';
import palettes from '../themes/palettes';
import Breakpoints from '../utils/Breakpoints';
import * as StyleSheet from '../utils/StyleSheet';
import useWindowDimensions from '../utils/useWindowDimensions';

const ScanQrContainerBlock = props => {
  const { theme } = props;
  const dimensions = useWindowDimensions();
  const Constants = GlobalVariables.useValues();
  const Variables = Constants;
  const handleScanner = async (Variables, payload) => {
    if (scanErr) return;
    const { type, data } = payload;
    // setScanned(data == scanResult);

    if (isProcessing || data == scanResult) return;
    console.log('payload ', payload);

    // console.log('handling bar code scan payload ', type, data)

    const callDissociate = async (status, data) => {
      try {
        setScanning(false);

        const updatedRentalVehicle = (
          await eRYDXanoReturnVehiclePUT.mutateAsync({
            sku: data,
            unit_status: status,
          })
        )?.json?.json;
        setScanResult(null);

        console.log('dissociating vehicle res ', updatedRentalVehicle);
        Alert.alert('Success');
        setIsProcessing(false);
      } catch (err) {
        console.error('error in dissociate vehicle ', err.message);
        Alert.alert('Failed!', err.message, [
          {
            text: 'OK',
            onPress: () => {
              setScanResult(null);
              setScanErr(false);
            },
          },
        ]);
      }
    };

    try {
      setScanErr(false);

      switch (scanContext) {
        case Variables.ENUM_DISSOCIATE_VEHICLE: {
          setIsProcessing(true);

          Alert.alert('eRyd', `Dissociate Vehicle: ${data}`, [
            {
              text: 'Cancel',
              onPress: () => {
                setScanResult(null);
              },
            },
            {
              text: 'OK',
              onPress: async () => {
                //   setScanned(false);

                // let status = 'ready_for_rent'
                Alert.alert('Status Check', 'Set the vehice status', [
                  {
                    text: 'Inventory',
                    onPress: async () => {
                      await callDissociate('ready_for_rent', data);
                    },
                  },
                  {
                    text: 'Maintanence',
                    onPress: async () => {
                      await callDissociate('in_maintenance', data);
                    },
                  },
                ]);
              },
            },
          ]);
          break;
        }

        case Variables.ENUM_ASSIGN_VEHICLE_TO_LOCATION: {
          Alert.alert('eRyd', `Assign Vehicle: ${data}`, [
            {
              text: 'Cancel',
              onPress: () => {
                setScanResult(null);
              },
            },
            {
              text: 'OK',
              onPress: async () => {
                //   setScanned(false);

                try {
                  setScanning(false);
                  const updatedLocation =
                    await eRYDXanoUpdateVehicleLocationPUT.mutateAsync({
                      sku: data,
                    })?.json;
                  setScanResult(null);

                  console.log('assign vehicle res ', updatedLocation);
                } catch (err) {
                  console.error('error in assiging vehicle ', err.message);
                  lert.alert('Failed!', err.message, [
                    {
                      text: 'OK',
                      onPress: () => {
                        setScanResult(null);
                        setScanErr(false);
                      },
                    },
                  ]);
                }
              },
            },
          ]);
          break;
        }
      }
      setScanResult(data);
    } catch (err) {
      setScanErr(true);
      console.error(err);
      Alert.alert('Failed', err.message);
    }
  };
  const eRYDXanoReturnVehiclePUT =
    DBCoreModules.ERYDXanoApi.useReturnVehiclePUT();
  const eRYDXanoUpdateVehicleLocationPUT =
    DBCoreModules.ERYDXanoApi.useUpdateVehicleLocationPUT();

  return (
    <View
      style={StyleSheet.applyWidth(
        { alignItems: 'center', justifyContent: 'center', paddingTop: '2%' },
        dimensions.width
      )}
    >
      <IconButton
        color={theme.colors.text.medium}
        icon={'MaterialCommunityIcons/qrcode-scan'}
        size={180}
      />
      <Text
        accessible={true}
        selectable={false}
        {...GlobalStyles.TextStyles(theme)['Text'].props}
        style={StyleSheet.applyWidth(
          StyleSheet.compose(GlobalStyles.TextStyles(theme)['Text'].style, {
            margin: 4,
          }),
          dimensions.width
        )}
      >
        {'+ Scan to add a vehicle'}
      </Text>
    </View>
  );
};

export default withTheme(ScanQrContainerBlock);

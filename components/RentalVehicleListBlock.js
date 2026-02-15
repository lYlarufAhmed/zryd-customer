import React from 'react';
import { Button, Divider, SimpleStyleFlatList, withTheme } from '@draftbit/ui';
import { useIsFocused } from '@react-navigation/native';
import { ActivityIndicator, Alert, Image, Text, View } from 'react-native';
import { Fetch } from 'react-request';
import * as GlobalStyles from '../GlobalStyles.js';
import * as ERYDXanoApi from '../apis/ERYDXanoApi.js';
import * as GlobalVariables from '../config/GlobalVariableContext';
import * as CustomCode from '../custom-files/CustomCode';
import formatTS from '../global-functions/formatTS';
import palettes from '../themes/palettes';
import Breakpoints from '../utils/Breakpoints';
import * as StyleSheet from '../utils/StyleSheet';
import imageSource from '../utils/imageSource';
import useWindowDimensions from '../utils/useWindowDimensions';

const defaultProps = { listData: '' };

const RentalVehicleListBlock = props => {
  const { theme } = props;
  const dimensions = useWindowDimensions();
  const Constants = GlobalVariables.useValues();
  const Variables = Constants;
  const handleBarCodeScanner = async (Variables, payload) => {
    // console.log('payload ', payload, scanResult, scanContext)

    if (scanErr) return;
    const { type, data } = payload;
    // setScanned(data == scanResult);

    if (data == scanResult) return;
    // console.log('payload ', payload)

    // console.log('handling bar code scan payload ', type, data)

    try {
      setScanErr(false);
      switch (scanContext) {
        case Variables.ENUM_ASSIGN_VEHICLE_TO_RIDER: {
          Alert.alert('ASSIGN', `Assign Vehicle: ${data}`, [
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

                  const updatedRentalVehicle =
                    await eRYDXanoAssignRentalVehiclePUT.mutateAsync({
                      sku: data,
                      vehicle_rental_id: attachingVehicle?.id,
                    })?.json;
                  setScanResult(null);
                  Alert.alert('Success');
                  console.log('assign vehicle res ', updatedRentalVehicle);
                } catch (err) {
                  setScanResult(null);
                  console.error('error in assiging vehicle ', err.message);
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
              },
            },
          ]);
          break;
        }
        case Variables.ENUM_FETCH_RIDE_DETAILS: {
          const orderId = JSON.parse(data)?.id;
          if (orderId) {
            Alert.alert('CHECKOUT', `Checkout Order: ${orderId}`, [
              {
                text: 'Cancel',
                onPress: () => {
                  setScanResult(null);
                },
              },
              {
                text: 'OK',
                onPress: () => {
                  //   setScanned(false);

                  try {
                    setOrderId(orderId);
                    // setScanContext(Variables.ENUM_ASSIGN_VEHICLE_TO_RIDER)
                    setScanResult(null);
                  } catch (err) {
                    console.error(err);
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
                },
              },
            ]);
          } else {
            Alert.alert('ERROR', `Invalid QR code.`, [
              {
                text: 'OK',
                onPress: () => {
                  setScanResult(null);
                  setScanErr(false);
                },
              },
            ]);
          }
          break;
        }

        case Variables.ENUM_DISSOCIATE_VEHICLE: {
          Alert.alert('RETURN', `Return Vehicle: ${data}`, [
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

                  const updatedRentalVehicle = (
                    await eRYDXanoReturnVehiclePUT.mutateAsync({ sku: data })
                  )?.json?.json;
                  setScanResult(null);
                  Alert.alert('Success');
                  console.log(
                    'dissociating vehicle res ',
                    updatedRentalVehicle
                  );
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
      Alert.alert('Failed', err.message, [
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
  const eRYDXanoAssignRentalVehiclePUT =
    ERYDXanoApi.useAssignRentalVehiclePUT();

  const eRYDXanoReturnVehiclePUT = ERYDXanoApi.useReturnVehiclePUT();

  return (
    <SimpleStyleFlatList
      data={props.listData ?? defaultProps.listData}
      horizontal={false}
      inverted={false}
      keyExtractor={(vehicleListData, index) => vehicleListData?.id}
      keyboardShouldPersistTaps={'never'}
      listKey={'UoQBPkzu'}
      nestedScrollEnabled={false}
      numColumns={1}
      onEndReachedThreshold={0.5}
      renderItem={({ item, index }) => {
        const vehicleListData = item;
        return (
          <>
            <>
              {!vehicleListData?.index ? null : (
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
                source={imageSource(`${vehicleListData?._model?.image?.url}`)}
                style={StyleSheet.applyWidth(
                  GlobalStyles.ImageStyles(theme)['Image'].style,
                  dimensions.width
                )}
              />
              <View
                style={StyleSheet.applyWidth(
                  {
                    alignItems: 'stretch',
                    flex: 1,
                    justifyContent: 'center',
                    marginLeft: '4%',
                  },
                  dimensions.width
                )}
              >
                {/* People */}
                <View
                  style={StyleSheet.applyWidth(
                    { flexDirection: 'column', margin: 3 },
                    dimensions.width
                  )}
                >
                  <View>
                    {/* Rider */}
                    <Text
                      accessible={true}
                      selectable={false}
                      {...GlobalStyles.TextStyles(theme)['Text'].props}
                      ellipsizeMode={'tail'}
                      numberOfLines={1}
                      style={StyleSheet.applyWidth(
                        StyleSheet.compose(
                          GlobalStyles.TextStyles(theme)['Text'].style,
                          {
                            fontFamily: 'Poppins_600SemiBold',
                            textTransform: 'capitalize',
                          }
                        ),
                        dimensions.width
                      )}
                    >
                      {vehicleListData?._rider?.first_name}{' '}
                      {vehicleListData?._rider?.last_name}
                    </Text>
                  </View>
                  {/* View 2 */}
                  <>
                    {!vehicleListData?._passenger ? null : (
                      <View>
                        <Text
                          accessible={true}
                          selectable={false}
                          {...GlobalStyles.TextStyles(theme)['Tab_Menu'].props}
                          style={StyleSheet.applyWidth(
                            GlobalStyles.TextStyles(theme)['Tab_Menu'].style,
                            dimensions.width
                          )}
                        >
                          {'with '}
                          {vehicleListData?._passenger?.first_name}{' '}
                          {vehicleListData?._passenger?.last_name}
                        </Text>
                      </View>
                    )}
                  </>
                </View>
                {/* TimeStamp */}
                <View
                  style={StyleSheet.applyWidth(
                    { flex: 1, flexDirection: 'column', margin: 3 },
                    dimensions.width
                  )}
                >
                  {/* Started */}
                  <>
                    {!vehicleListData?.started_at ? null : (
                      <Text
                        accessible={true}
                        selectable={false}
                        {...GlobalStyles.TextStyles(theme)['Text'].props}
                        style={StyleSheet.applyWidth(
                          GlobalStyles.TextStyles(theme)['Text'].style,
                          dimensions.width
                        )}
                      >
                        {'Started At: '}
                        {formatTS(vehicleListData?.started_at, 'MMM d yy H:mm')}
                      </Text>
                    )}
                  </>
                  {/* Ending */}
                  <>
                    {!vehicleListData?.ends_at ? null : (
                      <Text
                        accessible={true}
                        selectable={false}
                        {...GlobalStyles.TextStyles(theme)['Text'].props}
                        style={StyleSheet.applyWidth(
                          GlobalStyles.TextStyles(theme)['Text'].style,
                          dimensions.width
                        )}
                      >
                        {'Ending At: '}
                        {formatTS(vehicleListData?.ends_at, 'MMM d yy H:mm')}
                      </Text>
                    )}
                  </>
                  {/* Ended */}
                  <>
                    {!vehicleListData?.ended_at ? null : (
                      <Text
                        accessible={true}
                        selectable={false}
                        {...GlobalStyles.TextStyles(theme)['Text'].props}
                        style={StyleSheet.applyWidth(
                          GlobalStyles.TextStyles(theme)['Text'].style,
                          dimensions.width
                        )}
                      >
                        {'Ended At: '}
                        {formatTS(vehicleListData?.ended_at, 'MMM d yy H:mm')}
                      </Text>
                    )}
                  </>
                </View>
                {/* Attach Vehicle */}
                <>
                  {vehicleListData?.started_at ? null : (
                    <Button
                      accessible={true}
                      iconPosition={'left'}
                      {...GlobalStyles.ButtonStyles(theme)['CTA'].props}
                      style={StyleSheet.applyWidth(
                        StyleSheet.compose(
                          GlobalStyles.ButtonStyles(theme)['CTA'].style,
                          { borderRadius: 6, margin: 8 }
                        ),
                        dimensions.width
                      )}
                      title={'Attach Vehicle'}
                    />
                  )}
                </>
                {/* Detach Vehicle */}
                <>
                  {!(
                    !vehicleListData?.ended_at && vehicleListData?.ends_at
                  ) ? null : (
                    <Button
                      accessible={true}
                      iconPosition={'left'}
                      {...GlobalStyles.ButtonStyles(theme)['CTA'].props}
                      style={StyleSheet.applyWidth(
                        StyleSheet.compose(
                          GlobalStyles.ButtonStyles(theme)['CTA'].style,
                          { borderRadius: 6, margin: 8 }
                        ),
                        dimensions.width
                      )}
                      title={'Detach Vehicle'}
                    />
                  )}
                </>
              </View>
            </View>
          </>
        );
      }}
      showsHorizontalScrollIndicator={false}
      showsVerticalScrollIndicator={false}
      style={StyleSheet.applyWidth({ margin: '8%' }, dimensions.width)}
    />
  );
};

export default withTheme(RentalVehicleListBlock);

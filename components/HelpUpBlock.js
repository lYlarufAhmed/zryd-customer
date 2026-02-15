import React from 'react';
import { Button, TextInput, withTheme } from '@draftbit/ui';
import { BlurView } from 'expo-blur';
import { Modal, Text, View } from 'react-native';
import * as GlobalStyles from '../GlobalStyles.js';
import * as GlobalVariables from '../config/GlobalVariableContext';
import * as CustomCode from '../custom-files/CustomCode';
import palettes from '../themes/palettes';
import Breakpoints from '../utils/Breakpoints';
import * as StyleSheet from '../utils/StyleSheet';
import useWindowDimensions from '../utils/useWindowDimensions';

const HelpUpBlock = props => {
  const { theme } = props;
  const dimensions = useWindowDimensions();
  const Constants = GlobalVariables.useValues();
  const Variables = Constants;
  const [cartActionMode, setCartActionMode] = React.useState('');
  const [insuranceCount, setInsuranceCount] = React.useState(0);
  const [isChecked, setIsChecked] = React.useState(false);
  const [showConfirmModal, setShowConfirmModal] = React.useState(false);
  const [tempID, setTempID] = React.useState(0);
  const [textAreaValue, setTextAreaValue] = React.useState('');
  const [textInputValue, setTextInputValue] = React.useState('');
  const addChoseField = riders => {
    return riders.map(rider => {
      rider.chose = existingRiderId.includes(rider.id);
      // console.log("updated rider "  , rider  )
      return rider;
    });
  };

  const dl_requireLogicToDisplay = obj => {
    if (!obj.is_adult) {
      if (existingRiderId.includes(obj.parent_id)) {
        return true;
      }
      return false;
    }
    return true;
  };

  const extractRiderIds = vehicles => {
    const riderIds = [];

    vehicles.forEach(vehicle => {
      if (vehicle.rider && vehicle.rider.id) {
        riderIds.push(vehicle.rider.id);
      }
      if (vehicle.rider2 && vehicle.rider2.id) {
        riderIds.push(vehicle.rider2.id);
      }
    });

    return riderIds;
  };

  const getRiderName = riderId => {
    const rider = existingRiders.find(r => r.id === riderId);
    if (!rider) {
      return null; // or throw an error if preferred
    }

    return rider.is_customer ? 'Me' : `${rider.first_name} ${rider.last_name}`;
  };

  const handleSigWaver = () => {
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

  const isDLRequired = (id, data) => {
    const item = data.find(entry => entry.id === id);
    return item ? item.dl_required : null;
  };

  return (
    <Modal
      animationType={'none'}
      supportedOrientations={['portrait', 'landscape']}
      transparent={true}
      visible={showConfirmModal}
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
                    textTransform: 'capitalize',
                  }
                ),
                dimensions.width
              )}
            >
              {'Notify Admin Now ?'}
            </Text>
          </View>
          {/* View 2 */}
          <View>
            <TextInput
              autoCorrect={true}
              changeTextDelay={500}
              multiline={true}
              numberOfLines={4}
              onChangeText={newTextAreaValue => {
                const textInputValue = newTextAreaValue;
                try {
                  setTextAreaValue(newTextAreaValue);
                } catch (err) {
                  console.error(err);
                }
              }}
              placeholder={
                "Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s."
              }
              textAlignVertical={'top'}
              webShowOutline={true}
              {...GlobalStyles.TextInputStyles(theme)['Text Area'].props}
              style={StyleSheet.applyWidth(
                GlobalStyles.TextInputStyles(theme)['Text Area'].style,
                dimensions.width
              )}
              value={textAreaValue}
            />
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
            <Button
              accessible={true}
              iconPosition={'left'}
              onPress={() => {
                try {
                  setShowConfirmModal(false);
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
            {/* Ok Button */}
            <Button
              accessible={true}
              iconPosition={'left'}
              onPress={() => {
                try {
                  setShowConfirmModal(false);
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
                    borderLeftWidth: 1,
                    borderRadius: 0,
                    color: palettes.App['App Green'],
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
  );
};

export default withTheme(HelpUpBlock);

import React from 'react';
import {
  Button,
  Checkbox,
  IconButton,
  Pressable,
  ScreenContainer,
  SimpleStyleScrollView,
  withTheme,
} from '@draftbit/ui';
import { Modal, Text, View } from 'react-native';
import * as GlobalStyles from '../GlobalStyles.js';
import * as ERYDXanoApi from '../apis/ERYDXanoApi.js';
import AddRyderOptionBlock from '../components/AddRyderOptionBlock';
import NewRiderFormBlock from '../components/NewRiderFormBlock';
import SideMenuBlock from '../components/SideMenuBlock';
import TermsAndConditionBockBlock from '../components/TermsAndConditionBockBlock';
import TopNavigationBlock from '../components/TopNavigationBlock';
import * as GlobalVariables from '../config/GlobalVariableContext';
import * as CustomCode from '../custom-files/CustomCode';
import getAuthUserFullName from '../global-functions/getAuthUserFullName';
import showBasicFlashMessage from '../global-functions/showBasicFlashMessage';
import palettes from '../themes/palettes';
import Breakpoints from '../utils/Breakpoints';
import * as StyleSheet from '../utils/StyleSheet';
import useWindowDimensions from '../utils/useWindowDimensions';

const CustomerAddNewRYDerOptionsScreen = props => {
  const { theme, navigation } = props;
  const dimensions = useWindowDimensions();
  const Constants = GlobalVariables.useValues();
  const Variables = Constants;
  const [addingNewModal, setAddingNewModal] = React.useState(false);
  const [addingRYDerType, setAddingRYDerType] = React.useState('');
  const [checkboxValue, setCheckboxValue] = React.useState(false);
  const [showTermsAndConditions, setShowTermsAndConditions] =
    React.useState(false);
  const toggleFormFunc = () => {
    setAddingNewModal(false);
  };
  const eRYDXanoAddRyderPOST = ERYDXanoApi.useAddRyderPOST();

  return (
    <ScreenContainer
      scrollable={false}
      hasBottomSafeArea={true}
      hasSafeArea={true}
      hasTopSafeArea={true}
    >
      <>{!Constants['SHOW_SIDE_MENU'] ? null : <SideMenuBlock />}</>
      <TopNavigationBlock screenName={'Choose RYDer Type'} />
      <>
        {!addingNewModal ? null : (
          <NewRiderFormBlock
            parentName={
              addingRYDerType === 'minor'
                ? getAuthUserFullName(Variables)
                : null
            }
            toggleForm={() => toggleFormFunc()}
            type={addingRYDerType}
          />
        )}
      </>
      {/* Container */}
      <View
        style={StyleSheet.applyWidth(
          { flex: 1, marginLeft: '3%', marginRight: '3%' },
          dimensions.width
        )}
      >
        <View
          style={StyleSheet.applyWidth(
            { gap: 16, height: '80%', justifyContent: 'center' },
            dimensions.width
          )}
        >
          <Pressable
            onPress={() => {
              try {
                setAddingNewModal(true);
                setAddingRYDerType('guest');
              } catch (err) {
                console.error(err);
              }
            }}
          >
            <AddRyderOptionBlock
              adding_type_name={'Add Guest'}
              icon={'Entypo/user'}
            />
          </Pressable>
          {/* Pressable 3 */}
          <Pressable
            onPress={() => {
              try {
                setAddingNewModal(true);
                setAddingRYDerType('guest&minor');
              } catch (err) {
                console.error(err);
              }
            }}
          >
            <AddRyderOptionBlock
              adding_type_name={'Add Guest & Minor'}
              icon={'Entypo/users'}
            />
          </Pressable>
          {/* Pressable 2 */}
          <Pressable
            onPress={() => {
              try {
                setAddingRYDerType('minor');
                setAddingNewModal(true);
              } catch (err) {
                console.error(err);
              }
            }}
          >
            <AddRyderOptionBlock
              adding_type_name={'Add Minor'}
              icon={'FontAwesome/child'}
            />
          </Pressable>
        </View>
        {/* View 2 */}
        <View
          style={StyleSheet.applyWidth(
            { flex: 1, justifyContent: 'center' },
            dimensions.width
          )}
        >
          <Button
            accessible={true}
            iconPosition={'left'}
            onPress={() => {
              try {
                navigation.goBack();
              } catch (err) {
                console.error(err);
              }
            }}
            {...GlobalStyles.ButtonStyles(theme)['Button'].props}
            style={StyleSheet.applyWidth(
              StyleSheet.compose(
                GlobalStyles.ButtonStyles(theme)['Button'].style,
                { backgroundColor: palettes.App.Primary, borderRadius: 4 }
              ),
              dimensions.width
            )}
            title={'Done'}
          />
        </View>
      </View>

      <Modal
        animationType={'none'}
        supportedOrientations={['portrait', 'landscape']}
        transparent={false}
        visible={showTermsAndConditions}
      >
        {/* Container */}
        <View
          style={StyleSheet.applyWidth({ paddingTop: '12%' }, dimensions.width)}
        >
          <SimpleStyleScrollView
            bounces={true}
            horizontal={false}
            keyboardShouldPersistTaps={'never'}
            nestedScrollEnabled={false}
            showsHorizontalScrollIndicator={true}
            showsVerticalScrollIndicator={true}
          >
            <TermsAndConditionBockBlock />
            {/* Actions */}
            <View
              style={StyleSheet.applyWidth(
                { paddingBottom: 20, paddingTop: 20 },
                dimensions.width
              )}
            >
              {/* Check Box */}
              <View
                style={StyleSheet.applyWidth(
                  {
                    flexDirection: 'row',
                    justifyContent: 'flex-start',
                    marginLeft: 10,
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
                  {'I Agree With Terms And Conditions.'}
                </Text>
              </View>

              <View
                style={StyleSheet.applyWidth(
                  { marginLeft: '3%', marginRight: '3%' },
                  dimensions.width
                )}
              >
                <Button
                  accessible={true}
                  iconPosition={'left'}
                  onPress={() => {
                    const handler = async () => {
                      try {
                        if (checkboxValue) {
                          /* hidden 'API Request' action */
                          setCheckboxValue(false);
                          setShowTermsAndConditions(false);
                        } else {
                          showBasicFlashMessage(
                            'Please, Agree With Terms And Condition',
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
                    };
                    handler();
                  }}
                  {...GlobalStyles.ButtonStyles(theme)['Button'].props}
                  style={StyleSheet.applyWidth(
                    StyleSheet.compose(
                      GlobalStyles.ButtonStyles(theme)['Button'].style,
                      {
                        backgroundColor: palettes.App.Primary,
                        borderRadius: 4,
                        color: palettes.Brand.Surface,
                      }
                    ),
                    dimensions.width
                  )}
                  title={'Add RYDer'}
                />
                {/* Button 2 */}
                <Button
                  accessible={true}
                  iconPosition={'left'}
                  onPress={() => {
                    try {
                      setShowTermsAndConditions(false);
                    } catch (err) {
                      console.error(err);
                    }
                  }}
                  {...GlobalStyles.ButtonStyles(theme)['Cancel CTA'].props}
                  style={StyleSheet.applyWidth(
                    StyleSheet.compose(
                      GlobalStyles.ButtonStyles(theme)['Cancel CTA'].style,
                      { marginLeft: 0, marginRight: 0 }
                    ),
                    dimensions.width
                  )}
                  title={'Cancel'}
                />
              </View>
            </View>
          </SimpleStyleScrollView>
        </View>
      </Modal>
    </ScreenContainer>
  );
};

export default withTheme(CustomerAddNewRYDerOptionsScreen);

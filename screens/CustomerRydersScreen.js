import React from 'react';
import {
  Button,
  Checkbox,
  Circle,
  IconButton,
  Markdown,
  Pressable,
  ScreenContainer,
  SimpleStyleFlatList,
  SimpleStyleScrollView,
  Surface,
  TextInput,
  Touchable,
  withTheme,
} from '@draftbit/ui';
import { useIsFocused } from '@react-navigation/native';
import { BlurView } from 'expo-blur';
import { ActivityIndicator, Modal, Platform, Text, View } from 'react-native';
import { Fetch } from 'react-request';
import * as GlobalStyles from '../GlobalStyles.js';
import * as ERYDXanoApi from '../apis/ERYDXanoApi.js';
import AgreementBlock from '../components/AgreementBlock';
import SideMenuBlock from '../components/SideMenuBlock';
import TopNavigationBlock from '../components/TopNavigationBlock';
import UserListComponentBlock from '../components/UserListComponentBlock';
import * as GlobalVariables from '../config/GlobalVariableContext';
import * as CustomCode from '../custom-files/CustomCode';
import * as SignatureCanvas from '../custom-files/SignatureCanvas';
import palettes from '../themes/palettes';
import * as Utils from '../utils';
import Breakpoints from '../utils/Breakpoints';
import * as StyleSheet from '../utils/StyleSheet';
import useWindowDimensions from '../utils/useWindowDimensions';

const CustomerRydersScreen = props => {
  const { theme, navigation } = props;
  const dimensions = useWindowDimensions();
  const Constants = GlobalVariables.useValues();
  const Variables = Constants;
  const setGlobalVariableValue = GlobalVariables.useSetValue();
  const [RiderId, setRiderId] = React.useState(0);
  const [addingRiderType, setAddingRiderType] = React.useState('');
  const [canCarryPass, setCanCarryPass] = React.useState(false);
  const [cartActionMode, setCartActionMode] = React.useState('');
  const [checkboxRowValue, setCheckboxRowValue] = React.useState('');
  const [checkboxValue, setCheckboxValue] = React.useState(false);
  const [dl_required, setDl_required] = React.useState(false);
  const [editingItemId, setEditingItemId] = React.useState(0);
  const [email, setEmail] = React.useState('');
  const [emailInput, setEmailInput] = React.useState('');
  const [errorMessage, setErrorMessage] = React.useState('');
  const [errorMsg, setErrorMsg] = React.useState('');
  const [existingRiderId, setExistingRiderId] = React.useState([]);
  const [existingRiders, setExistingRiders] = React.useState([]);
  const [fName, setFName] = React.useState('');
  const [fnameInput, setFnameInput] = React.useState('');
  const [formErr, setFormErr] = React.useState('');
  const [gardianFName, setGardianFName] = React.useState('');
  const [gaurdianLName, setGaurdianLName] = React.useState('');
  const [guardianFName, setGuardianFName] = React.useState('');
  const [guardianLName, setGuardianLName] = React.useState('');
  const [insuranceCount, setInsuranceCount] = React.useState(0);
  const [isChecked, setIsChecked] = React.useState(false);
  const [isLoading, setIsLoading] = React.useState(false);
  const [isSaving, setIsSaving] = React.useState(false);
  const [license, setLicense] = React.useState('');
  const [licenseInput, setLicenseInput] = React.useState('');
  const [lnameInput, setLnameInput] = React.useState('');
  const [minorFName, setMinorFName] = React.useState('');
  const [minorLName, setMinorLName] = React.useState('');
  const [minorSigBase, setMinorSigBase] = React.useState('');
  const [onBehalf, setOnBehalf] = React.useState(false);
  const [passengerLName, setPassengerLName] = React.useState('');
  const [phone, setPhone] = React.useState('');
  const [phoneInput, setPhoneInput] = React.useState('');
  const [prefiledRiderId, setPrefiledRiderId] = React.useState('');
  const [r2fnameInput, setR2fnameInput] = React.useState('');
  const [r2lnameInput, setR2lnameInput] = React.useState('');
  const [riderOptions, setRiderOptions] = React.useState([]);
  const [riderSigBase, setRiderSigBase] = React.useState('');
  const [searchQuery, setSearchQuery] = React.useState('');
  const [selectedRiderIds, setSelectedRiderIds] = React.useState([]);
  const [showConfirmModal, setShowConfirmModal] = React.useState(false);
  const [showDeleteConfirm, setShowDeleteConfirm] = React.useState(false);
  const [showNewRaiderForm, setShowNewRaiderForm] = React.useState(false);
  const [showPadModal, setShowPadModal] = React.useState(false);
  const [showSignaturePad, setShowSignaturePad] = React.useState(false);
  const [showTypeModal, setShowTypeModal] = React.useState('');
  const [show_sig_pad, setShow_sig_pad] = React.useState(false);
  const [show_signature_field, setShow_signature_field] = React.useState(false);
  const [sigBase, setSigBase] = React.useState('');
  const [signingOnbehalf, setSigningOnbehalf] = React.useState(false);
  const [signingRole, setSigningRole] = React.useState('');
  const [tempID, setTempID] = React.useState(0);
  const [tempSigBase64, setTempSigBase64] = React.useState('');
  const [textInputValue, setTextInputValue] = React.useState('');
  const [title, setTitle] = React.useState('');
  const inputValidations = () => {
    const expr =
      /^([\w-\.]+)@(([[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.)|(([\w-]+\.)+))([a-zA-Z]{2,4}|[0-9]{1,3})$/;

    let foundError = false;

    if (fName.length < 1) {
      setErrorMessage('Please enter a Name');
      foundError = true;
      return foundError;
    } else {
      setErrorMessage('');
    }

    if (phone.length < 1) {
      setErrorMessage('Please enter a phone number');
      foundError = true;
      return foundError;
    } else {
      setErrorMessage('');
    }

    if (email.length < 1) {
      setErrorMessage('Please enter an Email');
      foundError = true;
      return foundError;
    } else {
      setErrorMessage('');
    }

    if (!expr.test(email)) {
      setErrorMessage('Please enter a valid email');
      foundError = true;
      return foundError;
    } else {
      setErrorMessage('');
    }

    if (license.length < 1) {
      setErrorMessage('Please enter a license');
      foundError = true;
      return foundError;
    } else {
      setErrorMessage('');
    }

    return foundError;
  };

  const toggleForm = () => {
    setAddingRiderType(null);
  };
  const eRYDXanoUploadRiderSignaturePOST =
    ERYDXanoApi.useUploadRiderSignaturePOST();
  const eRYDXanoUploadSignaturePOST = ERYDXanoApi.useUploadSignaturePOST();

  return (
    <ScreenContainer
      scrollable={false}
      hasSafeArea={true}
      hasTopSafeArea={false}
    >
      <>{!Constants['SHOW_SIDE_MENU'] ? null : <SideMenuBlock />}</>
      <TopNavigationBlock
        isBackIconVisible={false}
        screenName={'Manage RYDers'}
      />
      {/* Add RYDer button */}
      <View
        style={StyleSheet.applyWidth(
          {
            alignItems: 'center',
            flexDirection: 'row',
            justifyContent: 'flex-end',
            marginRight: '3%',
            marginTop: '5%',
          },
          dimensions.width
        )}
      >
        <Button
          accessible={true}
          iconPosition={'left'}
          onPress={() => {
            try {
              navigation.navigate('CustomerAddNewRYDerOptionsScreen');
            } catch (err) {
              console.error(err);
            }
          }}
          {...GlobalStyles.ButtonStyles(theme)['Button'].props}
          icon={'AntDesign/adduser'}
          style={StyleSheet.applyWidth(
            StyleSheet.compose(
              GlobalStyles.ButtonStyles(theme)['Button'].style,
              {
                backgroundColor: theme.colors.text.strong,
                borderRadius: 4,
                color: theme.colors.background.brand,
              }
            ),
            dimensions.width
          )}
          title={'Add RYDer'}
        />
      </View>
      {/* Search Field */}
      <View
        style={StyleSheet.applyWidth(
          {
            borderColor: theme.colors.branding.secondary,
            paddingLeft: '3%',
            paddingRight: '3%',
            paddingTop: '3%',
          },
          dimensions.width
        )}
      >
        <TextInput
          autoCapitalize={'none'}
          autoCorrect={true}
          changeTextDelay={500}
          onChangeText={newTextInputValue => {
            const textInputValue = newTextInputValue;
            try {
              setTextInputValue(newTextInputValue);
            } catch (err) {
              console.error(err);
            }
          }}
          onChangeTextDelayed={newTextInputValue => {
            const textInputValue = newTextInputValue;
            try {
              if (textInputValue?.length > 2) {
                setSearchQuery(textInputValue);
              } else {
                if (textInputValue?.length === 0) {
                  setSearchQuery(textInputValue);
                } else {
                }
              }
            } catch (err) {
              console.error(err);
            }
          }}
          webShowOutline={true}
          {...GlobalStyles.TextInputStyles(theme)['Text Input'].props}
          placeholder={'Enter A Name...'}
          style={StyleSheet.applyWidth(
            StyleSheet.compose(
              GlobalStyles.TextInputStyles(theme)['Text Input'].style,
              {
                borderColor: theme.colors.text.light,
                borderRadius: 4,
                fontFamily: 'Poppins_500Medium',
                paddingBottom: 12,
                paddingTop: 12,
              }
            ),
            dimensions.width
          )}
          value={textInputValue}
        />
        <IconButton
          onPress={() => {
            try {
              setSearchQuery(textInputValue);
            } catch (err) {
              console.error(err);
            }
          }}
          size={32}
          color={theme.colors.text.strong}
          icon={'FontAwesome/search'}
          style={StyleSheet.applyWidth(
            { position: 'absolute', right: 20, top: 20 },
            dimensions.width
          )}
        />
      </View>
      {/* Container */}
      <View style={StyleSheet.applyWidth({ flex: 1 }, dimensions.width)}>
        {/* Main */}
        <View
          style={StyleSheet.applyWidth(
            {
              flex: [
                { minWidth: Breakpoints.Tablet, value: 1 },
                { minWidth: Breakpoints.Mobile, value: 1 },
              ],
              marginLeft: '3%',
              marginRight: '3%',
              marginTop: 5,
            },
            dimensions.width
          )}
        >
          {/* Riders */}
          <ERYDXanoApi.FetchGetRidersForCustomerGET
            handlers={{
              on401: ridersData => {
                try {
                  /* hidden 'Set Variable' action */
                  /* hidden 'Set Variable' action */
                  /* hidden 'Set Variable' action */
                  /* hidden 'Navigate' action */
                } catch (err) {
                  console.error(err);
                }
              },
            }}
            refetchInterval={3000}
            searchQuery={searchQuery}
          >
            {({ loading, error, data, refetchGetRidersForCustomer }) => {
              const ridersData = data?.json;
              if (loading) {
                return <ActivityIndicator />;
              }

              if (error || data?.status < 200 || data?.status >= 300) {
                return <ActivityIndicator />;
              }

              return (
                <>
                  {!ridersData ? null : (
                    <SimpleStyleFlatList
                      data={ridersData}
                      horizontal={false}
                      inverted={false}
                      keyExtractor={(listData, index) => listData?.id}
                      keyboardShouldPersistTaps={'never'}
                      listKey={'MeaAjJHc'}
                      nestedScrollEnabled={false}
                      numColumns={1}
                      onEndReachedThreshold={0.5}
                      renderItem={({ item, index }) => {
                        const listData = item;
                        return (
                          <>
                            <>
                              {listData?.is_customer ? null : (
                                <Pressable
                                  onPress={() => {
                                    try {
                                      if (listData?.signature?.url) {
                                        navigation.navigate(
                                          'BottomTabNavigator',
                                          {
                                            screen: 'CustomerRyders',
                                            params: {
                                              screen:
                                                'CustomerViewRYDerDetailsScreen',
                                              params: { id: listData?.id },
                                            },
                                          }
                                        );
                                      } else {
                                        setRiderId(listData?.id);
                                        setShowConfirmModal(true);
                                      }
                                    } catch (err) {
                                      console.error(err);
                                    }
                                  }}
                                >
                                  {/* View 3 */}
                                  <View>
                                    <>
                                      {!(
                                        prefiledRiderId !== undefined
                                      ) ? null : (
                                        <View
                                          style={StyleSheet.applyWidth(
                                            {
                                              alignItems: 'center',
                                              borderWidth: 1,
                                              flexDirection: 'row',
                                              gap: 10,
                                              marginTop: 8,
                                              padding: 8,
                                            },
                                            dimensions.width
                                          )}
                                        >
                                          <Circle
                                            {...GlobalStyles.CircleStyles(
                                              theme
                                            )['Circle'].props}
                                            style={StyleSheet.applyWidth(
                                              StyleSheet.compose(
                                                GlobalStyles.CircleStyles(
                                                  theme
                                                )['Circle'].style,
                                                {
                                                  backgroundColor:
                                                    theme.colors.text.strong,
                                                  height: 50,
                                                  width: 50,
                                                }
                                              ),
                                              dimensions.width
                                            )}
                                          >
                                            <Text
                                              accessible={true}
                                              selectable={false}
                                              {...GlobalStyles.TextStyles(
                                                theme
                                              )['Text'].props}
                                              style={StyleSheet.applyWidth(
                                                StyleSheet.compose(
                                                  GlobalStyles.TextStyles(
                                                    theme
                                                  )['Text'].style,
                                                  {
                                                    color:
                                                      palettes.Brand.Surface,
                                                    fontFamily:
                                                      'Poppins_600SemiBold',
                                                    fontSize: 20,
                                                    textAlign: 'center',
                                                    textTransform: 'uppercase',
                                                  }
                                                ),
                                                dimensions.width
                                              )}
                                            >
                                              {listData?.first_name &&
                                                (listData?.first_name)[0]}
                                              {listData?.last_name &&
                                                (listData?.last_name)[0]}
                                            </Text>
                                          </Circle>

                                          <View
                                            style={StyleSheet.applyWidth(
                                              {
                                                alignItems: 'flex-start',
                                                flex: 1,
                                              },
                                              dimensions.width
                                            )}
                                          >
                                            {/* Text 2 */}
                                            <Text
                                              accessible={true}
                                              selectable={false}
                                              {...GlobalStyles.TextStyles(
                                                theme
                                              )['Text'].props}
                                              style={StyleSheet.applyWidth(
                                                StyleSheet.compose(
                                                  GlobalStyles.TextStyles(
                                                    theme
                                                  )['Text'].style,
                                                  {
                                                    textTransform: 'capitalize',
                                                  }
                                                ),
                                                dimensions.width
                                              )}
                                            >
                                              {listData?.first_name}{' '}
                                              {listData?.last_name}
                                            </Text>
                                            <>
                                              {listData?.signature
                                                ?.url ? null : (
                                                <Text
                                                  accessible={true}
                                                  selectable={false}
                                                  {...GlobalStyles.TextStyles(
                                                    theme
                                                  )['Text'].props}
                                                  style={StyleSheet.applyWidth(
                                                    StyleSheet.compose(
                                                      GlobalStyles.TextStyles(
                                                        theme
                                                      )['Text'].style,
                                                      {
                                                        color:
                                                          theme.colors
                                                            .background.danger,
                                                        fontFamily:
                                                          'Poppins_500Medium_Italic',
                                                        fontSize: 10,
                                                      }
                                                    ),
                                                    dimensions.width
                                                  )}
                                                >
                                                  {'Sign Waver Required**'}
                                                </Text>
                                              )}
                                            </>
                                          </View>
                                        </View>
                                      )}
                                    </>
                                  </View>
                                </Pressable>
                              )}
                            </>
                          </>
                        );
                      }}
                      showsHorizontalScrollIndicator={true}
                      showsVerticalScrollIndicator={true}
                      style={StyleSheet.applyWidth(
                        { gap: 5 },
                        dimensions.width
                      )}
                    />
                  )}
                </>
              );
            }}
          </ERYDXanoApi.FetchGetRidersForCustomerGET>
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
                    {'Delete this user?'}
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
                {/* Ok Button */}
                <Button
                  accessible={true}
                  iconPosition={'left'}
                  onPress={() => {
                    try {
                      setIsLoading(true);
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
        {/* Confirm Modal */}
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
                          textTransform: 'capitalize',
                        }
                      ),
                      dimensions.width
                    )}
                  >
                    {'Sign waiver now?'}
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
                      setShowPadModal(true);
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
      </View>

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
            { flex: 1, justifyContent: 'center', paddingTop: '2%' },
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
              handlers={{
                onData: fetchData => {
                  try {
                    console.log(fetchData);
                  } catch (err) {
                    console.error(err);
                  }
                },
              }}
              refetchInterval={3000}
              ryderId={RiderId}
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
            </ERYDXanoApi.FetchExistingRYDerWaveerGET>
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
              {!(checkboxValue && !sigBase) ? null : (
                <View
                  style={StyleSheet.applyWidth(
                    { paddingLeft: '3%', paddingRight: '3%' },
                    dimensions.width
                  )}
                >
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
                  {/* Custom Code 2 */}
                  <Utils.CustomCodeErrorBoundary>
                    <SignatureCanvas.Index
                      theme={props.theme}
                      setSig={setTempSigBase64}
                    />
                  </Utils.CustomCodeErrorBoundary>
                  {/* Temp Api call */}
                  <>
                    {!tempSigBase64 ? null : (
                      <View
                        onLayout={event => {
                          const handler = async () => {
                            try {
                              const updateSIgRes = (
                                await eRYDXanoUploadRiderSignaturePOST.mutateAsync(
                                  { image: tempSigBase64, rider_id: RiderId }
                                )
                              )?.json;
                              console.log('sig update res', updateSIgRes);
                              setTempSigBase64('');
                              setShowPadModal(false);
                            } catch (err) {
                              console.error(err);
                            }
                          };
                          handler();
                        }}
                      />
                    )}
                  </>
                </View>
              )}
            </>
            {/* View 3 */}
            <>
              {!sigBase ? null : (
                <View
                  onLayout={event => {
                    const handler = async () => {
                      try {
                        (
                          await eRYDXanoUploadSignaturePOST.mutateAsync({
                            image: sigBase,
                          })
                        )?.json;
                        setShow_sig_pad(false);
                      } catch (err) {
                        console.error(err);
                      }
                    };
                    handler();
                  }}
                />
              )}
            </>
          </View>
        </View>
      </Modal>
    </ScreenContainer>
  );
};

export default withTheme(CustomerRydersScreen);

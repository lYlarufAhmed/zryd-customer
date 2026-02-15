import React from 'react';
import {
  Button,
  Checkbox,
  Circle,
  Icon,
  IconButton,
  Link,
  Markdown,
  Pressable,
  ScreenContainer,
  SimpleStyleFlatList,
  SimpleStyleKeyboardAwareScrollView,
  SimpleStyleScrollView,
  Spacer,
  Surface,
  Switch,
  TextInput,
  withTheme,
} from '@draftbit/ui';
import { useIsFocused } from '@react-navigation/native';
import { BlurView } from 'expo-blur';
import { ActivityIndicator, Image, Modal, Text, View } from 'react-native';
import { Fetch } from 'react-request';
import * as GlobalStyles from '../GlobalStyles.js';
import * as ERYDXanoApi from '../apis/ERYDXanoApi.js';
import SideMenuBlock from '../components/SideMenuBlock';
import TopNavigationBlock from '../components/TopNavigationBlock';
import * as GlobalVariables from '../config/GlobalVariableContext';
import * as CustomCode from '../custom-files/CustomCode';
import * as SignatureCanvas from '../custom-files/SignatureCanvas';
import palettes from '../themes/palettes';
import * as Utils from '../utils';
import Breakpoints from '../utils/Breakpoints';
import * as StyleSheet from '../utils/StyleSheet';
import imageSource from '../utils/imageSource';
import useWindowDimensions from '../utils/useWindowDimensions';

const defaultProps = {
  addingSecondRider: null,
  assigning_id: null,
  ryders_list: [
    {
      id: 132,
      email: 'moe@eryd.us',
      chosen: true,
      is_adult: true,
      dl_number: '',
      last_name: 'Bitaraf',
      signature: {
        url: 'https://x5uk-6qv5-rgut.n7c.xano.io/vault/TVgF7KZf/KHOGYY5YMYdCGze59WvoORmHiKI/4aagfg../Betmaker+-+Icono+Google+Play+Store.png',
      },
      first_name: 'Moe',
      is_customer: false,
      phone_number: '3333333333',
      parent_last_name: '',
      parent_first_name: '',
    },
    {
      id: 135,
      email: 'rahul@draftbit.com',
      chosen: false,
      is_adult: true,
      dl_number: '',
      last_name: 'Shukla',
      signature: {
        url: 'https://x5uk-6qv5-rgut.n7c.xano.io/vault/TVgF7KZf/eej8eMeFeJV5UrJBolB6Z0GPg6E/yly9Ig../Betmaker+-+Icono+Google+Play+Store.png',
      },
      first_name: 'Rahul',
      is_customer: false,
      phone_number: '3333333333',
      parent_last_name: '',
      parent_first_name: '',
    },
    {
      id: 133,
      email: 'arvind@draftbit.com',
      chosen: false,
      is_adult: true,
      dl_number: '',
      last_name: '',
      signature: {
        url: 'https://x5uk-6qv5-rgut.n7c.xano.io/vault/TVgF7KZf/r-dXnurht6O0llKQzva_8vq4seM/q5eHkg../Betmaker+-+Icono+Google+Play+Store.png',
      },
      first_name: 'Arvind',
      is_customer: false,
      phone_number: '3333333333',
      parent_last_name: '',
      parent_first_name: '',
    },
    {
      id: 134,
      email: 'amit@draftbit.com',
      chosen: false,
      is_adult: true,
      dl_number: '',
      last_name: 'Mishra',
      signature: {
        url: 'https://x5uk-6qv5-rgut.n7c.xano.io/vault/TVgF7KZf/6p3fyqfjvCg5Ojj2QvFb9o5p1kQ/2Ns2qg../Betmaker+-+Icono+Google+Play+Store.png',
      },
      first_name: 'Amit',
      is_customer: false,
      phone_number: '3333333333',
      parent_last_name: '',
      parent_first_name: '',
    },
    {
      id: 136,
      email: 'maruf@draftbit.com',
      chosen: false,
      is_adult: true,
      dl_number: '',
      last_name: 'Ahmed',
      signature: {
        url: 'https://x5uk-6qv5-rgut.n7c.xano.io/vault/TVgF7KZf/uYLVAA3sZNO9AvTZ074f8CVu4uk/XACs6w../Betmaker+-+Icono+Google+Play+Store.png',
      },
      first_name: 'Maruf',
      is_customer: true,
      phone_number: '3333333333',
      parent_last_name: '',
      parent_first_name: '',
    },
  ],
  settingRiderFunc: () => {},
  vehicle_arr: [
    {
      id: 'm1-i0',
      rent: 21.65,
      image:
        'https://x5uk-6qv5-rgut.n7c.xano.io/vault/TVgF7KZf/WmyhTjHFY3bZgucdFc9SAh08gXE/VT_Psg../file-ab43b7.jpeg',
      index: 0,
      rider: { id: 137, first_name: 'Test Rider' },
      seats: 1,
      model_id: '1',
      dl_required: false,
      takingInsurance: false,
    },
    {
      id: 'm2-i0',
      rent: 43.3,
      image:
        'https://x5uk-6qv5-rgut.n7c.xano.io/vault/TVgF7KZf/oJ_IlVeSDccQMdcBVXxGz-C1eno/QOTEnw../file-854683.jpeg',
      index: 1,
      rider: { id: 136, first_name: 'Me' },
      seats: 1,
      model_id: '2',
      dl_required: true,
      takingInsurance: false,
    },
    {
      id: 'm6-i0',
      rent: 64.95,
      image:
        'https://x5uk-6qv5-rgut.n7c.xano.io/vault/TVgF7KZf/5KJ1e3FiO7j6WeGyhsrrMcJ-ypE/ufnECQ../file-42c52d.jpeg',
      index: 2,
      rider: { id: 137, first_name: 'Test Rider' },
      seats: 2,
      rider2: { id: 136, first_name: 'Me' },
      model_id: '6',
      dl_required: true,
      takingInsurance: false,
    },
  ],
};

const CustomerAddRYDerScreen = props => {
  const { theme, navigation } = props;
  const dimensions = useWindowDimensions();
  const Constants = GlobalVariables.useValues();
  const Variables = Constants;
  const [RiderId, setRiderId] = React.useState(0);
  const [addingNew, setAddingNew] = React.useState(false);
  const [addingNew2, setAddingNew2] = React.useState(false);
  const [agreeBeforeSign, setAgreeBeforeSign] = React.useState(false);
  const [canCarryPass, setCanCarryPass] = React.useState(false);
  const [cartActionMode, setCartActionMode] = React.useState('');
  const [checkboxValue, setCheckboxValue] = React.useState(false);
  const [dl_required, setDl_required] = React.useState(false);
  const [editingItemId, setEditingItemId] = React.useState(0);
  const [emailInput, setEmailInput] = React.useState('');
  const [errorMsg, setErrorMsg] = React.useState('');
  const [existingRiderId, setExistingRiderId] = React.useState([]);
  const [existingRiders, setExistingRiders] = React.useState([]);
  const [fnameInput, setFnameInput] = React.useState('');
  const [formErr, setFormErr] = React.useState('');
  const [guardianFName, setGuardianFName] = React.useState('');
  const [guardianLName, setGuardianLName] = React.useState('');
  const [insuranceCount, setInsuranceCount] = React.useState(0);
  const [isChecked, setIsChecked] = React.useState(false);
  const [isLoading, setIsLoading] = React.useState(true);
  const [licenseInput, setLicenseInput] = React.useState('');
  const [lnameInput, setLnameInput] = React.useState('');
  const [onBehalf, setOnBehalf] = React.useState(false);
  const [passSigBase, setPassSigBase] = React.useState('');
  const [passengerLName, setPassengerLName] = React.useState('');
  const [phoneInput, setPhoneInput] = React.useState('');
  const [prefiledRider2Id, setPrefiledRider2Id] = React.useState('');
  const [prefiledRiderId, setPrefiledRiderId] = React.useState('');
  const [r2fnameInput, setR2fnameInput] = React.useState('');
  const [r2lnameInput, setR2lnameInput] = React.useState('');
  const [riderSigBase, setRiderSigBase] = React.useState('');
  const [searchQuery, setSearchQuery] = React.useState('');
  const [showConfirmModal, setShowConfirmModal] = React.useState(false);
  const [showDeleteConfirm, setShowDeleteConfirm] = React.useState(false);
  const [showPadModal, setShowPadModal] = React.useState(false);
  const [showSigPad, setShowSigPad] = React.useState(false);
  const [showSignModal, setShowSignModal] = React.useState(false);
  const [show_sig_pad, setShow_sig_pad] = React.useState(false);
  const [show_signature_field, setShow_signature_field] = React.useState(false);
  const [sigBase, setSigBase] = React.useState('');
  const [signingRole, setSigningRole] = React.useState('');
  const [tempID, setTempID] = React.useState(0);
  const [tempSigBase64, setTempSigBase64] = React.useState('');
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
  const eRYDXanoUploadRiderSignaturePOST =
    ERYDXanoApi.useUploadRiderSignaturePOST();
  const eRYDXanoUploadSignaturePOST = ERYDXanoApi.useUploadSignaturePOST();
  const eRYDXanoAddRyderPOST = ERYDXanoApi.useAddRyderPOST();
  const isFocused = useIsFocused();
  React.useEffect(() => {
    try {
      if (!isFocused) {
        return;
      }
      /* hidden 'Set Variable' action */
      setExistingRiderId(
        (() => {
          const e = extractRiderIds(
            props.route?.params?.vehicle_arr ?? defaultProps.vehicle_arr
          );
          console.log('existing rider list:', e);
          return e;
        })()
      );
      setDl_required(
        isDLRequired(
          props.route?.params?.assigning_id ?? defaultProps.assigning_id,
          props.route?.params?.vehicle_arr ?? defaultProps.vehicle_arr
        )
      );
    } catch (err) {
      console.error(err);
    }
  }, [isFocused]);

  return (
    <ScreenContainer
      scrollable={false}
      hasBottomSafeArea={true}
      hasSafeArea={true}
      hasTopSafeArea={true}
    >
      <>{!Constants['SHOW_SIDE_MENU'] ? null : <SideMenuBlock />}</>
      <TopNavigationBlock screenName={'Add RYDer'} />
      {/* Container */}
      <View style={StyleSheet.applyWidth({ flex: 1 }, dimensions.width)}>
        <SimpleStyleScrollView
          bounces={true}
          horizontal={false}
          keyboardShouldPersistTaps={'never'}
          nestedScrollEnabled={false}
          showsHorizontalScrollIndicator={true}
          showsVerticalScrollIndicator={true}
          style={StyleSheet.applyWidth({ height: '80%' }, dimensions.width)}
        >
          {/* Ryders List */}
          <View
            style={StyleSheet.applyWidth({ paddingTop: 16 }, dimensions.width)}
          >
            {/* Add RYDer button */}
            <View
              style={StyleSheet.applyWidth(
                {
                  alignItems: 'center',
                  flexDirection: 'row',
                  justifyContent: 'flex-end',
                  marginLeft: '3%',
                  marginRight: '3%',
                  marginTop: 8,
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
                    { borderRadius: 4, color: theme.colors.background.brand }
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

            <ERYDXanoApi.FetchGetRidersForCustomerGET
              handlers={{
                onData: fetchData => {
                  try {
                    setExistingRiders(fetchData);
                    /* hidden 'Set Variable' action */
                    /* hidden 'Log to Console' action */
                  } catch (err) {
                    console.error(err);
                  }
                },
              }}
              refetchInterval={3000}
              searchQuery={searchQuery}
            >
              {({ loading, error, data, refetchGetRidersForCustomer }) => {
                const fetchData = data?.json;
                if (loading) {
                  return <ActivityIndicator />;
                }

                if (error || data?.status < 200 || data?.status >= 300) {
                  return <ActivityIndicator />;
                }

                return (
                  <SimpleStyleFlatList
                    data={fetchData}
                    horizontal={false}
                    inverted={false}
                    keyExtractor={(listData, index) => listData?.id}
                    keyboardShouldPersistTaps={'never'}
                    listKey={'ooZbGzUk'}
                    nestedScrollEnabled={false}
                    numColumns={1}
                    onEndReachedThreshold={0.5}
                    renderItem={({ item, index }) => {
                      const listData = item;
                      return (
                        <>
                          {existingRiderId.includes(listData?.id) ? null : (
                            <Pressable
                              onPress={() => {
                                try {
                                  setPrefiledRiderId(listData?.id);
                                } catch (err) {
                                  console.error(err);
                                }
                              }}
                              disabled={!listData?.signature?.url}
                            >
                              {/* View 3 */}
                              <>
                                {!(dl_required
                                  ? (() => {
                                      const e =
                                        dl_requireLogicToDisplay(listData);
                                      console.log(listData?.id, e);
                                      return e;
                                    })()
                                  : true) ? null : (
                                  <View>
                                    <>
                                      {!(
                                        prefiledRiderId !== listData?.id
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
                                                { height: 50, width: 50 }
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
                                              {listData?.signature ? null : (
                                                <Pressable
                                                  onPress={() => {
                                                    try {
                                                      setShowConfirmModal(true);
                                                      setRiderId(listData?.id);
                                                    } catch (err) {
                                                      console.error(err);
                                                    }
                                                  }}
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
                                                            theme.colors
                                                              .background
                                                              .danger,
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
                                                </Pressable>
                                              )}
                                            </>
                                          </View>
                                        </View>
                                      )}
                                    </>
                                    {/* View 2 */}
                                    <>
                                      {prefiledRiderId !==
                                      listData?.id ? null : (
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
                                                { height: 50, width: 50 }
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
                                          </View>
                                          {/* View 2 */}
                                          <View>
                                            <Icon
                                              size={24}
                                              name={'AntDesign/check'}
                                            />
                                          </View>
                                        </View>
                                      )}
                                    </>
                                  </View>
                                )}
                              </>
                            </Pressable>
                          )}
                        </>
                      );
                    }}
                    showsHorizontalScrollIndicator={true}
                    showsVerticalScrollIndicator={true}
                    style={StyleSheet.applyWidth(
                      { marginLeft: '3%', marginRight: '3%' },
                      dimensions.width
                    )}
                  />
                );
              }}
            </ERYDXanoApi.FetchGetRidersForCustomerGET>
          </View>
        </SimpleStyleScrollView>

        <View
          style={StyleSheet.applyWidth(
            {
              flex: 1,
              justifyContent: 'center',
              paddingLeft: '3%',
              paddingRight: '3%',
            },
            dimensions.width
          )}
        >
          <Button
            accessible={true}
            iconPosition={'left'}
            onPress={() => {
              try {
                props.route?.params?.settingRiderFunc?.(
                  prefiledRiderId,
                  props.route?.params?.assigning_id ??
                    defaultProps.assigning_id,
                  getRiderName(prefiledRiderId),
                  props.route?.params?.addingSecondRider ??
                    defaultProps.addingSecondRider
                );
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
            title={'Save RYDer'}
          />
        </View>
      </View>

      <Modal
        animationType={'none'}
        supportedOrientations={['portrait', 'landscape']}
        transparent={false}
        presentationStyle={'pageSheet'}
        visible={showPadModal}
      >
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
                  <>
                    <Markdown
                      style={StyleSheet.applyWidth(
                        { paddingLeft: '3%', paddingRight: '3%' },
                        dimensions.width
                      )}
                    >
                      {fetchData}
                    </Markdown>
                  </>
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
            <Button
              accessible={true}
              iconPosition={'left'}
              onPress={() => {
                try {
                  setShowPadModal(false);
                } catch (err) {
                  console.error(err);
                }
              }}
              {...GlobalStyles.ButtonStyles(theme)['Cancel CTA'].props}
              style={StyleSheet.applyWidth(
                GlobalStyles.ButtonStyles(theme)['Cancel CTA'].style,
                dimensions.width
              )}
              title={'Cancel'}
            />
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
                  {'Add sign waver Now ?'}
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
                      color: palettes.App.Primary,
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
    </ScreenContainer>
  );
};

export default withTheme(CustomerAddRYDerScreen);

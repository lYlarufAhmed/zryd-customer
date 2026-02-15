import React from 'react';
import {
  BottomSheet,
  Button,
  Checkbox,
  IconButton,
  Link,
  Pressable,
  ScreenContainer,
  SimpleStyleFlatList,
  Surface,
  withTheme,
} from '@draftbit/ui';
import { useIsFocused } from '@react-navigation/native';
import { BlurView } from 'expo-blur';
import {
  ActivityIndicator,
  Image,
  Modal,
  Platform,
  Text,
  View,
} from 'react-native';
import { Fetch } from 'react-request';
import * as GlobalStyles from '../GlobalStyles.js';
import * as ERYDXanoApi from '../apis/ERYDXanoApi.js';
import SideMenuBlock from '../components/SideMenuBlock';
import TopNavigationBlock from '../components/TopNavigationBlock';
import * as GlobalVariables from '../config/GlobalVariableContext';
import * as CustomCode from '../custom-files/CustomCode';
import * as Lottie from '../custom-files/Lottie';
import * as TimerComponent from '../custom-files/TimerComponent';
import generateQRCodeUrl from '../global-functions/generateQRCodeUrl';
import showBasicFlashMessage from '../global-functions/showBasicFlashMessage';
import palettes from '../themes/palettes';
import * as Utils from '../utils';
import Breakpoints from '../utils/Breakpoints';
import * as StyleSheet from '../utils/StyleSheet';
import imageSource from '../utils/imageSource';
import useWindowDimensions from '../utils/useWindowDimensions';
import waitUtil from '../utils/wait';

const defaultProps = { end_ryd: false };

const CustomerRYDScreen = props => {
  const { theme, navigation } = props;
  const dimensions = useWindowDimensions();
  const Constants = GlobalVariables.useValues();
  const Variables = Constants;
  const setGlobalVariableValue = GlobalVariables.useSetValue();
  const [cardStatement, setCardStatement] = React.useState('');
  const [cardsInfo, setCardsInfo] = React.useState([]);
  const [cartActionMode, setCartActionMode] = React.useState('');
  const [checkingStatus, setCheckingStatus] = React.useState(false);
  const [deletingRiderId, setDeletingRiderId] = React.useState(0);
  const [duration, setDuration] = React.useState(90);
  const [editingItemId, setEditingItemId] = React.useState(0);
  const [insuranceCount, setInsuranceCount] = React.useState(0);
  const [isAgreeToPayTheDue, setIsAgreeToPayTheDue] = React.useState(false);
  const [isAttempting, setIsAttempting] = React.useState(false);
  const [isChecked, setIsChecked] = React.useState(false);
  const [isCheckingTheCards, setIsCheckingTheCards] = React.useState(false);
  const [isLoading, setIsLoading] = React.useState(false);
  const [onGoingOrder, setOnGoingOrder] = React.useState({});
  const [selectedCardID, setSelectedCardID] = React.useState('');
  const [showCardDrawer, setShowCardDrawer] = React.useState(false);
  const [showConfirm, setShowConfirm] = React.useState(false);
  const [showConfirmDeactivateModal, setShowConfirmDeactivateModal] =
    React.useState(false);
  const [showDeleteConfirm, setShowDeleteConfirm] = React.useState(false);
  const [start_time, setStart_time] = React.useState(1716302916983);
  const [tempID, setTempID] = React.useState(0);
  const extractIdAndStatus = originalObj => {
    return {
      id: originalObj.id,
      status: originalObj.status,
    };
  };
  const eRYDXanoAttemptFailedPaymentPOST =
    ERYDXanoApi.useAttemptFailedPaymentPOST();
  const eRYDXanoCancelOrderPUT = ERYDXanoApi.useCancelOrderPUT();
  const isFocused = useIsFocused();
  React.useEffect(() => {
    try {
      if (!isFocused) {
        return;
      }
      let logic = props.route?.params?.end_ryd ?? defaultProps.end_ryd;
      if (
        (() => {
          const e = logic;
          console.log('This is the logic op.', e);
          return e;
        })()
      ) {
        showBasicFlashMessage(
          'RYD Ended ',
          'success',
          undefined,
          undefined,
          undefined,
          undefined
        );
        logic = false;
      } else {
      }
    } catch (err) {
      console.error(err);
    }
  }, [isFocused]);

  return (
    <ScreenContainer scrollable={false} hasSafeArea={true}>
      <>{!Constants['SHOW_SIDE_MENU'] ? null : <SideMenuBlock />}</>
      {/* Container */}
      <View style={StyleSheet.applyWidth({ flex: 1 }, dimensions.width)}>
        <TopNavigationBlock
          isBackIconVisible={false}
          screenName={"Let's RYD!"}
        />
        {/* Timer */}
        <>{!duration ? null : <View></View>}</>
        <View
          style={StyleSheet.applyWidth(
            { flex: 1, justifyContent: 'space-between' },
            dimensions.width
          )}
        >
          {/* ongoing order fetch */}
          <ERYDXanoApi.FetchGetOngoingOrderDetailsForUserGET
            handlers={{
              on401: ongoingOrderFetchData => {
                try {
                  setGlobalVariableValue({
                    key: 'ZRYD_AUTH_TOKEN',
                    value: null,
                  });
                  setGlobalVariableValue({
                    key: 'ZRYD_AUTH_USER_UUID',
                    value: null,
                  });
                  setGlobalVariableValue({
                    key: 'ZRYD_AUTH_ROLE',
                    value: null,
                  });
                  if (navigation.canGoBack()) {
                    navigation.popToTop();
                  }
                  navigation.replace('LoginScreen');
                } catch (err) {
                  console.error(err);
                }
              },
              onData: ongoingOrderFetchData => {
                try {
                  /* hidden 'Log to Console' action */
                  if (!ongoingOrderFetchData?.status) {
                    return;
                  }
                  const newObj = extractIdAndStatus(ongoingOrderFetchData);
                  setOnGoingOrder(newObj);
                  setGlobalVariableValue({
                    key: 'ONGOING_ORDER_DATA',
                    value: ongoingOrderFetchData,
                  });
                } catch (err) {
                  console.error(err);
                }
              },
            }}
            refetchInterval={3000}
          >
            {({
              loading,
              error,
              data,
              refetchGetOngoingOrderDetailsForUser,
            }) => {
              const ongoingOrderFetchData = data?.json;
              if (loading) {
                return <ActivityIndicator />;
              }

              if (error || data?.status < 200 || data?.status >= 300) {
                return <ActivityIndicator />;
              }

              return (
                <>
                  {/* Empty */}
                  <>
                    {ongoingOrderFetchData ? null : (
                      <View
                        style={StyleSheet.applyWidth(
                          {
                            alignItems: 'center',
                            flex: 1,
                            justifyContent: 'center',
                          },
                          dimensions.width
                        )}
                      >
                        <Button
                          accessible={true}
                          iconPosition={'left'}
                          onPress={() => {
                            const handler = async () => {
                              try {
                                setCheckingStatus(true);
                                const status = (
                                  await ERYDXanoApi.getCustomerVeriffStatusGET(
                                    Constants
                                  )
                                )?.json;
                                setCheckingStatus(false);
                                if (status === 'Approved') {
                                  if (
                                    Constants['ONBOARDING_USER']?.profile
                                      ?.payment_sources?.length
                                  ) {
                                    navigation.navigate('BottomTabNavigator', {
                                      screen: 'CustomerHome',
                                      params: {
                                        screen: 'CustomerChooseRYDScreen',
                                      },
                                    });
                                  } else {
                                    showBasicFlashMessage(
                                      'Please add a payment source!',
                                      'warning',
                                      undefined,
                                      undefined,
                                      undefined,
                                      undefined
                                    );
                                    navigation.navigate('BottomTabNavigator', {
                                      screen: 'CustomerProfileScreen',
                                    });
                                  }
                                } else {
                                }
                              } catch (err) {
                                console.error(err);
                              }
                            };
                            handler();
                          }}
                          {...GlobalStyles.ButtonStyles(theme)['Button'].props}
                          icon={'MaterialCommunityIcons/scooter'}
                          style={StyleSheet.applyWidth(
                            StyleSheet.compose(
                              GlobalStyles.ButtonStyles(theme)['Button'].style,
                              {
                                backgroundColor: theme.colors.text.strong,
                                color: palettes.Brand.Surface,
                                fontSize: 24,
                                height: 60,
                                width: '50%',
                              }
                            ),
                            dimensions.width
                          )}
                          title={'RYD Now!'}
                        />
                      </View>
                    )}
                  </>
                  {/* Has Data */}
                  <>
                    {!ongoingOrderFetchData ? null : (
                      <View
                        style={StyleSheet.applyWidth(
                          { flex: 1 },
                          dimensions.width
                        )}
                      >
                        {/* QR code */}
                        <>
                          {!onGoingOrder?.id ? null : (
                            <View
                              style={StyleSheet.applyWidth(
                                {
                                  alignItems: 'center',
                                  bottom: 0,
                                  justifyContent: 'space-around',
                                  left: 0,
                                  position: 'absolute',
                                  right: 0,
                                  top: 0,
                                },
                                dimensions.width
                              )}
                            >
                              {/* Blank */}
                              <View
                                style={StyleSheet.applyWidth(
                                  { height: '10%' },
                                  dimensions.width
                                )}
                              />
                              {/* QR */}
                              <View
                                style={StyleSheet.applyWidth(
                                  {
                                    alignItems: 'center',
                                    justifyContent: 'center',
                                    width: '100%',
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
                                        fontFamily: 'Poppins_800ExtraBold',
                                        marginBottom: 12,
                                        marginLeft: 12,
                                        marginRight: 12,
                                        textAlign: 'center',
                                        textTransform: 'uppercase',
                                      }
                                    ),
                                    dimensions.width
                                  )}
                                >
                                  {
                                    'Please Use The QR Code To Check-Out And Return The Scooters'
                                  }
                                </Text>
                                {/* QR code */}
                                <Image
                                  {...GlobalStyles.ImageStyles(theme)['Image']
                                    .props}
                                  resizeMode={'contain'}
                                  source={imageSource(
                                    `${generateQRCodeUrl(
                                      JSON.stringify(onGoingOrder),
                                      undefined,
                                      undefined
                                    )}`
                                  )}
                                  style={StyleSheet.applyWidth(
                                    StyleSheet.compose(
                                      GlobalStyles.ImageStyles(theme)['Image']
                                        .style,
                                      {
                                        height: Constants['QR_CODE_DIM'],
                                        width: Constants['QR_CODE_DIM'],
                                      }
                                    ),
                                    dimensions.width
                                  )}
                                />
                                {/* Cancel */}
                                <>
                                  {!(
                                    onGoingOrder?.status === 'draft'
                                  ) ? null : (
                                    <View
                                      style={StyleSheet.applyWidth(
                                        { marginTop: 12 },
                                        dimensions.width
                                      )}
                                    >
                                      <Link
                                        accessible={true}
                                        onPress={() => {
                                          try {
                                            setShowConfirmDeactivateModal(true);
                                          } catch (err) {
                                            console.error(err);
                                          }
                                        }}
                                        selectable={false}
                                        {...GlobalStyles.LinkStyles(theme)[
                                          'Link'
                                        ].props}
                                        style={StyleSheet.applyWidth(
                                          StyleSheet.compose(
                                            GlobalStyles.LinkStyles(theme)[
                                              'Link'
                                            ].style,
                                            {
                                              color:
                                                theme.colors.background.danger,
                                              fontFamily: 'Poppins_500Medium',
                                            }
                                          ),
                                          dimensions.width
                                        )}
                                        title={'Cancel this?'}
                                      />
                                    </View>
                                  )}
                                </>
                                {/* Due Payment */}
                                <>
                                  {!ongoingOrderFetchData?.failed_payment_amount ? null : (
                                    <View
                                      style={StyleSheet.applyWidth(
                                        { gap: 8, marginTop: 21, width: '90%' },
                                        dimensions.width
                                      )}
                                    >
                                      <>
                                        {!!isAgreeToPayTheDue ? null : (
                                          <Link
                                            accessible={true}
                                            onPress={() => {
                                              try {
                                                setIsAgreeToPayTheDue(true);
                                              } catch (err) {
                                                console.error(err);
                                              }
                                            }}
                                            selectable={false}
                                            {...GlobalStyles.LinkStyles(theme)[
                                              'Link'
                                            ].props}
                                            style={StyleSheet.applyWidth(
                                              StyleSheet.compose(
                                                GlobalStyles.LinkStyles(theme)[
                                                  'Link'
                                                ].style,
                                                {
                                                  color:
                                                    theme.colors.background
                                                      .danger,
                                                  textAlign: 'center',
                                                }
                                              ),
                                              dimensions.width
                                            )}
                                            title={`Pay due $${(
                                              ongoingOrderFetchData?.failed_payment_amount /
                                              100
                                            )?.toFixed(2)}`}
                                          />
                                        )}
                                      </>
                                      {/* Cards Info */}
                                      <>
                                        {!isAgreeToPayTheDue ? null : (
                                          <View>
                                            <>
                                              {!selectedCardID ? null : (
                                                <SimpleStyleFlatList
                                                  data={cardsInfo}
                                                  horizontal={false}
                                                  inverted={false}
                                                  keyExtractor={(
                                                    listData,
                                                    index
                                                  ) => listData?.id}
                                                  keyboardShouldPersistTaps={
                                                    'never'
                                                  }
                                                  listKey={'hwo6KJjQ'}
                                                  nestedScrollEnabled={false}
                                                  numColumns={1}
                                                  onEndReachedThreshold={0.5}
                                                  renderItem={({
                                                    item,
                                                    index,
                                                  }) => {
                                                    const listData = item;
                                                    return (
                                                      <>
                                                        {/* cards container */}
                                                        <>
                                                          {!(
                                                            listData?.id ===
                                                            selectedCardID
                                                          ) ? null : (
                                                            <View
                                                              style={StyleSheet.applyWidth(
                                                                {
                                                                  flexDirection:
                                                                    'row',
                                                                  gap: 8,
                                                                },
                                                                dimensions.width
                                                              )}
                                                            >
                                                              {/* Header */}
                                                              <View
                                                                style={StyleSheet.applyWidth(
                                                                  {
                                                                    alignItems:
                                                                      'center',
                                                                    backgroundColor:
                                                                      theme
                                                                        .colors
                                                                        .text
                                                                        .strong,
                                                                    justifyContent:
                                                                      'center',
                                                                    paddingLeft: 8,
                                                                    paddingRight: 8,
                                                                    width: 120,
                                                                  },
                                                                  dimensions.width
                                                                )}
                                                              >
                                                                <Text
                                                                  accessible={
                                                                    true
                                                                  }
                                                                  selectable={
                                                                    false
                                                                  }
                                                                  {...GlobalStyles.TextStyles(
                                                                    theme
                                                                  )['Text']
                                                                    .props}
                                                                  style={StyleSheet.applyWidth(
                                                                    StyleSheet.compose(
                                                                      GlobalStyles.TextStyles(
                                                                        theme
                                                                      )['Text']
                                                                        .style,
                                                                      {
                                                                        color:
                                                                          theme
                                                                            .colors
                                                                            .background
                                                                            .brand,
                                                                        textAlign:
                                                                          'center',
                                                                        textTransform:
                                                                          'capitalize',
                                                                      }
                                                                    ),
                                                                    dimensions.width
                                                                  )}
                                                                >
                                                                  {
                                                                    'Selected\nCard'
                                                                  }
                                                                </Text>
                                                              </View>

                                                              <View
                                                                style={StyleSheet.applyWidth(
                                                                  {
                                                                    alignItems:
                                                                      'center',
                                                                    flex: 1,
                                                                    flexDirection:
                                                                      'row',
                                                                    justifyContent:
                                                                      'space-between',
                                                                  },
                                                                  dimensions.width
                                                                )}
                                                              >
                                                                <Text
                                                                  accessible={
                                                                    true
                                                                  }
                                                                  selectable={
                                                                    false
                                                                  }
                                                                  {...GlobalStyles.TextStyles(
                                                                    theme
                                                                  )['Text']
                                                                    .props}
                                                                  style={StyleSheet.applyWidth(
                                                                    GlobalStyles.TextStyles(
                                                                      theme
                                                                    )['Text']
                                                                      .style,
                                                                    dimensions.width
                                                                  )}
                                                                >
                                                                  {
                                                                    'Card No: \n******-'
                                                                  }
                                                                  {
                                                                    listData?.last4
                                                                  }
                                                                  {'\nEXP: '}
                                                                  {
                                                                    listData?.expiry_month
                                                                  }
                                                                  {'/'}
                                                                  {
                                                                    listData?.expiry_year
                                                                  }
                                                                </Text>
                                                                <Button
                                                                  accessible={
                                                                    true
                                                                  }
                                                                  iconPosition={
                                                                    'left'
                                                                  }
                                                                  onPress={() => {
                                                                    try {
                                                                      setShowCardDrawer(
                                                                        true
                                                                      );
                                                                    } catch (err) {
                                                                      console.error(
                                                                        err
                                                                      );
                                                                    }
                                                                  }}
                                                                  {...GlobalStyles.ButtonStyles(
                                                                    theme
                                                                  )['CTA']
                                                                    .props}
                                                                  style={StyleSheet.applyWidth(
                                                                    StyleSheet.compose(
                                                                      GlobalStyles.ButtonStyles(
                                                                        theme
                                                                      )['CTA']
                                                                        .style,
                                                                      {
                                                                        margin: 13,
                                                                      }
                                                                    ),
                                                                    dimensions.width
                                                                  )}
                                                                  title={
                                                                    'Change'
                                                                  }
                                                                />
                                                              </View>
                                                            </View>
                                                          )}
                                                        </>
                                                      </>
                                                    );
                                                  }}
                                                  showsHorizontalScrollIndicator={
                                                    true
                                                  }
                                                  showsVerticalScrollIndicator={
                                                    true
                                                  }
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
                                                        backgroundColor:
                                                          theme.colors.text
                                                            .strong,
                                                        justifyContent:
                                                          'center',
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
                                                                .brand,
                                                            textAlign: 'center',
                                                            textTransform:
                                                              'capitalize',
                                                          }
                                                        ),
                                                        dimensions.width
                                                      )}
                                                    >
                                                      {'Choose\nPayment'}
                                                    </Text>
                                                  </View>
                                                </Pressable>
                                              )}
                                            </>
                                          </View>
                                        )}
                                      </>
                                      <>
                                        {!selectedCardID ? null : (
                                          <View
                                            style={StyleSheet.applyWidth(
                                              { alignItems: 'center' },
                                              dimensions.width
                                            )}
                                          >
                                            <>
                                              {isAttempting ? null : (
                                                <Link
                                                  accessible={true}
                                                  onPress={() => {
                                                    const handler =
                                                      async () => {
                                                        try {
                                                          setIsAttempting(true);
                                                          const attemptRes = (
                                                            await eRYDXanoAttemptFailedPaymentPOST.mutateAsync(
                                                              {
                                                                order_id:
                                                                  ongoingOrderFetchData?.id,
                                                                pm:
                                                                  'pm-' +
                                                                  selectedCardID,
                                                              }
                                                            )
                                                          )?.json;
                                                          setIsAttempting(
                                                            false
                                                          );
                                                          const errorMsg =
                                                            attemptRes?.message;
                                                          if (errorMsg) {
                                                            showBasicFlashMessage(
                                                              errorMsg,
                                                              'error',
                                                              undefined,
                                                              undefined,
                                                              undefined,
                                                              undefined
                                                            );
                                                          } else {
                                                            showBasicFlashMessage(
                                                              'Payment success!',
                                                              'success',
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
                                                  selectable={false}
                                                  {...GlobalStyles.LinkStyles(
                                                    theme
                                                  )['Link'].props}
                                                  style={StyleSheet.applyWidth(
                                                    StyleSheet.compose(
                                                      GlobalStyles.LinkStyles(
                                                        theme
                                                      )['Link'].style,
                                                      {
                                                        color:
                                                          theme.colors
                                                            .background.danger,
                                                        textAlign: 'center',
                                                      }
                                                    ),
                                                    dimensions.width
                                                  )}
                                                  title={'Pay Now!!'}
                                                />
                                              )}
                                            </>
                                            <>
                                              {!isAttempting ? null : (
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
                                                      }
                                                    ),
                                                    dimensions.width
                                                  )}
                                                >
                                                  {'Attempting....'}
                                                </Text>
                                              )}
                                            </>
                                          </View>
                                        )}
                                      </>
                                    </View>
                                  )}
                                </>
                                {/* Order details */}
                                <>
                                  {!onGoingOrder?.id ? null : (
                                    <Button
                                      accessible={true}
                                      iconPosition={'left'}
                                      onPress={() => {
                                        try {
                                          navigation.navigate(
                                            'BottomTabNavigator',
                                            {
                                              screen: 'CustomerRyd',
                                              params: {
                                                screen:
                                                  'CustomerOnGoingOrderDetailsScreen',
                                                params: {
                                                  order_data:
                                                    ongoingOrderFetchData,
                                                },
                                              },
                                            }
                                          );
                                        } catch (err) {
                                          console.error(err);
                                        }
                                      }}
                                      {...GlobalStyles.ButtonStyles(theme)[
                                        'Button'
                                      ].props}
                                      style={StyleSheet.applyWidth(
                                        StyleSheet.compose(
                                          GlobalStyles.ButtonStyles(theme)[
                                            'Button'
                                          ].style,
                                          {
                                            backgroundColor:
                                              theme.colors.text.strong,
                                            marginBottom: 0,
                                            marginLeft: '5%',
                                            marginRight: '5%',
                                            marginTop: '40%',
                                            width: '90%',
                                          }
                                        ),
                                        dimensions.width
                                      )}
                                      title={'RYD Details'}
                                    />
                                  )}
                                </>
                              </View>
                            </View>
                          )}
                        </>
                        <View />
                        {/* View 2 */}
                        <View />
                      </View>
                    )}
                  </>
                </>
              );
            }}
          </ERYDXanoApi.FetchGetOngoingOrderDetailsForUserGET>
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
                  GlobalStyles.BottomSheetStyles(theme)['Bottom Sheet'].style,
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
                      {'Select A card From Here.'}
                    </Text>
                    <View
                      style={StyleSheet.applyWidth(
                        { width: 32 },
                        dimensions.width
                      )}
                    />
                  </View>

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
                        return <ActivityIndicator />;
                      }

                      return (
                        <>
                          {/* Cards List */}
                          <SimpleStyleFlatList
                            data={fetchData}
                            horizontal={false}
                            inverted={false}
                            keyExtractor={(cardsListData, index) =>
                              cardsListData?.id ??
                              cardsListData?.uuid ??
                              index?.toString() ??
                              JSON.stringify(cardsListData)
                            }
                            keyboardShouldPersistTaps={'never'}
                            listKey={'DYFQNdA9'}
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
                                      },
                                      dimensions.width
                                    )}
                                  >
                                    {/* Header */}
                                    <View
                                      style={StyleSheet.applyWidth(
                                        {
                                          alignItems: 'center',
                                          backgroundColor:
                                            theme.colors.text.strong,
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
                                              fontSize:
                                                dimensions.width < 400
                                                  ? 12
                                                  : undefined,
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
                        </>
                      );
                    }}
                  </ERYDXanoApi.FetchGetUserCardsGET>
                </View>
              </BottomSheet>
            )}
          </>
        </View>
      </View>
      {/* Modals */}
      <View>
        {/* Cancel Modal */}
        <Modal
          animationType={'none'}
          supportedOrientations={['portrait', 'landscape']}
          transparent={true}
          visible={showConfirmDeactivateModal}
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
                    {'Are you sure?'}
                  </Text>
                </View>
              </View>
              {/* View 3 */}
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
                      setShowConfirmDeactivateModal(false);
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
                    const handler = async () => {
                      try {
                        setIsLoading(true);
                        const cancelRes = (
                          await eRYDXanoCancelOrderPUT.mutateAsync({
                            order_id: onGoingOrder?.id,
                          })
                        )?.json;
                        if (cancelRes?.message || cancelRes?.code) {
                          showBasicFlashMessage(
                            cancelRes?.message,
                            'error',
                            undefined,
                            undefined,
                            undefined,
                            undefined
                          );
                        } else {
                          setOnGoingOrder({});
                        }

                        setIsLoading(false);
                        setShowConfirmDeactivateModal(false);
                      } catch (err) {
                        console.error(err);
                      }
                    };
                    handler();
                  }}
                  {...GlobalStyles.ButtonStyles(theme)['CTA'].props}
                  loading={isLoading}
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

        <Modal
          animationType={'none'}
          supportedOrientations={['portrait', 'landscape']}
          transparent={false}
          visible={checkingStatus}
        >
          <View
            style={StyleSheet.applyWidth(
              {
                alignItems: 'center',
                height: '100%',
                justifyContent: 'center',
                width: '100%',
              },
              dimensions.width
            )}
          >
            <Surface
              elevation={0}
              {...GlobalStyles.SurfaceStyles(theme)['Surface'].props}
              style={StyleSheet.applyWidth(
                StyleSheet.compose(
                  GlobalStyles.SurfaceStyles(theme)['Surface'].style,
                  { borderRadius: 12, height: 200, width: '65%' }
                ),
                dimensions.width
              )}
            >
              {/* Body */}
              <View
                style={StyleSheet.applyWidth(
                  {
                    alignItems: 'center',
                    flex: 1,
                    flexDirection: 'column',
                    justifyContent: 'space-between',
                  },
                  dimensions.width
                )}
              >
                <View
                  style={StyleSheet.applyWidth(
                    { alignItems: 'center', flex: 1, justifyContent: 'center' },
                    dimensions.width
                  )}
                >
                  <ActivityIndicator
                    animating={true}
                    hidesWhenStopped={true}
                    {...GlobalStyles.ActivityIndicatorStyles(theme)[
                      'Activity Indicator'
                    ].props}
                    color={theme.colors.text.strong}
                    size={'large'}
                    style={StyleSheet.applyWidth(
                      StyleSheet.compose(
                        GlobalStyles.ActivityIndicatorStyles(theme)[
                          'Activity Indicator'
                        ].style,
                        { height: 60, width: 60 }
                      ),
                      dimensions.width
                    )}
                  />
                </View>
              </View>
              {/* Header */}
              <View
                style={StyleSheet.applyWidth(
                  {
                    alignItems: 'center',
                    justifyContent: 'center',
                    paddingTop: 12,
                  },
                  dimensions.width
                )}
              >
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
                        fontSize: 16,
                        marginTop: 8,
                      }
                    ),
                    dimensions.width
                  )}
                >
                  {'Loading...'}
                </Text>
              </View>
            </Surface>
          </View>
        </Modal>
      </View>
    </ScreenContainer>
  );
};

export default withTheme(CustomerRYDScreen);

import React from 'react';
import {
  Button,
  Divider,
  Icon,
  IconButton,
  Pressable,
  ScreenContainer,
  SimpleStyleFlatList,
  SimpleStyleScrollView,
  Surface,
  withTheme,
} from '@draftbit/ui';
import { useIsFocused } from '@react-navigation/native';
import { ActivityIndicator, FlatList, Image, Text, View } from 'react-native';
import { Fetch } from 'react-request';
import * as GlobalStyles from '../GlobalStyles.js';
import * as ERYDXanoApi from '../apis/ERYDXanoApi.js';
import SideMenuBlock from '../components/SideMenuBlock';
import TopNavigationBlock from '../components/TopNavigationBlock';
import * as GlobalVariables from '../config/GlobalVariableContext';
import * as CustomCode from '../custom-files/CustomCode';
import formatTS from '../global-functions/formatTS';
import palettes from '../themes/palettes';
import Breakpoints from '../utils/Breakpoints';
import * as StyleSheet from '../utils/StyleSheet';
import imageSource from '../utils/imageSource';
import useWindowDimensions from '../utils/useWindowDimensions';

const CustomerRYDHistoryScreen = props => {
  const { theme, navigation } = props;
  const dimensions = useWindowDimensions();
  const Constants = GlobalVariables.useValues();
  const Variables = Constants;
  const [orderID, setOrderID] = React.useState(0);
  const [scanContext, setScanContext] = React.useState('');
  const [scanning, setScanning] = React.useState(false);
  const devideBy100 = amount => {
    return amount * 0.01;
  };

  return (
    <ScreenContainer scrollable={false} hasSafeArea={true}>
      <TopNavigationBlock
        isBackIconVisible={false}
        screenName={'RYD History'}
      />
      <>{!Constants['SHOW_SIDE_MENU'] ? null : <SideMenuBlock />}</>
      {/* Container */}
      <View
        style={StyleSheet.applyWidth({ paddingBottom: 74 }, dimensions.width)}
      >
        <ERYDXanoApi.FetchGetOrderHistoryForACustomerGET refetchInterval={3000}>
          {({ loading, error, data, refetchGetOrderHistoryForACustomer }) => {
            const fetchData = data?.json;
            if (loading) {
              return <ActivityIndicator />;
            }

            if (error || data?.status < 200 || data?.status >= 300) {
              return <ActivityIndicator />;
            }

            return (
              <>
                {/* Ongoing Order */}
                <SimpleStyleFlatList
                  data={fetchData}
                  horizontal={false}
                  inverted={false}
                  keyExtractor={(ongoingOrderData, index) =>
                    ongoingOrderData?.id ??
                    ongoingOrderData?.uuid ??
                    index?.toString() ??
                    JSON.stringify(ongoingOrderData)
                  }
                  listKey={'8TxeaAdt'}
                  nestedScrollEnabled={false}
                  numColumns={1}
                  onEndReachedThreshold={0.5}
                  renderItem={({ item, index }) => {
                    const ongoingOrderData = item;
                    return (
                      <>
                        {/* Pressable 2 */}
                        <Pressable
                          onPress={() => {
                            try {
                              navigation.navigate('BottomTabNavigator', {
                                screen: 'CustomerHome',
                                params: {
                                  screen: 'CustomerOrderDetailsScreen',
                                  params: { order_id: ongoingOrderData?.id },
                                },
                              });
                            } catch (err) {
                              console.error(err);
                            }
                          }}
                          activeOpacity={0.3}
                        >
                          {/* Order Info */}
                          <View
                            style={StyleSheet.applyWidth(
                              {
                                borderWidth: 1,
                                marginLeft: '3%',
                                marginRight: '3%',
                                marginTop: '3%',
                              },
                              dimensions.width
                            )}
                          >
                            {/* Container */}
                            <View
                              style={StyleSheet.applyWidth(
                                { padding: 8 },
                                dimensions.width
                              )}
                            >
                              {/* order id */}
                              <View
                                style={StyleSheet.applyWidth(
                                  {
                                    flexDirection: 'row',
                                    gap: 6,
                                    justifyContent: 'flex-start',
                                  },
                                  dimensions.width
                                )}
                              >
                                <View
                                  style={StyleSheet.applyWidth(
                                    { width: 65 },
                                    dimensions.width
                                  )}
                                >
                                  {/* title */}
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
                                    {'Order ID'}
                                  </Text>
                                </View>
                                {/* Text 2 */}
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
                                  {': #'}
                                  {ongoingOrderData?.id}
                                </Text>
                              </View>
                              {/* Date */}
                              <View
                                style={StyleSheet.applyWidth(
                                  {
                                    flexDirection: 'row',
                                    gap: 6,
                                    justifyContent: 'flex-start',
                                  },
                                  dimensions.width
                                )}
                              >
                                <View
                                  style={StyleSheet.applyWidth(
                                    { width: 65 },
                                    dimensions.width
                                  )}
                                >
                                  {/* title */}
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
                                    {'Date'}
                                  </Text>
                                </View>
                                {/* date */}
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
                                  {': '}
                                  {formatTS(
                                    ongoingOrderData?.created_at,
                                    'PPP'
                                  )}
                                </Text>
                              </View>
                              {/* Location */}
                              <>
                                {!ongoingOrderData?._location
                                  ?.address ? null : (
                                  <View
                                    style={StyleSheet.applyWidth(
                                      {
                                        flexDirection: 'row',
                                        gap: 6,
                                        justifyContent: 'flex-start',
                                        overflow: 'hidden',
                                      },
                                      dimensions.width
                                    )}
                                  >
                                    <View
                                      style={StyleSheet.applyWidth(
                                        { width: 65 },
                                        dimensions.width
                                      )}
                                    >
                                      {/* title */}
                                      <Text
                                        accessible={true}
                                        selectable={false}
                                        {...GlobalStyles.TextStyles(theme)[
                                          'Text'
                                        ].props}
                                        style={StyleSheet.applyWidth(
                                          StyleSheet.compose(
                                            GlobalStyles.TextStyles(theme)[
                                              'Text'
                                            ].style,
                                            { fontFamily: 'Poppins_500Medium' }
                                          ),
                                          dimensions.width
                                        )}
                                      >
                                        {'Location'}
                                      </Text>
                                    </View>
                                    {/* Text 2 */}
                                    <Text
                                      accessible={true}
                                      selectable={false}
                                      {...GlobalStyles.TextStyles(theme)['Text']
                                        .props}
                                      disabled={false}
                                      ellipsizeMode={'tail'}
                                      numberOfLines={2}
                                      style={StyleSheet.applyWidth(
                                        StyleSheet.compose(
                                          GlobalStyles.TextStyles(theme)['Text']
                                            .style,
                                          { textAlign: 'left' }
                                        ),
                                        dimensions.width
                                      )}
                                      suppressHighlighting={false}
                                      textBreakStrategy={'highQuality'}
                                    >
                                      {': '}
                                      {ongoingOrderData?._location?.title}
                                    </Text>
                                  </View>
                                )}
                              </>
                              <SimpleStyleFlatList
                                data={
                                  ongoingOrderData?._vehicle_rental_of_order
                                }
                                horizontal={false}
                                inverted={false}
                                keyExtractor={(listData, index) =>
                                  listData?.id ??
                                  listData?.uuid ??
                                  index?.toString() ??
                                  JSON.stringify(listData)
                                }
                                keyboardShouldPersistTaps={'never'}
                                listKey={JSON.stringify(
                                  ongoingOrderData?._vehicle_rental_of_order
                                )}
                                nestedScrollEnabled={false}
                                numColumns={1}
                                onEndReachedThreshold={0.5}
                                renderItem={({ item, index }) => {
                                  const listData = item;
                                  return (
                                    <>
                                      {/* Duration */}
                                      <>
                                        {!(index < 1) ? null : (
                                          <View
                                            style={StyleSheet.applyWidth(
                                              {
                                                flexDirection: 'row',
                                                gap: 6,
                                                justifyContent: 'flex-start',
                                              },
                                              dimensions.width
                                            )}
                                          >
                                            <View
                                              style={StyleSheet.applyWidth(
                                                { width: 65 },
                                                dimensions.width
                                              )}
                                            >
                                              {/* Title */}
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
                                                      fontFamily:
                                                        'Poppins_500Medium',
                                                    }
                                                  ),
                                                  dimensions.width
                                                )}
                                              >
                                                {'Duration'}
                                              </Text>
                                            </View>
                                            {/* Text 2 */}
                                            <Text
                                              accessible={true}
                                              selectable={false}
                                              {...GlobalStyles.TextStyles(
                                                theme
                                              )['Text'].props}
                                              style={StyleSheet.applyWidth(
                                                GlobalStyles.TextStyles(theme)[
                                                  'Text'
                                                ].style,
                                                dimensions.width
                                              )}
                                            >
                                              {': '}
                                              {listData?.duration}
                                              {' Minute'}
                                            </Text>
                                          </View>
                                        )}
                                      </>
                                    </>
                                  );
                                }}
                                showsHorizontalScrollIndicator={true}
                                showsVerticalScrollIndicator={true}
                              />
                            </View>
                            {/* View Details */}
                            <View
                              style={StyleSheet.applyWidth(
                                {
                                  alignItems: 'center',
                                  backgroundColor: theme.colors.text.strong,
                                  flexDirection: 'row',
                                  justifyContent: 'center',
                                },
                                dimensions.width
                              )}
                            >
                              <Icon
                                size={24}
                                color={theme.colors.background.brand}
                                name={
                                  'MaterialCommunityIcons/gesture-double-tap'
                                }
                              />
                              <Text
                                accessible={true}
                                selectable={false}
                                {...GlobalStyles.TextStyles(theme)['Text']
                                  .props}
                                style={StyleSheet.applyWidth(
                                  StyleSheet.compose(
                                    GlobalStyles.TextStyles(theme)['Text']
                                      .style,
                                    { color: theme.colors.background.brand }
                                  ),
                                  dimensions.width
                                )}
                              >
                                {'View Details'}
                              </Text>
                            </View>
                          </View>
                        </Pressable>
                      </>
                    );
                  }}
                  showsHorizontalScrollIndicator={true}
                  showsVerticalScrollIndicator={true}
                  keyboardShouldPersistTaps={'always'}
                />
                {/* No items found */}
                <>
                  {!(fetchData?.length === 0) ? null : (
                    <View>
                      <Text
                        accessible={true}
                        selectable={false}
                        {...GlobalStyles.TextStyles(theme)['Text'].props}
                        style={StyleSheet.applyWidth(
                          StyleSheet.compose(
                            GlobalStyles.TextStyles(theme)['Text'].style,
                            {
                              fontFamily: 'Poppins_500Medium',
                              marginTop: '30%',
                              textAlign: 'center',
                            }
                          ),
                          dimensions.width
                        )}
                      >
                        {'No RYD Found'}
                      </Text>
                    </View>
                  )}
                </>
              </>
            );
          }}
        </ERYDXanoApi.FetchGetOrderHistoryForACustomerGET>
      </View>
    </ScreenContainer>
  );
};

export default withTheme(CustomerRYDHistoryScreen);

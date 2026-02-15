import React from 'react';
import {
  BottomSheet,
  Icon,
  IconButton,
  Link,
  ScreenContainer,
  SimpleStyleFlatList,
  SimpleStyleScrollView,
  withTheme,
} from '@draftbit/ui';
import { useIsFocused } from '@react-navigation/native';
import { ActivityIndicator, Image, Text, View } from 'react-native';
import { Fetch } from 'react-request';
import * as GlobalStyles from '../GlobalStyles.js';
import * as ERYDXanoApi from '../apis/ERYDXanoApi.js';
import SideMenuBlock from '../components/SideMenuBlock';
import TopNavigationBlock from '../components/TopNavigationBlock';
import * as GlobalVariables from '../config/GlobalVariableContext';
import * as CustomCode from '../custom-files/CustomCode';
import * as Timer from '../custom-files/Timer';
import calculateTotalRentalCosts from '../global-functions/calculateTotalRentalCosts';
import formatTS from '../global-functions/formatTS';
import palettes from '../themes/palettes';
import * as Utils from '../utils';
import Breakpoints from '../utils/Breakpoints';
import * as StyleSheet from '../utils/StyleSheet';
import imageSource from '../utils/imageSource';
import useWindowDimensions from '../utils/useWindowDimensions';

const defaultProps = { order_data: {} };

const CustomerOnGoingOrderDetailsScreen = props => {
  const { theme, navigation } = props;
  const dimensions = useWindowDimensions();
  const Constants = GlobalVariables.useValues();
  const Variables = Constants;
  const [costObj, setCostObj] = React.useState({});
  const [date, setDate] = React.useState('');
  const [discountPrice, setDiscountPrice] = React.useState(0);
  const [duration_time, setDuration_time] = React.useState(60);
  const [orderDetails, setOrderDetails] = React.useState({});
  const [rydFeeTotal, setRydFeeTotal] = React.useState(0);
  const [ryd_starts_time, setRyd_starts_time] = React.useState(0);
  const [showTransactions, setShowTransactions] = React.useState(false);
  const [start_time_and_date, setStart_time_and_date] = React.useState({});
  const [sumTotal, setSumTotal] = React.useState(0);
  const [time, setTime] = React.useState('');
  const [time_st, setTime_st] = React.useState(0);
  const [useCoupon, setUseCoupon] = React.useState(false);
  React.useMemo(() => {
    // console.log('calculating breakdown')
    const result = calculateTotalRentalCosts(Constants);
    setCostObj(result);
  }, [Constants.ONGOING_ORDER_DATA]);
  const isFocused = useIsFocused();
  React.useEffect(() => {
    try {
      if (!isFocused) {
        return;
      }
      const result = calculateTotalRentalCosts(Variables);
      setCostObj(result);
      if (!(props.route?.params?.order_data ?? defaultProps.order_data)) {
        navigation.navigate('BottomTabNavigator', {
          screen: 'CustomerRyd',
          params: { screen: 'CustomerRYDScreen' },
        });
      } else {
      }
    } catch (err) {
      console.error(err);
    }
  }, [isFocused]);

  return (
    <ScreenContainer scrollable={false} hasSafeArea={true}>
      <TopNavigationBlock screenName={'Order Details'} />
      <>{!Constants['SHOW_SIDE_MENU'] ? null : <SideMenuBlock />}</>
      <SimpleStyleScrollView
        bounces={true}
        horizontal={false}
        keyboardShouldPersistTaps={'never'}
        nestedScrollEnabled={false}
        showsHorizontalScrollIndicator={true}
        showsVerticalScrollIndicator={true}
        style={StyleSheet.applyWidth(
          { paddingBottom: '10%' },
          dimensions.width
        )}
      >
        {/* Container */}
        <View
          style={StyleSheet.applyWidth(
            { marginLeft: '3%', marginRight: '3%', marginTop: 20 },
            dimensions.width
          )}
        >
          {/* Title Section */}
          <View
            style={StyleSheet.applyWidth(
              { alignItems: 'center', flexDirection: 'row', width: '100%' },
              dimensions.width
            )}
          >
            {/* Details */}
            <View style={StyleSheet.applyWidth({ flex: 1 }, dimensions.width)}>
              {/* Order Id */}
              <View
                style={StyleSheet.applyWidth(
                  { flexDirection: 'row' },
                  dimensions.width
                )}
              >
                <Text
                  accessible={true}
                  selectable={false}
                  {...GlobalStyles.TextStyles(theme)['Text'].props}
                  style={StyleSheet.applyWidth(
                    StyleSheet.compose(
                      GlobalStyles.TextStyles(theme)['Text'].style,
                      { fontFamily: 'Poppins_600SemiBold' }
                    ),
                    dimensions.width
                  )}
                >
                  {'Order ID : '}
                </Text>
                {/* View 2 */}
                <View>
                  <Text
                    accessible={true}
                    selectable={false}
                    {...GlobalStyles.TextStyles(theme)['Text'].props}
                    style={StyleSheet.applyWidth(
                      GlobalStyles.TextStyles(theme)['Text'].style,
                      dimensions.width
                    )}
                  >
                    {'#'}
                    {Constants['ONGOING_ORDER_DATA']?.id}
                  </Text>
                </View>
              </View>
              {/* Date */}
              <>
                {!Constants['ONGOING_ORDER_DATA']?.created_at ? null : (
                  <View
                    style={StyleSheet.applyWidth(
                      { flexDirection: 'row' },
                      dimensions.width
                    )}
                  >
                    {/* Text 2 */}
                    <Text
                      accessible={true}
                      selectable={false}
                      {...GlobalStyles.TextStyles(theme)['Text'].props}
                      style={StyleSheet.applyWidth(
                        StyleSheet.compose(
                          GlobalStyles.TextStyles(theme)['Text'].style,
                          { fontFamily: 'Poppins_600SemiBold' }
                        ),
                        dimensions.width
                      )}
                    >
                      {'Date : '}
                    </Text>
                    {/* View 3 */}
                    <View>
                      {/* Text 2 */}
                      <Text
                        accessible={true}
                        selectable={false}
                        {...GlobalStyles.TextStyles(theme)['Text'].props}
                        style={StyleSheet.applyWidth(
                          GlobalStyles.TextStyles(theme)['Text'].style,
                          dimensions.width
                        )}
                      >
                        {' '}
                        {formatTS(
                          Constants['ONGOING_ORDER_DATA']?.created_at,
                          'PPP'
                        )}
                      </Text>
                    </View>
                  </View>
                )}
              </>
              {/* Location */}
              <>
                {!Constants['ONGOING_ORDER_DATA']?._location ? null : (
                  <View
                    style={StyleSheet.applyWidth(
                      { alignItems: 'flex-start', flexDirection: 'row' },
                      dimensions.width
                    )}
                  >
                    {/* View 2 */}
                    <View>
                      {/* Text 5 */}
                      <Text
                        accessible={true}
                        selectable={false}
                        {...GlobalStyles.TextStyles(theme)['Text'].props}
                        style={StyleSheet.applyWidth(
                          StyleSheet.compose(
                            GlobalStyles.TextStyles(theme)['Text'].style,
                            { fontFamily: 'Poppins_600SemiBold' }
                          ),
                          dimensions.width
                        )}
                      >
                        {'Location : '}
                      </Text>
                    </View>

                    <View
                      style={StyleSheet.applyWidth(
                        { width: '60%' },
                        dimensions.width
                      )}
                    >
                      {/* Text 5 */}
                      <Text
                        accessible={true}
                        selectable={false}
                        {...GlobalStyles.TextStyles(theme)['Text'].props}
                        numberOfLines={2}
                        style={StyleSheet.applyWidth(
                          GlobalStyles.TextStyles(theme)['Text'].style,
                          dimensions.width
                        )}
                        textBreakStrategy={'highQuality'}
                      >
                        {Constants['ONGOING_ORDER_DATA']?._location?.title}
                        {'\n'}
                      </Text>
                    </View>
                  </View>
                )}
              </>
            </View>
          </View>
          {/* Total Amount */}
          <View
            style={StyleSheet.applyWidth(
              { marginBottom: 6, marginTop: 6 },
              dimensions.width
            )}
          >
            {/* Header */}
            <View
              style={StyleSheet.applyWidth(
                { backgroundColor: palettes.App.Primary, width: '100%' },
                dimensions.width
              )}
            >
              <Text
                accessible={true}
                selectable={false}
                {...GlobalStyles.TextStyles(theme)['Text'].props}
                style={StyleSheet.applyWidth(
                  StyleSheet.compose(
                    GlobalStyles.TextStyles(theme)['Text'].style,
                    {
                      color: theme.colors.background.brand,
                      fontFamily: 'Poppins_600SemiBold',
                      textAlign: 'center',
                    }
                  ),
                  dimensions.width
                )}
              >
                {'Payment Details'}
              </Text>
            </View>
            {/* View 2 */}
            <View
              style={StyleSheet.applyWidth(
                {
                  borderLeftWidth: 1,
                  borderRightWidth: 1,
                  flexDirection: 'row',
                  gap: 8,
                },
                dimensions.width
              )}
            >
              <View
                style={StyleSheet.applyWidth(
                  {
                    alignItems: 'flex-end',
                    borderRightWidth: 1,
                    gap: 5,
                    paddingRight: 6,
                    width: '50%',
                  },
                  dimensions.width
                )}
              >
                {/* RYD Fee */}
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
                  {'Your RYD'}
                </Text>
                {/* Incurance Fee */}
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
                  {'Insurance'}
                </Text>
                {/* Tax Fee */}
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
                  {'Tax'}
                </Text>
                {/* Damage Fee */}
                <>
                  {!(costObj?.totalDamageFee > 0) ? null : (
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
                      {'Damage'}
                    </Text>
                  )}
                </>
              </View>
              {/* View 2 */}
              <View
                style={StyleSheet.applyWidth(
                  { alignItems: 'flex-start', gap: 5, width: '50%' },
                  dimensions.width
                )}
              >
                {/* RYD Fee $ */}
                <Text
                  accessible={true}
                  selectable={false}
                  {...GlobalStyles.TextStyles(theme)['Text'].props}
                  style={StyleSheet.applyWidth(
                    GlobalStyles.TextStyles(theme)['Text'].style,
                    dimensions.width
                  )}
                >
                  {'$'}
                  {costObj?.totalVehicleCost}
                </Text>
                {/* Insurance Fee $ */}
                <Text
                  accessible={true}
                  selectable={false}
                  {...GlobalStyles.TextStyles(theme)['Text'].props}
                  style={StyleSheet.applyWidth(
                    GlobalStyles.TextStyles(theme)['Text'].style,
                    dimensions.width
                  )}
                >
                  {'$'}
                  {costObj?.totalInsurance}
                </Text>
                {/* Tax Fee $ */}
                <Text
                  accessible={true}
                  selectable={false}
                  {...GlobalStyles.TextStyles(theme)['Text'].props}
                  style={StyleSheet.applyWidth(
                    GlobalStyles.TextStyles(theme)['Text'].style,
                    dimensions.width
                  )}
                >
                  {'$'}
                  {costObj?.totalTax}
                </Text>
                {/* Damage $ */}
                <>
                  {!(costObj?.totalDamageFee > 0) ? null : (
                    <Text
                      accessible={true}
                      selectable={false}
                      {...GlobalStyles.TextStyles(theme)['Text'].props}
                      style={StyleSheet.applyWidth(
                        GlobalStyles.TextStyles(theme)['Text'].style,
                        dimensions.width
                      )}
                    >
                      {'$'}
                      {costObj?.totalDamageFee}
                    </Text>
                  )}
                </>
              </View>
            </View>
            {/* Total container */}
            <View
              style={StyleSheet.applyWidth(
                { borderWidth: 1, flexDirection: 'row', gap: 8 },
                dimensions.width
              )}
            >
              <View
                style={StyleSheet.applyWidth(
                  {
                    alignItems: 'flex-end',
                    backgroundColor: palettes.App.Primary,
                    paddingRight: 6,
                    width: '50%',
                  },
                  dimensions.width
                )}
              >
                {/* Total Fee */}
                <Text
                  accessible={true}
                  selectable={false}
                  {...GlobalStyles.TextStyles(theme)['Text'].props}
                  style={StyleSheet.applyWidth(
                    StyleSheet.compose(
                      GlobalStyles.TextStyles(theme)['Text'].style,
                      {
                        color: theme.colors.background.brand,
                        fontFamily: 'Poppins_700Bold',
                      }
                    ),
                    dimensions.width
                  )}
                >
                  {'Total'}
                </Text>
              </View>
              {/* View 2 */}
              <View
                style={StyleSheet.applyWidth(
                  { width: '50%' },
                  dimensions.width
                )}
              >
                {/* Total Fee $ */}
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
                  {'$'}
                  {costObj?.totalCalculatedCost}
                </Text>
              </View>
            </View>
          </View>
          {/* Vahicle Cards */}
          <View style={StyleSheet.applyWidth({ gap: 4 }, dimensions.width)}>
            {/* Vahicles Title */}
            <View>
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
                {'Rented Vehicles: '}
              </Text>
            </View>
            <SimpleStyleFlatList
              data={Constants['ONGOING_ORDER_DATA']?._vehicle_rental_of_order}
              horizontal={false}
              inverted={false}
              keyExtractor={(listData, index) =>
                listData?.id ??
                listData?.uuid ??
                index?.toString() ??
                JSON.stringify(listData)
              }
              keyboardShouldPersistTaps={'never'}
              listKey={'LbcViU61'}
              nestedScrollEnabled={false}
              numColumns={1}
              onEndReachedThreshold={0.5}
              renderItem={({ item, index }) => {
                const listData = item;
                return (
                  <View
                    onLayout={event => {
                      try {
                        setRyd_starts_time(
                          (() => {
                            const e = listData?.started_at;
                            console.log(e);
                            return e;
                          })()
                        );
                      } catch (err) {
                        console.error(err);
                      }
                    }}
                  >
                    <>
                      {!(listData?.started_at && !listData?.ended_at) ? null : (
                        <Utils.CustomCodeErrorBoundary>
                          <Timer.CountdownTimer
                            startTime={listData?.started_at}
                            duration={listData?.duration}
                            theme={props.theme}
                          />
                        </Utils.CustomCodeErrorBoundary>
                      )}
                    </>
                    {/* Card Container */}
                    <View
                      style={StyleSheet.applyWidth(
                        {
                          borderWidth: 1,
                          flexDirection: 'row',
                          gap: 4,
                          marginBottom: 16,
                          padding: 6,
                        },
                        dimensions.width
                      )}
                    >
                      {/* Image */}
                      <View>
                        <Image
                          resizeMode={'cover'}
                          {...GlobalStyles.ImageStyles(theme)['Image'].props}
                          source={imageSource(
                            `${listData?._model?.image?.url}`
                          )}
                          style={StyleSheet.applyWidth(
                            GlobalStyles.ImageStyles(theme)['Image'].style,
                            dimensions.width
                          )}
                        />
                      </View>
                      {/* Details */}
                      <View
                        style={StyleSheet.applyWidth(
                          { justifyContent: 'center', padding: 4 },
                          dimensions.width
                        )}
                      >
                        {/* Time */}
                        <>
                          {!listData?.started_at ? null : (
                            <View>
                              <View>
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
                                  {'Start time :\n'}
                                </Text>
                              </View>
                              {/* View 2 */}
                              <View>
                                <>
                                  {!listData?.started_at ? null : (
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
                                      {formatTS(listData?.started_at, 'p PPP')}
                                    </Text>
                                  )}
                                </>
                                {/* Text 2 */}
                                <>
                                  {listData?.started_at ? null : (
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
                                      {'Starting Soon'}
                                    </Text>
                                  )}
                                </>
                              </View>
                            </View>
                          )}
                        </>
                        {/* Time 2 */}
                        <>
                          {!listData?.ends_at ? null : (
                            <View>
                              <View>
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
                                  {'End time :\n'}
                                </Text>
                              </View>
                              {/* View 2 */}
                              <View>
                                <>
                                  {!listData?.started_at ? null : (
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
                                      {formatTS(listData?.ends_at, 'p PPP')}
                                    </Text>
                                  )}
                                </>
                              </View>
                            </View>
                          )}
                        </>
                        {/* Raider */}
                        <View
                          style={StyleSheet.applyWidth(
                            { flexDirection: 'row', gap: 6 },
                            dimensions.width
                          )}
                        >
                          {/* Title */}
                          <View
                            style={StyleSheet.applyWidth(
                              { flexDirection: 'row' },
                              dimensions.width
                            )}
                          >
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
                              {'RYDer(s) :'}
                            </Text>

                            <View
                              style={StyleSheet.applyWidth(
                                { flexWrap: 'wrap' },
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
                                    { textTransform: 'capitalize' }
                                  ),
                                  dimensions.width
                                )}
                              >
                                {listData?._rider?.first_name}{' '}
                                {listData?._rider?.last_name}{' '}
                              </Text>
                              {/* Text 2 */}
                              <>
                                {!listData?._rider2 ? null : (
                                  <Text
                                    accessible={true}
                                    selectable={false}
                                    {...GlobalStyles.TextStyles(theme)['Text']
                                      .props}
                                    style={StyleSheet.applyWidth(
                                      StyleSheet.compose(
                                        GlobalStyles.TextStyles(theme)['Text']
                                          .style,
                                        { textTransform: 'capitalize' }
                                      ),
                                      dimensions.width
                                    )}
                                  >
                                    {', '}
                                    {listData?._rider2?.first_name}{' '}
                                    {listData?._rider2?.last_name}{' '}
                                  </Text>
                                )}
                              </>
                            </View>
                          </View>
                          {/* Name */}
                          <View>
                            {/* Text 2 */}
                            <>
                              {!listData?.rider2_id ? null : (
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
                                  {null}
                                </Text>
                              )}
                            </>
                          </View>
                        </View>
                      </View>
                    </View>
                  </View>
                );
              }}
              showsHorizontalScrollIndicator={true}
              showsVerticalScrollIndicator={true}
              style={StyleSheet.applyWidth({ gap: 6 }, dimensions.width)}
            />
          </View>
        </View>
      </SimpleStyleScrollView>

      <ERYDXanoApi.FetchGetOngoingOrderDetailsForUserGET
        handlers={{
          onData: fetchData => {
            try {
              console.log(fetchData);
            } catch (err) {
              console.error(err);
            }
          },
        }}
        refetchInterval={2000}
      >
        {({ loading, error, data, refetchGetOngoingOrderDetailsForUser }) => {
          const fetchData = data?.json;
          if (loading) {
            return <ActivityIndicator />;
          }

          if (error || data?.status < 200 || data?.status >= 300) {
            return <ActivityIndicator />;
          }

          return (
            <>
              {!!fetchData ? null : (
                <View
                  onLayout={event => {
                    try {
                      navigation.navigate('BottomTabNavigator', {
                        screen: 'CustomerRyd',
                        params: {
                          screen: 'CustomerRYDScreen',
                          params: { end_ryd: true },
                        },
                      });
                    } catch (err) {
                      console.error(err);
                    }
                  }}
                />
              )}
            </>
          );
        }}
      </ERYDXanoApi.FetchGetOngoingOrderDetailsForUserGET>
      {/* Bottom Sheet For Transaction */}
      <>
        {!showTransactions ? null : (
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
            <View
              style={StyleSheet.applyWidth(
                { gap: 12, padding: 20 },
                dimensions.width
              )}
            >
              {/* Title */}
              <View>
                <Text
                  accessible={true}
                  selectable={false}
                  {...GlobalStyles.TextStyles(theme)['Text'].props}
                  style={StyleSheet.applyWidth(
                    StyleSheet.compose(
                      GlobalStyles.TextStyles(theme)['Text'].style,
                      {
                        fontFamily: 'Poppins_600SemiBold',
                        fontSize: 18,
                        textAlign: 'center',
                      }
                    ),
                    dimensions.width
                  )}
                >
                  {'Transactions'}
                </Text>
              </View>

              <ERYDXanoApi.FetchGetTransactionsGET
                order_id={(() => {
                  const e = Constants['ONGOING_ORDER_DATA']?.id;
                  console.log(e);
                  return e;
                })()}
              >
                {({ loading, error, data, refetchGetTransactions }) => {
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
                      keyExtractor={(listData, index) =>
                        listData?.id ??
                        listData?.uuid ??
                        index?.toString() ??
                        JSON.stringify(listData)
                      }
                      keyboardShouldPersistTaps={'never'}
                      listKey={'gyXPQFkB'}
                      nestedScrollEnabled={false}
                      numColumns={1}
                      onEndReachedThreshold={0.5}
                      renderItem={({ item, index }) => {
                        const listData = item;
                        return (
                          <>
                            {/* Transations */}
                            <View
                              style={StyleSheet.applyWidth(
                                { flexDirection: 'row' },
                                dimensions.width
                              )}
                            >
                              {/* Icons */}
                              <View
                                style={StyleSheet.applyWidth(
                                  {
                                    backgroundColor: theme.colors.text.strong,
                                    padding: 12,
                                  },
                                  dimensions.width
                                )}
                              >
                                <Icon
                                  size={24}
                                  color={theme.colors.background.brand}
                                  name={'FontAwesome/money'}
                                />
                              </View>
                              {/* Values */}
                              <View
                                style={StyleSheet.applyWidth(
                                  {
                                    borderWidth: 1,
                                    flex: 1,
                                    justifyContent: 'center',
                                    paddingLeft: 16,
                                  },
                                  dimensions.width
                                )}
                              >
                                {/* T Amount */}
                                <View
                                  style={StyleSheet.applyWidth(
                                    { flexDirection: 'row', gap: 4 },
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
                                        { fontFamily: 'Poppins_600SemiBold' }
                                      ),
                                      dimensions.width
                                    )}
                                  >
                                    {'Transaction Amount :'}
                                  </Text>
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
                                    {'$ '}
                                    {(listData?.amount / 100)?.toFixed(2)}
                                  </Text>
                                </View>
                                {/* T Status */}
                                <View
                                  style={StyleSheet.applyWidth(
                                    { flexDirection: 'row', gap: 4 },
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
                                        { fontFamily: 'Poppins_600SemiBold' }
                                      ),
                                      dimensions.width
                                    )}
                                  >
                                    {'Transaction Status :'}
                                  </Text>
                                  {/* Text 2 */}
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
                                          color:
                                            listData?.status === 'error'
                                              ? palettes.Brand.Error
                                              : palettes.App['App Green'],
                                        }
                                      ),
                                      dimensions.width
                                    )}
                                  >
                                    {listData?.status}
                                  </Text>
                                </View>
                              </View>
                            </View>
                          </>
                        );
                      }}
                      showsHorizontalScrollIndicator={true}
                      showsVerticalScrollIndicator={true}
                      style={StyleSheet.applyWidth(
                        { gap: 12 },
                        dimensions.width
                      )}
                    />
                  );
                }}
              </ERYDXanoApi.FetchGetTransactionsGET>
              <IconButton
                onPress={() => {
                  try {
                    setShowTransactions(false);
                  } catch (err) {
                    console.error(err);
                  }
                }}
                size={32}
                color={palettes.App.Primary}
                icon={'AntDesign/close'}
                style={StyleSheet.applyWidth(
                  { position: 'absolute', top: 0 },
                  dimensions.width
                )}
              />
            </View>
          </BottomSheet>
        )}
      </>
    </ScreenContainer>
  );
};

export default withTheme(CustomerOnGoingOrderDetailsScreen);

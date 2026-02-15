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
import calculateCostForDetails from '../global-functions/calculateCostForDetails';
import formatTS from '../global-functions/formatTS';
import totalAfterRefund from '../global-functions/totalAfterRefund';
import palettes from '../themes/palettes';
import Breakpoints from '../utils/Breakpoints';
import * as StyleSheet from '../utils/StyleSheet';
import imageSource from '../utils/imageSource';
import useWindowDimensions from '../utils/useWindowDimensions';

const defaultProps = { order_id: 440 };

const CustomerOrderDetailsScreen = props => {
  const { theme } = props;
  const dimensions = useWindowDimensions();
  const Constants = GlobalVariables.useValues();
  const Variables = Constants;
  const [date, setDate] = React.useState('');
  const [discountPrice, setDiscountPrice] = React.useState(0);
  const [payment_details, setPayment_details] = React.useState({});
  const [pyments, setPyments] = React.useState({});
  const [refundAmount, setRefundAmount] = React.useState(0);
  const [rydFeeTotal, setRydFeeTotal] = React.useState(0);
  const [showTransactions, setShowTransactions] = React.useState(false);
  const [sumTotal, setSumTotal] = React.useState(0);
  const [time, setTime] = React.useState('');
  const [useCoupon, setUseCoupon] = React.useState(false);

  return (
    <ScreenContainer scrollable={false} hasSafeArea={true}>
      <TopNavigationBlock
        isBackIconVisible={false}
        screenName={'Order Details'}
      />
      <>{!Constants['SHOW_SIDE_MENU'] ? null : <SideMenuBlock />}</>
      <ERYDXanoApi.FetchGetASpecificOrderDetailsGET
        handlers={{
          onData: fetchData => {
            try {
              const pymnts = calculateCostForDetails(
                Variables,
                (() => {
                  const e = fetchData?._vehicle_rental_of_order;
                  console.log('inp', e);
                  return e;
                })()
              );
              setPyments(
                (() => {
                  const e = pymnts;
                  console.log(e);
                  return e;
                })()
              );
              /* hidden 'Log to Console' action */
            } catch (err) {
              console.error(err);
            }
          },
        }}
        order_id={props.route?.params?.order_id ?? defaultProps.order_id}
      >
        {({ loading, error, data, refetchGetASpecificOrderDetails }) => {
          const fetchData = data?.json;
          if (loading) {
            return <ActivityIndicator />;
          }

          if (error || data?.status < 200 || data?.status >= 300) {
            return <ActivityIndicator />;
          }

          return (
            <>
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
                    { justifyContent: 'center', width: '100%' },
                    dimensions.width
                  )}
                >
                  {/* Order Id */}
                  <View
                    style={StyleSheet.applyWidth(
                      { flexDirection: 'row' },
                      dimensions.width
                    )}
                  >
                    <View
                      style={StyleSheet.applyWidth(
                        { width: 65 },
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
                        {'Order ID'}
                      </Text>
                    </View>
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
                      {': #'}
                      {fetchData?.id}
                    </Text>
                  </View>
                  {/* date */}
                  <View
                    style={StyleSheet.applyWidth(
                      { flexDirection: 'row' },
                      dimensions.width
                    )}
                  >
                    <View
                      style={StyleSheet.applyWidth(
                        { width: 65 },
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
                            { fontFamily: 'Poppins_500Medium' }
                          ),
                          dimensions.width
                        )}
                      >
                        {'Date'}
                      </Text>
                    </View>
                    {/* Text 3 */}
                    <Text
                      accessible={true}
                      selectable={false}
                      {...GlobalStyles.TextStyles(theme)['Text'].props}
                      style={StyleSheet.applyWidth(
                        GlobalStyles.TextStyles(theme)['Text'].style,
                        dimensions.width
                      )}
                    >
                      {': '}
                      {formatTS(fetchData?.created_at, 'PPP')}
                    </Text>
                  </View>
                  {/* Location */}
                  <>
                    {!fetchData?._location ? null : (
                      <View
                        style={StyleSheet.applyWidth(
                          { flexDirection: 'row', overflow: 'hidden' },
                          dimensions.width
                        )}
                      >
                        <View
                          style={StyleSheet.applyWidth(
                            { width: 65 },
                            dimensions.width
                          )}
                        >
                          {/* Text 5 */}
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
                            {'Location'}
                          </Text>
                        </View>
                        {/* Text 6 */}
                        <Text
                          accessible={true}
                          selectable={false}
                          {...GlobalStyles.TextStyles(theme)['Text'].props}
                          style={StyleSheet.applyWidth(
                            GlobalStyles.TextStyles(theme)['Text'].style,
                            dimensions.width
                          )}
                        >
                          {': '}
                          {fetchData?._location?.title}
                        </Text>
                      </View>
                    )}
                  </>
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
                        { alignItems: 'flex-end', gap: 5, width: '50%' },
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
                        {!(pyments?.totalDamageFee > 0) ? null : (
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
                            {'Damage: '}
                          </Text>
                        )}
                      </>
                      {/* Overdue Charge */}
                      <>
                        {!(pyments?.totalOverDue > 0) ? null : (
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
                            {'Overdue Charge'}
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
                        {':   $'}
                        {pyments?.totalVehicleCost}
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
                        {':   $'}
                        {pyments?.totalInsurance}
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
                        {':   $'}
                        {pyments?.totalTax}
                      </Text>
                      {/* Damage $ */}
                      <>
                        {!(pyments?.totalDamageFee > 0) ? null : (
                          <Text
                            accessible={true}
                            selectable={false}
                            {...GlobalStyles.TextStyles(theme)['Text'].props}
                            style={StyleSheet.applyWidth(
                              GlobalStyles.TextStyles(theme)['Text'].style,
                              dimensions.width
                            )}
                          >
                            {':   $'}
                            {pyments?.totalDamageFee}
                          </Text>
                        )}
                      </>
                      {/* Overdue Charge $ */}
                      <>
                        {!pyments?.totalOverDue ? null : (
                          <Text
                            accessible={true}
                            selectable={false}
                            {...GlobalStyles.TextStyles(theme)['Text'].props}
                            style={StyleSheet.applyWidth(
                              GlobalStyles.TextStyles(theme)['Text'].style,
                              dimensions.width
                            )}
                          >
                            {':   $'}
                            {pyments?.totalOverDue}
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
                          width: '52%',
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
                        {'Total  '}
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
                        {pyments?.totalCalculatedCost}
                      </Text>
                    </View>
                  </View>
                  {/* Refund container */}
                  <>
                    {!fetchData?.refund_amount_cents ? null : (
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
                              paddingRight: 8,
                              width: '50%',
                            },
                            dimensions.width
                          )}
                        >
                          {/* Refunded */}
                          <Text
                            accessible={true}
                            selectable={false}
                            {...GlobalStyles.TextStyles(theme)['Text'].props}
                            style={StyleSheet.applyWidth(
                              StyleSheet.compose(
                                GlobalStyles.TextStyles(theme)['Text'].style,
                                {
                                  color: theme.colors.text.strong,
                                  fontFamily: 'Poppins_700Bold',
                                }
                              ),
                              dimensions.width
                            )}
                          >
                            {'Refunded'}
                          </Text>
                        </View>
                        {/* View 2 */}
                        <View
                          style={StyleSheet.applyWidth(
                            { width: '50%' },
                            dimensions.width
                          )}
                        >
                          {/* Refunded Amount $ */}
                          <Text
                            accessible={true}
                            selectable={false}
                            {...GlobalStyles.TextStyles(theme)['Text'].props}
                            style={StyleSheet.applyWidth(
                              StyleSheet.compose(
                                GlobalStyles.TextStyles(theme)['Text'].style,
                                {
                                  color: [
                                    {
                                      minWidth: Breakpoints.Mobile,
                                      value: palettes.App['Custom Color_20'],
                                    },
                                    {
                                      minWidth: Breakpoints.Mobile,
                                      value: fetchData?.refund_proceed_date
                                        ? palettes.App['Custom Color_20']
                                        : palettes.App['Custom Color_13'],
                                    },
                                  ],
                                  fontFamily: 'Poppins_700Bold',
                                }
                              ),
                              dimensions.width
                            )}
                          >
                            {'-$'}
                            {(
                              (fetchData?.refund_amount_cents +
                                fetchData?.refund_tax) /
                              100
                            )?.toFixed(2)}{' '}
                            {fetchData?.refund_proceed_date
                              ? undefined
                              : '(pending)'}
                          </Text>
                        </View>
                      </View>
                    )}
                  </>
                  {/* Total container after refund */}
                  <>
                    {!fetchData?.refund_amount_cents ? null : (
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
                              backgroundColor: theme.colors.text.strong,
                              paddingRight: 8,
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
                                  textTransform: 'capitalize',
                                }
                              ),
                              dimensions.width
                            )}
                          >
                            {'Total (after refund)'}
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
                            {totalAfterRefund(
                              pyments?.totalCalculatedCost,
                              (fetchData?.refund_amount_cents +
                                fetchData?.refund_tax) /
                                100
                            )}
                          </Text>
                        </View>
                      </View>
                    )}
                  </>
                </View>
                {/* Vahicle Cards */}
                <View
                  style={StyleSheet.applyWidth({ gap: 4 }, dimensions.width)}
                >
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

                  <SimpleStyleScrollView
                    bounces={true}
                    horizontal={false}
                    keyboardShouldPersistTaps={'never'}
                    nestedScrollEnabled={false}
                    showsHorizontalScrollIndicator={true}
                    showsVerticalScrollIndicator={true}
                    style={StyleSheet.applyWidth(
                      { marginBottom: 64 },
                      dimensions.width
                    )}
                  >
                    <SimpleStyleFlatList
                      data={(() => {
                        const e = fetchData?._vehicle_rental_of_order;
                        console.log(e);
                        return e;
                      })()}
                      horizontal={false}
                      inverted={false}
                      keyExtractor={(listData, index) =>
                        listData?.id ??
                        listData?.uuid ??
                        index?.toString() ??
                        JSON.stringify(listData)
                      }
                      keyboardShouldPersistTaps={'never'}
                      listKey={'vSnRoreQ'}
                      nestedScrollEnabled={false}
                      numColumns={1}
                      onEndReachedThreshold={0.5}
                      renderItem={({ item, index }) => {
                        const listData = item;
                        return (
                          <>
                            {/* Card Container */}
                            <View
                              style={StyleSheet.applyWidth(
                                {
                                  borderWidth: 1,
                                  flexDirection: 'row',
                                  marginBottom: 16,
                                  padding: 6,
                                },
                                dimensions.width
                              )}
                            >
                              {/* Image */}
                              <View>
                                <Image
                                  {...GlobalStyles.ImageStyles(theme)['Image']
                                    .props}
                                  resizeMode={'contain'}
                                  source={imageSource(
                                    `${listData?._model?.image?.url}`
                                  )}
                                  style={StyleSheet.applyWidth(
                                    GlobalStyles.ImageStyles(theme)['Image']
                                      .style,
                                    dimensions.width
                                  )}
                                />
                              </View>
                              {/* Details */}
                              <View
                                style={StyleSheet.applyWidth(
                                  {
                                    alignItems: 'stretch',
                                    flex: 1,
                                    justifyContent: 'center',
                                  },
                                  dimensions.width
                                )}
                              >
                                {/* Time */}
                                <View
                                  style={StyleSheet.applyWidth(
                                    { alignItems: 'stretch' },
                                    dimensions.width
                                  )}
                                >
                                  <View
                                    style={StyleSheet.applyWidth(
                                      {
                                        flexDirection: 'row',
                                        gap: 6,
                                        justifyContent: 'space-between',
                                      },
                                      dimensions.width
                                    )}
                                  >
                                    {/* start  title */}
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
                                            fontFamily: 'Poppins_500Medium',
                                            textDecorationLine: 'none',
                                            textTransform: 'capitalize',
                                          }
                                        ),
                                        dimensions.width
                                      )}
                                    >
                                      {'started at\n'}
                                    </Text>
                                    <>
                                      {!listData?.started_at ? null : (
                                        <Text
                                          accessible={true}
                                          selectable={false}
                                          {...GlobalStyles.TextStyles(theme)[
                                            'Text'
                                          ].props}
                                          style={StyleSheet.applyWidth(
                                            GlobalStyles.TextStyles(theme)[
                                              'Text'
                                            ].style,
                                            dimensions.width
                                          )}
                                        >
                                          {formatTS(
                                            listData?.started_at,
                                            'p, MMM dd, yyyy'
                                          )}
                                        </Text>
                                      )}
                                    </>
                                  </View>
                                  {/* View 2 */}
                                  <View
                                    style={StyleSheet.applyWidth(
                                      {
                                        flexDirection: 'row',
                                        gap: 6,
                                        justifyContent: 'space-between',
                                      },
                                      dimensions.width
                                    )}
                                  >
                                    {/* End title */}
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
                                            fontFamily: 'Poppins_500Medium',
                                            textDecorationLine: 'none',
                                          }
                                        ),
                                        dimensions.width
                                      )}
                                    >
                                      {'End Time :\n'}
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
                                      {formatTS(
                                        fetchData?.created_at,
                                        'p, MMM dd, yyyy'
                                      )}
                                    </Text>
                                  </View>
                                </View>
                                {/* Raider */}
                                <View
                                  style={StyleSheet.applyWidth(
                                    {
                                      flexDirection: 'row',
                                      gap: 6,
                                      justifyContent: 'space-between',
                                    },
                                    dimensions.width
                                  )}
                                >
                                  {/* Title */}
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
                                      {'RYDer(s) :'}
                                    </Text>
                                  </View>
                                  {/* Name */}
                                  <View
                                    style={StyleSheet.applyWidth(
                                      { flexDirection: 'column' },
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
                                          {...GlobalStyles.TextStyles(theme)[
                                            'Text'
                                          ].props}
                                          style={StyleSheet.applyWidth(
                                            GlobalStyles.TextStyles(theme)[
                                              'Text'
                                            ].style,
                                            dimensions.width
                                          )}
                                        >
                                          {listData?._rider2?.first_name}{' '}
                                          {listData?._rider2?.last_name}{' '}
                                        </Text>
                                      )}
                                    </>
                                  </View>
                                </View>
                                {/* Par */}
                                <>
                                  {!listData?._rider
                                    ?.parent_first_name ? null : (
                                    <View
                                      style={StyleSheet.applyWidth(
                                        {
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
                                          StyleSheet.compose(
                                            GlobalStyles.TextStyles(theme)[
                                              'Text'
                                            ].style,
                                            { fontFamily: 'Poppins_500Medium' }
                                          ),
                                          dimensions.width
                                        )}
                                      >
                                        {'Parents : '}
                                      </Text>
                                      {/* Text 2 */}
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
                                            { textTransform: 'capitalize' }
                                          ),
                                          dimensions.width
                                        )}
                                      >
                                        {listData?._rider?.parent_first_name}{' '}
                                        {listData?._rider?.parent_last_name}{' '}
                                      </Text>
                                    </View>
                                  )}
                                </>
                                {/* Insurance */}
                                <>
                                  {!listData?.insurance ? null : (
                                    <View
                                      style={StyleSheet.applyWidth(
                                        {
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
                                          StyleSheet.compose(
                                            GlobalStyles.TextStyles(theme)[
                                              'Text'
                                            ].style,
                                            {
                                              fontFamily: 'Poppins_500Medium',
                                              textTransform: 'capitalize',
                                            }
                                          ),
                                          dimensions.width
                                        )}
                                      >
                                        {'Insurance: '}
                                      </Text>
                                      {/* Text 2 */}
                                      <>
                                        {!listData?.insurance ? null : (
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
                                                { textTransform: 'capitalize' }
                                              ),
                                              dimensions.width
                                            )}
                                          >
                                            {'$'}
                                            {(
                                              listData?.insurance / 100
                                            )?.toFixed(2)}
                                          </Text>
                                        )}
                                      </>
                                    </View>
                                  )}
                                </>
                                {/* dmg */}
                                <>
                                  {!listData?.damage_cost_without_tax ? null : (
                                    <View
                                      style={StyleSheet.applyWidth(
                                        { flexDirection: 'row' },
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
                                          StyleSheet.compose(
                                            GlobalStyles.TextStyles(theme)[
                                              'Text'
                                            ].style,
                                            {
                                              fontFamily: 'Poppins_500Medium',
                                              textTransform: 'capitalize',
                                            }
                                          ),
                                          dimensions.width
                                        )}
                                      >
                                        {'damage Fee: '}
                                      </Text>
                                      {/* Text 2 */}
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
                                            { textTransform: 'capitalize' }
                                          ),
                                          dimensions.width
                                        )}
                                      >
                                        {(
                                          listData?.damage_cost_without_tax /
                                          100
                                        )?.toFixed(2)}
                                      </Text>
                                    </View>
                                  )}
                                </>
                                {/* over use */}
                                <>
                                  {!(
                                    listData?.ex_cost_without_tax > 0
                                  ) ? null : (
                                    <View
                                      style={StyleSheet.applyWidth(
                                        {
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
                                          StyleSheet.compose(
                                            GlobalStyles.TextStyles(theme)[
                                              'Text'
                                            ].style,
                                            {
                                              fontFamily: 'Poppins_500Medium',
                                              textTransform: 'capitalize',
                                            }
                                          ),
                                          dimensions.width
                                        )}
                                      >
                                        {'Over due: '}
                                      </Text>
                                      {/* Text 2 */}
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
                                            { textTransform: 'capitalize' }
                                          ),
                                          dimensions.width
                                        )}
                                      >
                                        {'$'}
                                        {(
                                          listData?.ex_cost_without_tax / 100
                                        )?.toFixed(2)}
                                      </Text>
                                    </View>
                                  )}
                                </>
                              </View>
                            </View>
                          </>
                        );
                      }}
                      showsHorizontalScrollIndicator={true}
                      showsVerticalScrollIndicator={true}
                      style={StyleSheet.applyWidth(
                        { gap: 6 },
                        dimensions.width
                      )}
                    />
                  </SimpleStyleScrollView>
                </View>
              </View>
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
                    {...GlobalStyles.BottomSheetStyles(theme)['Bottom Sheet']
                      .props}
                    initialSnapPosition={'top'}
                    style={StyleSheet.applyWidth(
                      GlobalStyles.BottomSheetStyles(theme)['Bottom Sheet']
                        .style,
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
                        order_id={fetchData?.id}
                      >
                        {({ loading, error, data, refetchGetTransactions }) => {
                          const fetchData = data?.json;
                          if (loading) {
                            return <ActivityIndicator />;
                          }

                          if (
                            error ||
                            data?.status < 200 ||
                            data?.status >= 300
                          ) {
                            return <ActivityIndicator />;
                          }

                          return (
                            <>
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
                                listKey={'4axJXBep'}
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
                                              backgroundColor:
                                                theme.colors.text.strong,
                                              padding: 12,
                                            },
                                            dimensions.width
                                          )}
                                        >
                                          <Icon
                                            size={24}
                                            color={
                                              theme.colors.background.brand
                                            }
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
                                                      'Poppins_600SemiBold',
                                                  }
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
                                              {'$ '}
                                              {(
                                                listData?.amount / 100
                                              )?.toFixed(2)}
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
                                                      'Poppins_600SemiBold',
                                                  }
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
                                                      listData?.status ===
                                                      'error'
                                                        ? palettes.Brand.Error
                                                        : palettes.App[
                                                            'App Green'
                                                          ],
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
                            </>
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
            </>
          );
        }}
      </ERYDXanoApi.FetchGetASpecificOrderDetailsGET>
    </ScreenContainer>
  );
};

export default withTheme(CustomerOrderDetailsScreen);

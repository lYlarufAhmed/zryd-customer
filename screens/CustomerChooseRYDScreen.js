import React from 'react';
import {
  Button,
  Checkbox,
  Divider,
  Icon,
  Picker,
  Pressable,
  ScreenContainer,
  SimpleStyleFlatList,
  SimpleStyleScrollView,
  Surface,
  Touchable,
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
import showBasicFlashMessage from '../global-functions/showBasicFlashMessage';
import palettes from '../themes/palettes';
import Breakpoints from '../utils/Breakpoints';
import * as StyleSheet from '../utils/StyleSheet';
import imageSource from '../utils/imageSource';
import useWindowDimensions from '../utils/useWindowDimensions';

const defaultProps = { location_id: 7 };

const CustomerChooseRYDScreen = props => {
  const { theme, navigation } = props;
  const dimensions = useWindowDimensions();
  const Constants = GlobalVariables.useValues();
  const Variables = Constants;
  const setGlobalVariableValue = GlobalVariables.useSetValue();
  const [all_ryders, setAll_ryders] = React.useState([]);
  const [cartActionMode, setCartActionMode] = React.useState('');
  const [cartMap, setCartMap] = React.useState(null);
  const [cart_array, setCart_array] = React.useState([]);
  const [checkboxValue, setCheckboxValue] = React.useState(false);
  const [checkboxValue2, setCheckboxValue2] = React.useState(false);
  const [datePickerValue, setDatePickerValue] = React.useState(new Date());
  const [deleteArray, setDeleteArray] = React.useState([]);
  const [deleteModal, setDeleteModal] = React.useState(false);
  const [duration, setDuration] = React.useState(1);
  const [durationOptions, setDurationOptions] = React.useState([
    { label: '1 hour', value: 1 },
    { label: '2 hours', value: 2 },
  ]);
  const [editingItemId, setEditingItemId] = React.useState(0);
  const [grandTotal, setGrandTotal] = React.useState(0);
  const [insuranceCount, setInsuranceCount] = React.useState(0);
  const [isChecked, setIsChecked] = React.useState(false);
  const [isEmpty, setIsEmpty] = React.useState(false);
  const [pickerValue, setPickerValue] = React.useState('');
  const [showInsuranceModal, setShowInsuranceModal] = React.useState(false);
  const [tax, setTax] = React.useState(0);
  const [tempID, setTempID] = React.useState(0);
  const [total, setTotal] = React.useState(0);
  const [totalCount, setTotalCount] = React.useState(0);
  const [totalInsurance, setTotalInsurance] = React.useState(0);
  const calculateTotalCost = Variables => {
    let gtotal = 0;
    let insTotal = 0; // for total insurance
    if (cartMap) {
      //     const map = {
      //    "1":{
      //       "count":1,
      //       "image":"https://x5uk-6qv5-rgut.n7c.xano.io/vault/TVgF7KZf/cRxOUs2OUtJECPvZNirzBZKWZlk/OYb3JA../15.png",
      //       "rent":20,
      //       "seats":1,
      //      "insuranceCount": 5
      //    },
      //    "2":{
      //       "count":1,
      //       "image":"https://x5uk-6qv5-rgut.n7c.xano.io/vault/TVgF7KZf/n_j_kCRSWmIXk2HTKuyM5AK9oGA/ILpWIg../44.png",
      //       "rent":40,
      //       "seats":1,
      //      "insuranceCount": 5
      //    },
      //    "3":{
      //       "count":1,
      //       "image":"https://x5uk-6qv5-rgut.n7c.xano.io/vault/TVgF7KZf/wMTvzSSvlBbpDIUoMoMVrXyzyG8/d7wrxQ../45.png",
      //       "rent":40,
      //       "seats":2,
      //      "insuranceCount": 5
      //    },
      //    "5":{
      //       "count":1,
      //       "image":"https://x5uk-6qv5-rgut.n7c.xano.io/vault/TVgF7KZf/I2v33j9iIiwoL4n6ki7spXIWLs0/2Jj8lw../8.jpg",
      //       "rent":40,
      //       "seats":2,
      //      "insuranceCount": 5
      //    }
      // }
      // console.log(cartMap)
      Object.entries(cartMap).map(item => {
        const [_, { count, rent, insuranceCount }] = item;
        gtotal += count * rent * duration;
        insTotal += insuranceCount * Variables.INSURANCE_PER_UNIT;
      });

      // console.log('gtotal', gtotal)

      // return gtotal
      // setTotal(gtotal + insuranceCount * Variables.INSURANCE_PER_UNIT)
      setTotal(gtotal);
      setTotalInsurance(insTotal);
      const tax = (gtotal + insTotal) * Variables.TAX_RAT;
      setTax(tax);
      setGrandTotal(gtotal + insTotal + tax);
    }
  };

  const calculateTotalRider = () => {
    return Object.entries(cartMap).reduce((a, b) => a[1] + b[1]);
  };

  const canCreateReservation = (currOrder, veriffStatus) => {
    return !currOrder.id && veriffStatus == 'Approved';
  };

  const canIncreaseInsurance = () => {
    return !(totalCount == 0 || (insuranceCount = totalCount));
  };

  const checkVehicleAssigned = types => {
    if (
      types?.length &&
      types.some(item => item._model_of_vehicle_type?.length > 0)
    ) {
      // console.log('is not empty')
      setIsEmpty(false);
    } else {
      setIsEmpty(true);
    }
  };

  const createObjectArrayForDelete = key => {
    const item = cartMap[key];
    const resultArray = [];

    // if (item && item.insuranceCount === item.count) {
    //     resultArray.push({
    //         image: item.image,
    //         rent: item.rent,
    //         totalRent: item.totalRent,
    //         insuranceCount: item.insuranceCount,
    //         seats: item.seats,
    //         dl_required: item.dl_required
    //     });
    //     setDeleteArray(resultArray)
    //     return false;
    // }

    if (item) {
      for (let i = 0; i < item.count; i++) {
        resultArray.push({
          image: item.image,
          rent: item.rent,
          totalRent: item.totalRent,
          insuranceCount: i < item.insuranceCount,
          seats: item.seats,
          dl_required: item.dl_required,
          display: true,
        });
      }
      setDeleteArray(resultArray);
    }

    // console.log(deleteArray);
    return true;
  };

  const decreaseCount = key => {
    // const newTotalRent =  prev[key].totalRent - prev[key].rent * duration , totalRent: newTotalRent;
    // console.log(key)
    setCartMap(prev => ({
      ...prev,
      [key]: {
        ...prev[key],
        count: prev[key].count - 1,
        totalRent: prev[key].totalRent - prev[key].rent * duration,
      },
    }));
  };

  const decreaseInsurance = key => {
    setCartMap(prev => ({
      ...prev,
      [key]: {
        ...prev[key],
        insuranceCount: prev[key].insuranceCount - 1,
        totalRent: prev[key].totalRent - prev[key].rent * duration,
      },
    }));
  };

  const deleteFromDeleteArray = index => {
    setDeleteArray(
      deleteArray.map((item, i) =>
        i === index - 1 ? { ...item, display: false } : item
      )
    );
  };

  const getCartCount = key => {
    // console.log('cart count', key, cartMap[`${key}`])
    return cartMap && cartMap[key]?.count;
  };

  const increaseCount = (key, takingInsurance) => {
    setCartMap(prev => {
      const newTotalRent = prev[key].totalRent + prev[key].rent * duration;
      const prevInsuranceCount = prev[key].insuranceCount || 0;
      const res = {
        ...prev,
        [key]: {
          ...prev[key],
          count: prev[key].count + 1,
          totalRent: newTotalRent,
          insuranceCount: takingInsurance
            ? prevInsuranceCount + 1
            : prevInsuranceCount,
        },
      };

      setTotal(prev => prev + res[key].rent * duration);

      // console.log('new cartMap after increase', res)
      return res;
    });
  };

  const initiateCartMap = types => {
    let cart = {};
    // console.log(types)
    for (let tI = 0; tI < types.length; tI++) {
      let type = types[tI];
      for (let mI = 0; mI < type._model_of_vehicle_type.length; mI++) {
        let model = type._model_of_vehicle_type[mI];
        cart[model.id] = {
          count: 0,
          image: model.image.url,
          rent: model.hourly_rent,
          totalRent: 0,
          insuranceCount: 0,
          seats: model.seats,
          dl_required: type.dl_required,
        };
      }
    }
    // console.log('cart map', cart)
    setCartMap(cart);
  };

  const processModelsArr = models => {
    return models.map((item, index) => ({ ...item, index }));
  };

  const updateInsuranceCount = id => {
    cartMap[id].insuranceCount += 1;
    // console.log(cartMap[id].insuranceCount, 'cartMap[id].insuranceCount')
  };
  React.useMemo(
    () => calculateTotalCost(Constants),
    [cartMap, duration, insuranceCount]
  );
  const isFocused = useIsFocused();
  React.useEffect(() => {
    const handler = async () => {
      try {
        if (!isFocused) {
          return;
        }
        const currOrder = (await ERYDXanoApi.getOngoingOrderGET(Constants))
          ?.json;
        if (currOrder?.id) {
          if (currOrder?.id) {
            showBasicFlashMessage(
              'You already have an active rent!',
              'warning',
              undefined,
              undefined,
              undefined,
              true
            );
          }
          navigation.goBack();
        } else {
        }

        /* hidden 'API Request' action */
        /* hidden 'Set Variable' action */
        /* hidden 'If/Else' action */
      } catch (err) {
        console.error(err);
      }
    };
    handler();
  }, [isFocused]);

  return (
    <ScreenContainer
      scrollable={false}
      hasSafeArea={false}
      hasTopSafeArea={true}
    >
      <>{!Constants['SHOW_SIDE_MENU'] ? null : <SideMenuBlock />}</>
      <TopNavigationBlock screenName={'Choose RYD'} />
      {/* Empty */}
      <>
        {!isEmpty ? null : (
          <View
            style={StyleSheet.applyWidth(
              {
                alignItems: 'center',
                flex: 1,
                height: '100%',
                justifyContent: 'center',
              },
              dimensions.width
            )}
          >
            <Text
              accessible={true}
              selectable={false}
              {...GlobalStyles.TextStyles(theme)['Internal_Screen_Headings']
                .props}
              style={StyleSheet.applyWidth(
                StyleSheet.compose(
                  GlobalStyles.TextStyles(theme)['Internal_Screen_Headings']
                    .style,
                  { color: theme.colors.text.strong, flex: 0 }
                ),
                dimensions.width
              )}
            >
              {'No Vehicle available'}
            </Text>
            {/* Back 2 */}
            <Button
              accessible={true}
              iconPosition={'left'}
              onPress={() => {
                try {
                  navigation.navigate('BottomTabNavigator');
                } catch (err) {
                  console.error(err);
                }
              }}
              {...GlobalStyles.ButtonStyles(theme)['Button'].props}
              style={StyleSheet.applyWidth(
                StyleSheet.compose(
                  GlobalStyles.ButtonStyles(theme)['Button'].style,
                  {
                    backgroundColor: 'rgba(0, 0, 0, 0)',
                    borderColor: theme.colors.text.strong,
                    borderRadius: 0,
                    borderWidth: 1,
                    color: theme.colors.text.strong,
                    marginTop: 8,
                  }
                ),
                dimensions.width
              )}
              title={'Go Back'}
            />
          </View>
        )}
      </>
      {/* Main not Empty */}
      <>
        {isEmpty ? null : (
          <View
            style={StyleSheet.applyWidth(
              {
                flex: 1,
                justifyContent: 'flex-start',
                paddingBottom: 0,
                paddingLeft: 12,
                paddingRight: 12,
                paddingTop: 0,
              },
              dimensions.width
            )}
          >
            {/* Time & Calculation */}
            <View
              style={StyleSheet.applyWidth(
                {
                  alignItems: 'center',
                  flexDirection: 'row',
                  gap: 16,
                  height: 120,
                  justifyContent: 'space-between',
                  paddingTop: 15,
                  width: '100%',
                },
                dimensions.width
              )}
            >
              {/* Time */}
              <View
                style={StyleSheet.applyWidth(
                  {
                    alignItems: 'center',
                    flexDirection: 'row',
                    height: 60,
                    marginRight: 0,
                    overflow: 'hidden',
                    width: '52%',
                  },
                  dimensions.width
                )}
              >
                <Text
                  accessible={true}
                  selectable={false}
                  {...GlobalStyles.TextStyles(theme)['form_Labels'].props}
                  style={StyleSheet.applyWidth(
                    StyleSheet.compose(
                      GlobalStyles.TextStyles(theme)['form_Labels'].style,
                      { color: theme.colors.text.medium, marginRight: 12 }
                    ),
                    dimensions.width
                  )}
                >
                  {'Select\nDuration'}
                </Text>
                {/* Wrapper */}
                <View
                  style={StyleSheet.applyWidth(
                    { flex: 1, overflow: 'hidden' },
                    dimensions.width
                  )}
                >
                  <Picker
                    autoDismissKeyboard={true}
                    dropDownBackgroundColor={theme.colors.background.brand}
                    dropDownBorderColor={theme.colors.border.brand}
                    dropDownBorderRadius={8}
                    dropDownBorderWidth={1}
                    dropDownTextColor={theme.colors.text.strong}
                    iconSize={24}
                    leftIconMode={'inset'}
                    mode={'native'}
                    onValueChange={newPickerValue => {
                      try {
                        setDuration(newPickerValue);
                      } catch (err) {
                        console.error(err);
                      }
                    }}
                    placeholder={'Select an option'}
                    selectedIconColor={theme.colors.text.strong}
                    selectedIconName={'Feather/check'}
                    selectedIconSize={20}
                    type={'solid'}
                    options={durationOptions}
                    style={StyleSheet.applyWidth(
                      {
                        borderColor: theme.colors.text.light,
                        fontFamily: 'Poppins_400Regular',
                        margin: 0,
                        maxWidth: '100%',
                        padding: 0,
                      },
                      dimensions.width
                    )}
                    value={duration}
                  />
                </View>
              </View>
              {/* Calculation */}
              <View
                style={StyleSheet.applyWidth({ flex: 1 }, dimensions.width)}
              >
                {/* Row */}
                <View
                  style={StyleSheet.applyWidth(
                    {
                      flex: 1,
                      flexDirection: 'row',
                      justifyContent: 'space-between',
                    },
                    dimensions.width
                  )}
                >
                  {/* Key */}
                  <Text
                    accessible={true}
                    selectable={false}
                    {...GlobalStyles.TextStyles(theme)['Text'].props}
                    style={StyleSheet.applyWidth(
                      GlobalStyles.TextStyles(theme)['Text'].style,
                      dimensions.width
                    )}
                  >
                    {'Rent:'}
                  </Text>
                  {/* Value */}
                  <Text
                    accessible={true}
                    selectable={false}
                    {...GlobalStyles.TextStyles(theme)['Text'].props}
                    style={StyleSheet.applyWidth(
                      StyleSheet.compose(
                        GlobalStyles.TextStyles(theme)['Text'].style,
                        { fontFamily: 'Poppins_600SemiBold', fontSize: 14 }
                      ),
                      dimensions.width
                    )}
                  >
                    {'$'}
                    {total?.toFixed(2)}
                  </Text>
                </View>
                {/* Insurance */}
                <View
                  style={StyleSheet.applyWidth(
                    {
                      flex: 1,
                      flexDirection: 'row',
                      justifyContent: 'space-between',
                    },
                    dimensions.width
                  )}
                >
                  {/* Key */}
                  <Text
                    accessible={true}
                    selectable={false}
                    {...GlobalStyles.TextStyles(theme)['Text'].props}
                    style={StyleSheet.applyWidth(
                      GlobalStyles.TextStyles(theme)['Text'].style,
                      dimensions.width
                    )}
                  >
                    {'Insurance:'}
                  </Text>
                  {/* Value */}
                  <Text
                    accessible={true}
                    selectable={false}
                    {...GlobalStyles.TextStyles(theme)['Text'].props}
                    style={StyleSheet.applyWidth(
                      StyleSheet.compose(
                        GlobalStyles.TextStyles(theme)['Text'].style,
                        { fontFamily: 'Poppins_600SemiBold', fontSize: 14 }
                      ),
                      dimensions.width
                    )}
                  >
                    {'$'}
                    {totalInsurance?.toFixed(2)}
                  </Text>
                </View>
                {/* Row 2 */}
                <View
                  style={StyleSheet.applyWidth(
                    {
                      flex: 1,
                      flexDirection: 'row',
                      justifyContent: 'space-between',
                    },
                    dimensions.width
                  )}
                >
                  {/* Key */}
                  <Text
                    accessible={true}
                    selectable={false}
                    {...GlobalStyles.TextStyles(theme)['Text'].props}
                    style={StyleSheet.applyWidth(
                      GlobalStyles.TextStyles(theme)['Text'].style,
                      dimensions.width
                    )}
                  >
                    {'Taxes:'}
                  </Text>
                  {/* Value */}
                  <Text
                    accessible={true}
                    selectable={false}
                    {...GlobalStyles.TextStyles(theme)['Text'].props}
                    style={StyleSheet.applyWidth(
                      StyleSheet.compose(
                        GlobalStyles.TextStyles(theme)['Text'].style,
                        { fontFamily: 'Poppins_600SemiBold', fontSize: 14 }
                      ),
                      dimensions.width
                    )}
                  >
                    {'$'}
                    {tax?.toFixed(2)}
                  </Text>
                </View>
                {/* Row 3 */}
                <View
                  style={StyleSheet.applyWidth(
                    {
                      flex: 1,
                      flexDirection: 'row',
                      justifyContent: 'space-between',
                    },
                    dimensions.width
                  )}
                >
                  {/* Key */}
                  <Text
                    accessible={true}
                    selectable={false}
                    {...GlobalStyles.TextStyles(theme)['Text'].props}
                    style={StyleSheet.applyWidth(
                      GlobalStyles.TextStyles(theme)['Text'].style,
                      dimensions.width
                    )}
                  >
                    {'Total:'}
                  </Text>
                  {/* Value */}
                  <Text
                    accessible={true}
                    selectable={false}
                    {...GlobalStyles.TextStyles(theme)['Text'].props}
                    style={StyleSheet.applyWidth(
                      StyleSheet.compose(
                        GlobalStyles.TextStyles(theme)['Text'].style,
                        { fontFamily: 'Poppins_600SemiBold', fontSize: 14 }
                      ),
                      dimensions.width
                    )}
                  >
                    {'$'}
                    {grandTotal?.toFixed(2)}
                  </Text>
                </View>
              </View>
            </View>
            {/* Items */}
            <View style={StyleSheet.applyWidth({ flex: 1 }, dimensions.width)}>
              <SimpleStyleScrollView
                bounces={true}
                horizontal={false}
                keyboardShouldPersistTaps={'never'}
                nestedScrollEnabled={false}
                showsHorizontalScrollIndicator={true}
                showsVerticalScrollIndicator={true}
              >
                {/* Vehicle Groups */}
                <ERYDXanoApi.FetchGetAvailableVehiclesForALocationGET
                  handlers={{
                    on401: vehicleGroupsData => {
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
                        navigation.navigate('LoginScreen');
                      } catch (err) {
                        console.error(err);
                      }
                    },
                    onData: vehicleGroupsData => {
                      try {
                        if (!cartMap) {
                          initiateCartMap(vehicleGroupsData);
                        }
                        checkVehicleAssigned(vehicleGroupsData);
                      } catch (err) {
                        console.error(err);
                      }
                    },
                  }}
                  location_id={0}
                  refetchInterval={2000}
                >
                  {({
                    loading,
                    error,
                    data,
                    refetchGetAvailableVehiclesForALocation,
                  }) => {
                    const vehicleGroupsData = data?.json;
                    if (loading) {
                      return <ActivityIndicator />;
                    }

                    if (error || data?.status < 200 || data?.status >= 300) {
                      return <ActivityIndicator />;
                    }

                    return (
                      <>
                        {/* Groups */}
                        <SimpleStyleFlatList
                          data={vehicleGroupsData}
                          horizontal={false}
                          inverted={false}
                          keyExtractor={(groupsData, index) => groupsData?.id}
                          keyboardShouldPersistTaps={'never'}
                          listKey={'0T13kUWX'}
                          nestedScrollEnabled={false}
                          numColumns={1}
                          onEndReachedThreshold={0.5}
                          renderItem={({ item, index }) => {
                            const groupsData = item;
                            return (
                              <>
                                {/* Container */}
                                <>
                                  {!groupsData?._model_of_vehicle_type
                                    ?.length ? null : (
                                    <View>
                                      {/* Header */}
                                      <View
                                        style={StyleSheet.applyWidth(
                                          {
                                            alignItems: 'center',
                                            borderColor: palettes.App.Primary,
                                            borderWidth: 2,
                                            flexDirection: 'row',
                                            marginBottom: '5%',
                                            marginTop: '5%',
                                          },
                                          dimensions.width
                                        )}
                                      >
                                        <Image
                                          {...GlobalStyles.ImageStyles(theme)[
                                            'Image'
                                          ].props}
                                          resizeMode={'contain'}
                                          source={imageSource(
                                            `${groupsData?.image?.url}`
                                          )}
                                          style={StyleSheet.applyWidth(
                                            StyleSheet.compose(
                                              GlobalStyles.ImageStyles(theme)[
                                                'Image'
                                              ].style,
                                              { height: 60, width: 60 }
                                            ),
                                            dimensions.width
                                          )}
                                        />
                                        <Text
                                          accessible={true}
                                          selectable={false}
                                          {...GlobalStyles.TextStyles(theme)[
                                            'Onboarding_Screen_Headers'
                                          ].props}
                                          style={StyleSheet.applyWidth(
                                            StyleSheet.compose(
                                              GlobalStyles.TextStyles(theme)[
                                                'Onboarding_Screen_Headers'
                                              ].style,
                                              { fontSize: 18 }
                                            ),
                                            dimensions.width
                                          )}
                                        >
                                          {groupsData?.name}
                                        </Text>
                                      </View>
                                      {/* Models */}
                                      <View
                                        style={StyleSheet.applyWidth(
                                          {
                                            paddingLeft: '6%',
                                            paddingRight: '2%',
                                          },
                                          dimensions.width
                                        )}
                                      >
                                        {/* Model */}
                                        <SimpleStyleFlatList
                                          data={processModelsArr(
                                            groupsData?._model_of_vehicle_type
                                          )}
                                          horizontal={false}
                                          inverted={false}
                                          keyExtractor={(modelData, index) =>
                                            modelData?.id
                                          }
                                          keyboardShouldPersistTaps={'never'}
                                          listKey={JSON.stringify(
                                            processModelsArr(
                                              groupsData?._model_of_vehicle_type
                                            )
                                          )}
                                          nestedScrollEnabled={false}
                                          numColumns={1}
                                          onEndReachedThreshold={0.5}
                                          renderItem={({ item, index }) => {
                                            const modelData = item;
                                            return (
                                              <>
                                                <>
                                                  {!modelData?.index ? null : (
                                                    <Divider
                                                      {...GlobalStyles.DividerStyles(
                                                        theme
                                                      )['Divider'].props}
                                                      color={
                                                        palettes.App.Primary
                                                      }
                                                      style={StyleSheet.applyWidth(
                                                        StyleSheet.compose(
                                                          GlobalStyles.DividerStyles(
                                                            theme
                                                          )['Divider'].style,
                                                          {
                                                            height: 2,
                                                            marginBottom: '5%',
                                                            marginTop: '5%',
                                                          }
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
                                                      alignItems: 'stretch',
                                                      flexDirection: 'row',
                                                      justifyContent:
                                                        'space-between',
                                                    },
                                                    dimensions.width
                                                  )}
                                                >
                                                  {/* Details */}
                                                  <View
                                                    style={StyleSheet.applyWidth(
                                                      {
                                                        alignItems:
                                                          'flex-start',
                                                        flex: 2,
                                                        paddingRight: '2%',
                                                      },
                                                      dimensions.width
                                                    )}
                                                  >
                                                    {/* Title */}
                                                    <View
                                                      style={StyleSheet.applyWidth(
                                                        {
                                                          alignItems:
                                                            'flex-start',
                                                          flex: 1,
                                                          flexDirection:
                                                            'column',
                                                        },
                                                        dimensions.width
                                                      )}
                                                    >
                                                      {/* Text 3 */}
                                                      <Text
                                                        accessible={true}
                                                        selectable={false}
                                                        {...GlobalStyles.TextStyles(
                                                          theme
                                                        )[
                                                          'Onboarding_Screen_Headers'
                                                        ].props}
                                                        style={StyleSheet.applyWidth(
                                                          StyleSheet.compose(
                                                            GlobalStyles.TextStyles(
                                                              theme
                                                            )[
                                                              'Onboarding_Screen_Headers'
                                                            ].style,
                                                            {
                                                              fontFamily:
                                                                'Poppins_500Medium',
                                                              fontSize: 17,
                                                            }
                                                          ),
                                                          dimensions.width
                                                        )}
                                                      >
                                                        {modelData?.model}
                                                      </Text>

                                                      <View
                                                        style={StyleSheet.applyWidth(
                                                          {
                                                            flexDirection:
                                                              'row',
                                                            justifyContent:
                                                              'space-between',
                                                            width: '100%',
                                                          },
                                                          dimensions.width
                                                        )}
                                                      >
                                                        {/* DL Required */}
                                                        <>
                                                          {!groupsData?.dl_required ? null : (
                                                            <Text
                                                              accessible={true}
                                                              selectable={false}
                                                              {...GlobalStyles.TextStyles(
                                                                theme
                                                              )[
                                                                'Onboarding_Screen_Headers'
                                                              ].props}
                                                              style={StyleSheet.applyWidth(
                                                                StyleSheet.compose(
                                                                  GlobalStyles.TextStyles(
                                                                    theme
                                                                  )[
                                                                    'Onboarding_Screen_Headers'
                                                                  ].style,
                                                                  {
                                                                    fontSize: 14,
                                                                  }
                                                                ),
                                                                dimensions.width
                                                              )}
                                                            >
                                                              {'DL Required'}
                                                            </Text>
                                                          )}
                                                        </>
                                                      </View>
                                                    </View>
                                                    {/* Description */}
                                                    <Text
                                                      accessible={true}
                                                      selectable={false}
                                                      {...GlobalStyles.TextStyles(
                                                        theme
                                                      )['Text'].props}
                                                      ellipsizeMode={'tail'}
                                                      numberOfLines={8}
                                                      style={StyleSheet.applyWidth(
                                                        GlobalStyles.TextStyles(
                                                          theme
                                                        )['Text'].style,
                                                        dimensions.width
                                                      )}
                                                    >
                                                      {'Seats: '}
                                                      {modelData?.seats}
                                                      {'\nCapacity: '}
                                                      {modelData?.capacity}
                                                      {'\nSpeed: '}
                                                      {modelData?.speed}
                                                      {'\nAbout: '}
                                                      {modelData?.description}
                                                    </Text>
                                                  </View>

                                                  <View
                                                    style={StyleSheet.applyWidth(
                                                      {
                                                        flex: 1,
                                                        justifyContent:
                                                          'flex-start',
                                                      },
                                                      dimensions.width
                                                    )}
                                                  >
                                                    {/* DL Required 2 */}
                                                    <Text
                                                      accessible={true}
                                                      selectable={false}
                                                      {...GlobalStyles.TextStyles(
                                                        theme
                                                      )[
                                                        'Onboarding_Screen_Headers'
                                                      ].props}
                                                      style={StyleSheet.applyWidth(
                                                        StyleSheet.compose(
                                                          GlobalStyles.TextStyles(
                                                            theme
                                                          )[
                                                            'Onboarding_Screen_Headers'
                                                          ].style,
                                                          { fontSize: 14 }
                                                        ),
                                                        dimensions.width
                                                      )}
                                                    >
                                                      {'$'}
                                                      {modelData?.hourly_rent}
                                                      {'/hour'}
                                                    </Text>
                                                    {/* Counter */}
                                                    <View
                                                      style={StyleSheet.applyWidth(
                                                        {
                                                          alignItems: 'center',
                                                          flexDirection: 'row',
                                                          width: '65%',
                                                        },
                                                        dimensions.width
                                                      )}
                                                    >
                                                      {/* decrease */}
                                                      <Touchable
                                                        onPress={() => {
                                                          try {
                                                            /* hidden 'Run a Custom Function' action */
                                                            setTotalCount(
                                                              totalCount - 1
                                                            );
                                                            const res =
                                                              createObjectArrayForDelete(
                                                                modelData?.id
                                                              );
                                                            if (res) {
                                                              setDeleteModal(
                                                                res
                                                              );
                                                            }
                                                            setTempID(
                                                              modelData?.id
                                                            );
                                                          } catch (err) {
                                                            console.error(err);
                                                          }
                                                        }}
                                                        activeOpacity={1}
                                                        disabled={
                                                          !getCartCount(
                                                            modelData?.id
                                                          )
                                                        }
                                                        disabledOpacity={0.5}
                                                      >
                                                        <Icon
                                                          color={
                                                            theme.colors.text
                                                              .strong
                                                          }
                                                          name={
                                                            'AntDesign/minussquareo'
                                                          }
                                                          size={28}
                                                        />
                                                      </Touchable>
                                                      {/* wraper */}
                                                      <View
                                                        style={StyleSheet.applyWidth(
                                                          {
                                                            alignItems:
                                                              'center',
                                                            justifyContent:
                                                              'center',
                                                            width: '70%',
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
                                                            GlobalStyles.TextStyles(
                                                              theme
                                                            )['Text'].style,
                                                            dimensions.width
                                                          )}
                                                        >
                                                          {getCartCount(
                                                            modelData?.id
                                                          )}
                                                        </Text>
                                                      </View>
                                                      {/* increase */}
                                                      <Touchable
                                                        onPress={() => {
                                                          try {
                                                            setCartActionMode(
                                                              'add'
                                                            );
                                                            setTotalCount(
                                                              totalCount + 1
                                                            );
                                                            setTempID(
                                                              modelData?.id
                                                            );
                                                          } catch (err) {
                                                            console.error(err);
                                                          }
                                                        }}
                                                        activeOpacity={1}
                                                        disabled={
                                                          getCartCount(
                                                            modelData?.id
                                                          ) ===
                                                          modelData?.max_booking
                                                        }
                                                        disabledOpacity={0.5}
                                                      >
                                                        <Icon
                                                          color={
                                                            theme.colors.text
                                                              .strong
                                                          }
                                                          name={
                                                            'AntDesign/plussquareo'
                                                          }
                                                          size={28}
                                                        />
                                                      </Touchable>
                                                    </View>
                                                    <Image
                                                      {...GlobalStyles.ImageStyles(
                                                        theme
                                                      )['Image'].props}
                                                      resizeMode={'contain'}
                                                      source={imageSource(
                                                        `${modelData?.image?.url}`
                                                      )}
                                                      style={StyleSheet.applyWidth(
                                                        StyleSheet.compose(
                                                          GlobalStyles.ImageStyles(
                                                            theme
                                                          )['Image'].style,
                                                          {
                                                            height: 120,
                                                            width: 120,
                                                          }
                                                        ),
                                                        dimensions.width
                                                      )}
                                                    />
                                                  </View>
                                                </View>
                                              </>
                                            );
                                          }}
                                          showsHorizontalScrollIndicator={false}
                                          showsVerticalScrollIndicator={false}
                                        />
                                      </View>
                                    </View>
                                  )}
                                </>
                              </>
                            );
                          }}
                          showsHorizontalScrollIndicator={true}
                          showsVerticalScrollIndicator={false}
                          style={StyleSheet.applyWidth(
                            { paddingRight: 5 },
                            dimensions.width
                          )}
                        />
                      </>
                    );
                  }}
                </ERYDXanoApi.FetchGetAvailableVehiclesForALocationGET>
              </SimpleStyleScrollView>
            </View>
            {/* Action */}
            <View
              style={StyleSheet.applyWidth(
                {
                  justifyContent: 'center',
                  paddingBottom: '7%',
                  paddingLeft: '5%',
                  paddingRight: '5%',
                  paddingTop: '7%',
                },
                dimensions.width
              )}
            >
              {/* Assign Rider */}
              <Button
                accessible={true}
                iconPosition={'left'}
                onPress={() => {
                  try {
                    /* hidden 'Log to Console' action */
                    if (totalCount) {
                      navigation.navigate('BottomTabNavigator', {
                        screen: 'CustomerHome',
                        params: {
                          screen: 'CustomerAssignRYDerScreen',
                          params: {
                            duration: duration,
                            totalInsurance: insuranceCount,
                            total: grandTotal,
                            takingInsurance: checkboxValue,
                            cartMap: cartMap,
                            all_ryders: all_ryders,
                          },
                        },
                      });
                    } else {
                      showBasicFlashMessage(
                        'Select at least one RYD',
                        'warning',
                        4000,
                        undefined,
                        undefined,
                        true
                      );
                    }
                  } catch (err) {
                    console.error(err);
                  }
                }}
                {...GlobalStyles.ButtonStyles(theme)['Button'].props}
                style={StyleSheet.applyWidth(
                  StyleSheet.compose(
                    GlobalStyles.ButtonStyles(theme)['Button'].style,
                    { borderRadius: 4 }
                  ),
                  dimensions.width
                )}
                title={`Assign ${Constants['RYD_SPELL']}er`}
              />
            </View>
          </View>
        )}
      </>
      <>
        {!cartActionMode ? null : (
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
                onLayout={event => {
                  try {
                    setIsChecked(true);
                  } catch (err) {
                    console.error(err);
                  }
                }}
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
                <Checkbox
                  onPress={newCheckboxValue => {
                    try {
                      setIsChecked(newCheckboxValue);
                    } catch (err) {
                      console.error(err);
                    }
                  }}
                  checkedIcon={'MaterialIcons/check-box'}
                  color={palettes.App.Primary}
                  status={isChecked}
                  uncheckedColor={palettes.App.Primary}
                  uncheckedIcon={'MaterialIcons/check-box-outline-blank'}
                />
                <View
                  style={StyleSheet.applyWidth(
                    { justifyContent: 'center', paddingBottom: 6 },
                    dimensions.width
                  )}
                >
                  {/* Text 3 */}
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
                    {'Damage Insurance Fee $5'}
                  </Text>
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
                          fontFamily: 'Poppins_500Medium',
                          textAlign: 'center',
                        }
                      ),
                      dimensions.width
                    )}
                  >
                    {'(Covers Damage To Rental Vehicle Only)'}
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
                {/* Ok Button */}
                <Button
                  accessible={true}
                  iconPosition={'left'}
                  onPress={() => {
                    try {
                      /* hidden 'If/Else' action */
                      increaseCount(tempID, isChecked);
                      setIsChecked(false);
                      setCartActionMode(null);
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
                        width: '100%',
                      }
                    ),
                    dimensions.width
                  )}
                  title={'OK'}
                />
              </View>
            </View>
          </BlurView>
        )}
      </>
      {/* Delete Modal */}
      <Modal
        animationType={'none'}
        supportedOrientations={['portrait', 'landscape']}
        transparent={true}
        visible={deleteModal}
      >
        <View
          style={StyleSheet.applyWidth(
            {
              backgroundColor: theme.colors.background.brand,
              flex: 1,
              marginBottom: 0,
              paddingTop: '12%',
            },
            dimensions.width
          )}
        >
          <View
            style={StyleSheet.applyWidth(
              { flex: 1, padding: '4%' },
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
              <SimpleStyleFlatList
                data={(() => {
                  const e = deleteArray;
                  console.log('delete array', e);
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
                listKey={'QfQjs8Or'}
                nestedScrollEnabled={false}
                numColumns={1}
                onEndReachedThreshold={0.5}
                renderItem={({ item, index }) => {
                  const listData = item;
                  return (
                    <>
                      {!listData?.display ? null : (
                        <View
                          style={StyleSheet.applyWidth(
                            {
                              borderWidth: 1,
                              flexDirection: 'row',
                              justifyContent: 'space-around',
                              margin: 1,
                              marginTop: 5,
                              padding: 3,
                            },
                            dimensions.width
                          )}
                        >
                          <Image
                            {...GlobalStyles.ImageStyles(theme)['Image'].props}
                            resizeMode={'contain'}
                            source={imageSource(`${listData?.image}`)}
                            style={StyleSheet.applyWidth(
                              GlobalStyles.ImageStyles(theme)['Image'].style,
                              dimensions.width
                            )}
                          />
                          <View
                            style={StyleSheet.applyWidth(
                              { justifyContent: 'center' },
                              dimensions.width
                            )}
                          >
                            {/* Rent */}
                            <Text
                              accessible={true}
                              selectable={false}
                              {...GlobalStyles.TextStyles(theme)['Text'].props}
                              style={StyleSheet.applyWidth(
                                GlobalStyles.TextStyles(theme)['Text'].style,
                                dimensions.width
                              )}
                            >
                              {'Rent : '}
                              {listData?.rent}
                            </Text>
                            {/* Seats */}
                            <Text
                              accessible={true}
                              selectable={false}
                              {...GlobalStyles.TextStyles(theme)['Text'].props}
                              style={StyleSheet.applyWidth(
                                GlobalStyles.TextStyles(theme)['Text'].style,
                                dimensions.width
                              )}
                            >
                              {'Seats:  '}
                              {listData?.seats}
                            </Text>
                            <Button
                              accessible={true}
                              iconPosition={'left'}
                              onPress={() => {
                                try {
                                  deleteFromDeleteArray(listData?.id);
                                  decreaseCount(tempID);
                                  if (listData?.insuranceCount) {
                                    decreaseInsurance(tempID);
                                  }
                                  setDeleteModal(false);
                                  setInsuranceCount(insuranceCount - 1);
                                } catch (err) {
                                  console.error(err);
                                }
                              }}
                              {...GlobalStyles.ButtonStyles(theme)['Button']
                                .props}
                              style={StyleSheet.applyWidth(
                                StyleSheet.compose(
                                  GlobalStyles.ButtonStyles(theme)['Button']
                                    .style,
                                  {
                                    backgroundColor: theme.colors.text.strong,
                                    borderRadius: 4,
                                    color: palettes.Brand.Surface,
                                    fontFamily: 'Poppins_700Bold',
                                  }
                                ),
                                dimensions.width
                              )}
                              title={'Remove RYD'}
                            />
                          </View>
                        </View>
                      )}
                    </>
                  );
                }}
                showsHorizontalScrollIndicator={true}
                showsVerticalScrollIndicator={true}
              />
            </SimpleStyleScrollView>

            <View
              style={StyleSheet.applyWidth(
                {
                  alignItems: 'center',
                  justifyContent: 'center',
                  paddingBottom: 24,
                },
                dimensions.width
              )}
            >
              <View
                style={StyleSheet.applyWidth(
                  { borderRadius: 50, borderWidth: 1, padding: 8 },
                  dimensions.width
                )}
              >
                <Pressable
                  onPress={() => {
                    try {
                      setDeleteModal(false);
                    } catch (err) {
                      console.error(err);
                    }
                  }}
                >
                  <Icon name={'AntDesign/close'} size={50} />
                </Pressable>
              </View>
            </View>
            {/* View 2 */}
            <View
              style={StyleSheet.applyWidth(
                { marginBottom: '12%' },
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
                    { textAlign: 'center' }
                  ),
                  dimensions.width
                )}
              >
                {'By Clicking Remove RYD You Can Remove Item From Your Cart.'}
              </Text>
            </View>
          </View>
        </View>
      </Modal>
    </ScreenContainer>
  );
};

export default withTheme(CustomerChooseRYDScreen);

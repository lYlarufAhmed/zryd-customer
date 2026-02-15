import React from 'react';
import {
  Button,
  Circle,
  Icon,
  Link,
  Pressable,
  Surface,
  Swiper,
  SwiperItem,
  withTheme,
} from '@draftbit/ui';
import { useIsFocused, useNavigation } from '@react-navigation/native';
import { ActivityIndicator, FlatList, Image, Text, View } from 'react-native';
import { Fetch } from 'react-request';
import * as GlobalStyles from '../GlobalStyles.js';
import * as ERYDXanoApi from '../apis/ERYDXanoApi.js';
import * as GlobalVariables from '../config/GlobalVariableContext';
import Images from '../config/Images';
import palettes from '../themes/palettes';
import Breakpoints from '../utils/Breakpoints';
import * as StyleSheet from '../utils/StyleSheet';
import imageSource from '../utils/imageSource';
import useWindowDimensions from '../utils/useWindowDimensions';

const Side2Block = props => {
  const { theme } = props;
  const dimensions = useWindowDimensions();
  const navigation = useNavigation();
  const Constants = GlobalVariables.useValues();
  const Variables = Constants;
  const setGlobalVariableValue = GlobalVariables.useSetValue();
  const [showConfirmDeactivateModal, setShowConfirmDeactivateModal] =
    React.useState(false);
  const [showContactUs, setShowContactUs] = React.useState(false);
  const [showHelp, setShowHelp] = React.useState(false);
  const [showTutorial, setShowTutorial] = React.useState(false);
  const eRYDXanoDeactivateAccountDELETE =
    ERYDXanoApi.useDeactivateAccountDELETE();

  return (
    <View
      style={StyleSheet.applyWidth(
        {
          alignItems: 'flex-end',
          bottom: 0,
          left: 0,
          position: 'absolute',
          right: 0,
          top: 0,
          zIndex: 10,
        },
        dimensions.width
      )}
    >
      {/* Blur Bg */}
      <View
        style={StyleSheet.applyWidth(
          {
            bottom: 0,
            left: 0,
            opacity: 0.54,
            position: 'absolute',
            right: 0,
            top: 0,
          },
          dimensions.width
        )}
      >
        <Button
          accessible={true}
          iconPosition={'left'}
          onPress={() => {
            try {
              setGlobalVariableValue({
                key: 'SHOW_SIDE_MENU',
                value: false,
              });
            } catch (err) {
              console.error(err);
            }
          }}
          title={'Get Started'}
          {...GlobalStyles.ButtonStyles(theme)['Button'].props}
          style={StyleSheet.applyWidth(
            StyleSheet.compose(
              GlobalStyles.ButtonStyles(theme)['Button'].style,
              {
                backgroundColor: 'rgba(0, 0, 0, 0)',
                height: '100%',
                width: '100%',
              }
            ),
            dimensions.width
          )}
        />
      </View>
      {/* Container */}
      <View
        style={StyleSheet.applyWidth(
          { alignItems: 'stretch', height: '85%', width: '80%' },
          dimensions.width
        )}
      >
        {/* Header */}
        <View
          style={StyleSheet.applyWidth(
            {
              alignItems: 'center',
              backgroundColor: Constants['APP_THEME'],
              flexDirection: 'column',
              height: '18%',
              justifyContent: 'space-between',
              paddingLeft: '3%',
              paddingRight: '3%',
              paddingTop: '3%',
            },
            dimensions.width
          )}
        >
          {/* Lebel */}
          <View>
            {/* Lebel Text */}
            <Text
              accessible={true}
              selectable={false}
              {...GlobalStyles.TextStyles(theme)['Text'].props}
              style={StyleSheet.applyWidth(
                StyleSheet.compose(
                  GlobalStyles.TextStyles(theme)['Text'].style,
                  { color: palettes.Brand.Surface, fontSize: 16 }
                ),
                dimensions.width
              )}
            >
              {'Menu Bar'}
            </Text>
          </View>
          {/* Customer Info */}
          <View
            style={StyleSheet.applyWidth(
              {
                alignItems: 'center',
                flexDirection: 'row',
                justifyContent: 'space-between',
                width: '100%',
              },
              dimensions.width
            )}
          >
            {/* User */}
            <Pressable
              onPress={() => {
                try {
                  setGlobalVariableValue({
                    key: 'SHOW_SIDE_MENU',
                    value: false,
                  });
                  if (Constants['ERYD_AUTH_ROLE'].includes('customer')) {
                    navigation.navigate('BottomTabNavigator', {
                      screen: 'CustomerHome',
                      params: { screen: 'CustomerHomeScreen' },
                    });
                  } else {
                    navigation.navigate('BottomTabNavigator', {
                      screen: 'EmployeeDashboard',
                      params: { screen: 'EmployeeDashboardScreen' },
                    });
                  }
                } catch (err) {
                  console.error(err);
                }
              }}
              style={StyleSheet.applyWidth({ width: '75%' }, dimensions.width)}
            >
              <View
                style={StyleSheet.applyWidth(
                  {
                    alignItems: 'center',
                    flex: 1,
                    flexDirection: 'row',
                    justifyContent: 'flex-start',
                  },
                  dimensions.width
                )}
              >
                <Icon
                  size={24}
                  color={palettes.App['Custom Color']}
                  name={'FontAwesome/user-circle'}
                  style={StyleSheet.applyWidth(
                    { marginRight: '3%' },
                    dimensions.width
                  )}
                />
                {/* Auth me */}
                <ERYDXanoApi.FetchAuthMeGET>
                  {({ loading, error, data, refetchAuthMe }) => {
                    const authMeData = data?.json;
                    if (loading) {
                      return <ActivityIndicator />;
                    }

                    if (error || data?.status < 200 || data?.status >= 300) {
                      return <ActivityIndicator />;
                    }

                    return (
                      <View>
                        {/* Customer name */}
                        <>
                          {!(
                            Constants['ERYD_AUTH_ROLE'] ===
                            Constants['ENUM_CUSTOMER_VAL']
                          ) ? null : (
                            <Text
                              accessible={true}
                              selectable={false}
                              {...GlobalStyles.TextStyles(theme)['Text'].props}
                              style={StyleSheet.applyWidth(
                                StyleSheet.compose(
                                  GlobalStyles.TextStyles(theme)['Text'].style,
                                  {
                                    color: palettes.Brand.Surface,
                                    fontSize: 16,
                                    textTransform: 'capitalize',
                                  }
                                ),
                                dimensions.width
                              )}
                            >
                              {authMeData?.profile?.first_name}{' '}
                              {authMeData?.profile?.last_name}
                            </Text>
                          )}
                        </>
                        {/* employee id */}
                        <>
                          {!(
                            Constants['ERYD_AUTH_ROLE'] ===
                            Constants['ENUM_EMPLOYEE_VAL']
                          ) ? null : (
                            <Text
                              accessible={true}
                              selectable={false}
                              {...GlobalStyles.TextStyles(theme)['Text'].props}
                              style={StyleSheet.applyWidth(
                                StyleSheet.compose(
                                  GlobalStyles.TextStyles(theme)['Text'].style,
                                  {
                                    color: palettes.Brand.Surface,
                                    fontSize: 16,
                                  }
                                ),
                                dimensions.width
                              )}
                            >
                              {authMeData?.user?.email}
                            </Text>
                          )}
                        </>
                      </View>
                    );
                  }}
                </ERYDXanoApi.FetchAuthMeGET>
              </View>
            </Pressable>
            {/* Close */}
            <Pressable
              onPress={() => {
                try {
                  setGlobalVariableValue({
                    key: 'SHOW_SIDE_MENU',
                    value: false,
                  });
                } catch (err) {
                  console.error(err);
                }
              }}
            >
              <View
                style={StyleSheet.applyWidth(
                  {
                    alignItems: 'flex-end',
                    height: 48,
                    justifyContent: 'center',
                    width: 48,
                  },
                  dimensions.width
                )}
              >
                <Icon
                  size={24}
                  color={palettes.App['Custom Color']}
                  name={'AntDesign/close'}
                />
              </View>
            </Pressable>
          </View>
        </View>

        <Surface
          elevation={0}
          {...GlobalStyles.SurfaceStyles(theme)['Surface'].props}
          style={StyleSheet.applyWidth(
            StyleSheet.compose(
              GlobalStyles.SurfaceStyles(theme)['Surface'].style,
              { height: '100%' }
            ),
            dimensions.width
          )}
        >
          {/* Menu Items */}
          <View
            style={StyleSheet.applyWidth(
              { flex: 1, justifyContent: 'space-between' },
              dimensions.width
            )}
          >
            {/* View 2 */}
            <View
              style={StyleSheet.applyWidth(
                { alignItems: 'center', justifyContent: 'center' },
                dimensions.width
              )}
            >
              <Image
                {...GlobalStyles.ImageStyles(theme)['Image'].props}
                resizeMode={'contain'}
                source={imageSource(Images['PhotoRoom20240208130254'])}
                style={StyleSheet.applyWidth(
                  StyleSheet.compose(
                    GlobalStyles.ImageStyles(theme)['Image'].style,
                    { width: 240 }
                  ),
                  dimensions.width
                )}
              />
            </View>
            {/* Customer Items */}
            <>
              {!(Constants['ERYD_AUTH_ROLE'] === 'customer') ? null : (
                <View>
                  {/*  RYD History */}
                  <Button
                    accessible={true}
                    iconPosition={'left'}
                    onPress={() => {
                      try {
                        /* hidden 'Set Variable' action */
                        navigation.navigate('BottomTabNavigator', {
                          screen: 'CustomerHome',
                          params: { screen: 'CustomerRYDHistoryScreen' },
                        });
                        setGlobalVariableValue({
                          key: 'SHOW_SIDE_MENU',
                          value: false,
                        });
                      } catch (err) {
                        console.error(err);
                      }
                    }}
                    {...GlobalStyles.ButtonStyles(theme)['CTA'].props}
                    icon={'MaterialIcons/history'}
                    style={StyleSheet.applyWidth(
                      StyleSheet.compose(
                        GlobalStyles.ButtonStyles(theme)['CTA'].style,
                        { textTransform: 'uppercase' }
                      ),
                      dimensions.width
                    )}
                    title={' RYD History'}
                  />
                  {/* How to */}
                  <Button
                    accessible={true}
                    iconPosition={'left'}
                    onPress={() => {
                      try {
                        setShowTutorial(true);
                      } catch (err) {
                        console.error(err);
                      }
                    }}
                    {...GlobalStyles.ButtonStyles(theme)['CTA'].props}
                    icon={'MaterialIcons/touch-app'}
                    style={StyleSheet.applyWidth(
                      StyleSheet.compose(
                        GlobalStyles.ButtonStyles(theme)['CTA'].style,
                        { textTransform: 'uppercase' }
                      ),
                      dimensions.width
                    )}
                    title={'how to ride'}
                  />
                  {/* Help */}
                  <Button
                    accessible={true}
                    iconPosition={'left'}
                    onPress={() => {
                      try {
                        setShowHelp(true);
                      } catch (err) {
                        console.error(err);
                      }
                    }}
                    {...GlobalStyles.ButtonStyles(theme)['CTA'].props}
                    icon={'MaterialIcons/live-help'}
                    style={StyleSheet.applyWidth(
                      StyleSheet.compose(
                        GlobalStyles.ButtonStyles(theme)['CTA'].style,
                        { textTransform: 'uppercase' }
                      ),
                      dimensions.width
                    )}
                    title={'faq'}
                  />
                  {/* Contact us */}
                  <Button
                    accessible={true}
                    iconPosition={'left'}
                    onPress={() => {
                      try {
                        setShowContactUs(true);
                      } catch (err) {
                        console.error(err);
                      }
                    }}
                    {...GlobalStyles.ButtonStyles(theme)['CTA'].props}
                    icon={'MaterialIcons/contact-mail'}
                    style={StyleSheet.applyWidth(
                      StyleSheet.compose(
                        GlobalStyles.ButtonStyles(theme)['CTA'].style,
                        { textTransform: 'uppercase' }
                      ),
                      dimensions.width
                    )}
                    title={'contact us'}
                  />
                  {/* Deactivate Account */}
                  <Button
                    accessible={true}
                    iconPosition={'left'}
                    onPress={() => {
                      try {
                        setShowConfirmDeactivateModal(true);
                      } catch (err) {
                        console.error(err);
                      }
                    }}
                    {...GlobalStyles.ButtonStyles(theme)['CTA'].props}
                    icon={'FontAwesome/warning'}
                    style={StyleSheet.applyWidth(
                      StyleSheet.compose(
                        GlobalStyles.ButtonStyles(theme)['CTA'].style,
                        { textTransform: 'uppercase' }
                      ),
                      dimensions.width
                    )}
                    title={'Deactivate Account'}
                  />
                </View>
              )}
            </>
            {/* Employee Items */}
            <>
              {!(Constants['ERYD_AUTH_ROLE'] === 'store_employee') ? null : (
                <View>
                  {/* Customers */}
                  <Button
                    accessible={true}
                    iconPosition={'left'}
                    onPress={() => {
                      try {
                        setGlobalVariableValue({
                          key: 'SHOW_SIDE_MENU',
                          value: false,
                        });
                        navigation.navigate('BottomTabNavigator', {
                          screen: 'EmployeeDashboard',
                          params: { screen: 'EmployeeUsersScreen' },
                        });
                      } catch (err) {
                        console.error(err);
                      }
                    }}
                    {...GlobalStyles.ButtonStyles(theme)['CTA'].props}
                    icon={'MaterialIcons/history'}
                    style={StyleSheet.applyWidth(
                      StyleSheet.compose(
                        GlobalStyles.ButtonStyles(theme)['CTA'].style,
                        {
                          color: theme.colors.background.brand,
                          textTransform: 'uppercase',
                        }
                      ),
                      dimensions.width
                    )}
                    title={'Customers'}
                  />
                </View>
              )}
            </>
            <View
              style={StyleSheet.applyWidth(
                { alignItems: 'center', marginBottom: 20, marginTop: 10 },
                dimensions.width
              )}
            >
              {/* CTA */}
              <Button
                accessible={true}
                iconPosition={'left'}
                onPress={() => {
                  try {
                    setGlobalVariableValue({
                      key: 'ERYD_AUTH_TOKEN',
                      value: null,
                    });
                    setGlobalVariableValue({
                      key: 'ERYD_AUTH_ROLE',
                      value: null,
                    });
                    setGlobalVariableValue({
                      key: 'ERYD_AUTH_USER_UUID',
                      value: null,
                    });
                    setGlobalVariableValue({
                      key: 'SHOW_SIDE_MENU',
                      value: false,
                    });
                    navigation.navigate('LoginScreen');
                  } catch (err) {
                    console.error(err);
                  }
                }}
                {...GlobalStyles.ButtonStyles(theme)['CTA'].props}
                style={StyleSheet.applyWidth(
                  StyleSheet.compose(
                    GlobalStyles.ButtonStyles(theme)['CTA'].style,
                    {
                      backgroundColor: theme.colors.background.danger,
                      color: theme.colors.background.brand,
                      marginTop: 0,
                      width: '70%',
                    }
                  ),
                  dimensions.width
                )}
                title={'Logout'}
              />
            </View>
          </View>
        </Surface>
      </View>
      {/* Tutorial Container */}
      <>
        {!showTutorial ? null : (
          <View
            style={StyleSheet.applyWidth(
              {
                alignItems: 'stretch',
                bottom: 0,
                left: 0,
                position: 'absolute',
                right: 0,
                top: 0,
                width: '100%',
              },
              dimensions.width
            )}
          >
            {/* Header */}
            <View
              style={StyleSheet.applyWidth(
                {
                  alignItems: 'center',
                  backgroundColor: Constants['APP_THEME'],
                  flexDirection: 'row',
                  justifyContent: 'space-between',
                  paddingLeft: '3%',
                  paddingRight: '3%',
                  paddingTop: '10%',
                },
                dimensions.width
              )}
            >
              {/* View 2 */}
              <View
                style={StyleSheet.applyWidth({ width: 24 }, dimensions.width)}
              />
              <View
                style={StyleSheet.applyWidth(
                  {
                    alignItems: 'center',
                    flex: 1,
                    flexDirection: 'row',
                    justifyContent: 'center',
                  },
                  dimensions.width
                )}
              >
                <Icon
                  size={24}
                  color={palettes.App['Custom Color']}
                  name={'MaterialIcons/touch-app'}
                  style={StyleSheet.applyWidth(
                    { marginRight: '3%' },
                    dimensions.width
                  )}
                />
                <Text
                  accessible={true}
                  selectable={false}
                  {...GlobalStyles.TextStyles(theme)['Text'].props}
                  style={StyleSheet.applyWidth(
                    StyleSheet.compose(
                      GlobalStyles.TextStyles(theme)['Text'].style,
                      {
                        color: palettes.Brand.Surface,
                        fontFamily: 'Poppins_500Medium',
                        fontSize: 18,
                        textTransform: 'uppercase',
                      }
                    ),
                    dimensions.width
                  )}
                >
                  {'How to ryd'}
                </Text>
              </View>
              {/* Close */}
              <Pressable
                onPress={() => {
                  try {
                    setShowTutorial(false);
                  } catch (err) {
                    console.error(err);
                  }
                }}
              >
                <View
                  style={StyleSheet.applyWidth(
                    {
                      alignItems: 'flex-end',
                      height: 48,
                      justifyContent: 'center',
                      width: 48,
                    },
                    dimensions.width
                  )}
                >
                  <Icon
                    size={24}
                    color={palettes.App['Custom Color']}
                    name={'AntDesign/close'}
                  />
                </View>
              </Pressable>
            </View>

            <Surface
              elevation={0}
              {...GlobalStyles.SurfaceStyles(theme)['Surface'].props}
              style={StyleSheet.applyWidth(
                StyleSheet.compose(
                  GlobalStyles.SurfaceStyles(theme)['Surface'].style,
                  { alignItems: 'center', height: '100%', paddingTop: '10%' }
                ),
                dimensions.width
              )}
            >
              {/* Tuturials */}
              <ERYDXanoApi.FetchGetTutorialInstructionGET>
                {({ loading, error, data, refetchGetTutorialInstruction }) => {
                  const tuturialsData = data?.json;
                  if (loading) {
                    return <ActivityIndicator />;
                  }

                  if (error || data?.status < 200 || data?.status >= 300) {
                    return <ActivityIndicator />;
                  }

                  return (
                    <Swiper
                      data={tuturialsData}
                      dotColor={theme.colors.text.light}
                      dotsTouchable={true}
                      hideDots={false}
                      keyExtractor={(swiperData, index) =>
                        swiperData?.id ??
                        swiperData?.uuid ??
                        index?.toString() ??
                        JSON.stringify(swiperData)
                      }
                      listKey={'Mnbc40pn'}
                      loop={false}
                      minDistanceForAction={0.2}
                      minDistanceToCapture={5}
                      renderItem={({ item, index }) => {
                        const swiperData = item;
                        return (
                          <SwiperItem>
                            {/* Wrapper */}
                            <View
                              style={StyleSheet.applyWidth(
                                { alignItems: 'center' },
                                dimensions.width
                              )}
                            >
                              <Circle
                                {...GlobalStyles.CircleStyles(theme)['Circle']
                                  .props}
                                style={StyleSheet.applyWidth(
                                  StyleSheet.compose(
                                    GlobalStyles.CircleStyles(theme)['Circle']
                                      .style,
                                    {
                                      backgroundColor: 'rgba(0, 0, 0, 0)',
                                      borderWidth: 2,
                                      height: 250,
                                      marginBottom: '10%',
                                      overflow: 'hidden',
                                      width: 250,
                                    }
                                  ),
                                  dimensions.width
                                )}
                              >
                                <Image
                                  {...GlobalStyles.ImageStyles(theme)['Image']
                                    .props}
                                  resizeMode={'contain'}
                                  source={imageSource(
                                    `${swiperData?.graphics?.url}`
                                  )}
                                  style={StyleSheet.applyWidth(
                                    StyleSheet.compose(
                                      GlobalStyles.ImageStyles(theme)['Image']
                                        .style,
                                      {
                                        borderRadius: 100,
                                        height: '100%',
                                        width: '100%',
                                      }
                                    ),
                                    dimensions.width
                                  )}
                                />
                              </Circle>

                              <Text
                                accessible={true}
                                selectable={false}
                                {...GlobalStyles.TextStyles(theme)[
                                  'Onboarding_Screen_Headers'
                                ].props}
                                style={StyleSheet.applyWidth(
                                  GlobalStyles.TextStyles(theme)[
                                    'Onboarding_Screen_Headers'
                                  ].style,
                                  dimensions.width
                                )}
                              >
                                {swiperData?.title}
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
                                    { marginTop: 8, textAlign: 'center' }
                                  ),
                                  dimensions.width
                                )}
                              >
                                {swiperData?.instruction}
                              </Text>
                            </View>
                          </SwiperItem>
                        );
                      }}
                      timeout={0}
                      vertical={false}
                      {...GlobalStyles.SwiperStyles(theme)['Swiper'].props}
                      dotActiveColor={theme.colors.text.strong}
                      style={StyleSheet.applyWidth(
                        StyleSheet.compose(
                          GlobalStyles.SwiperStyles(theme)['Swiper'].style,
                          { height: '80%' }
                        ),
                        dimensions.width
                      )}
                    />
                  );
                }}
              </ERYDXanoApi.FetchGetTutorialInstructionGET>
            </Surface>
          </View>
        )}
      </>
      {/* FAQ container */}
      <>
        {!showHelp ? null : (
          <View
            style={StyleSheet.applyWidth(
              {
                alignItems: 'stretch',
                bottom: 0,
                left: 0,
                position: 'absolute',
                right: 0,
                top: 0,
                width: '100%',
              },
              dimensions.width
            )}
          >
            {/* Header */}
            <View
              style={StyleSheet.applyWidth(
                {
                  alignItems: 'center',
                  backgroundColor: Constants['APP_THEME'],
                  flexDirection: 'row',
                  justifyContent: 'space-between',
                  paddingLeft: '3%',
                  paddingRight: '3%',
                  paddingTop: '10%',
                },
                dimensions.width
              )}
            >
              {/* View 2 */}
              <View
                style={StyleSheet.applyWidth({ width: 24 }, dimensions.width)}
              />
              <View
                style={StyleSheet.applyWidth(
                  {
                    alignItems: 'center',
                    flex: 1,
                    flexDirection: 'row',
                    justifyContent: 'center',
                  },
                  dimensions.width
                )}
              >
                <Icon
                  size={24}
                  color={palettes.App['Custom Color']}
                  name={'MaterialIcons/live-help'}
                  style={StyleSheet.applyWidth(
                    { marginRight: '3%' },
                    dimensions.width
                  )}
                />
                <Text
                  accessible={true}
                  selectable={false}
                  {...GlobalStyles.TextStyles(theme)['Text'].props}
                  style={StyleSheet.applyWidth(
                    StyleSheet.compose(
                      GlobalStyles.TextStyles(theme)['Text'].style,
                      {
                        color: palettes.Brand.Surface,
                        fontFamily: 'Poppins_500Medium',
                        fontSize: 18,
                        textTransform: 'uppercase',
                      }
                    ),
                    dimensions.width
                  )}
                >
                  {'FAQ'}
                </Text>
              </View>
              {/* Close */}
              <Pressable
                onPress={() => {
                  try {
                    setShowHelp(false);
                  } catch (err) {
                    console.error(err);
                  }
                }}
              >
                <View
                  style={StyleSheet.applyWidth(
                    {
                      alignItems: 'flex-end',
                      height: 48,
                      justifyContent: 'center',
                      width: 48,
                    },
                    dimensions.width
                  )}
                >
                  <Icon
                    size={24}
                    color={palettes.App['Custom Color']}
                    name={'AntDesign/close'}
                  />
                </View>
              </Pressable>
            </View>

            <Surface
              elevation={0}
              {...GlobalStyles.SurfaceStyles(theme)['Surface'].props}
              style={StyleSheet.applyWidth(
                StyleSheet.compose(
                  GlobalStyles.SurfaceStyles(theme)['Surface'].style,
                  { alignItems: 'center', flex: 1, paddingTop: '10%' }
                ),
                dimensions.width
              )}
            >
              {/* FAQs */}
              <ERYDXanoApi.FetchGetFAQsGET>
                {({ loading, error, data, refetchGetFAQs }) => {
                  const fAQsData = data?.json;
                  if (loading) {
                    return <ActivityIndicator />;
                  }

                  if (error || data?.status < 200 || data?.status >= 300) {
                    return <ActivityIndicator />;
                  }

                  return (
                    <FlatList
                      data={fAQsData}
                      horizontal={false}
                      inverted={false}
                      keyExtractor={(listData, index) =>
                        listData?.id ??
                        listData?.uuid ??
                        index?.toString() ??
                        JSON.stringify(listData)
                      }
                      keyboardShouldPersistTaps={'never'}
                      listKey={'eixZfpEF'}
                      nestedScrollEnabled={false}
                      numColumns={1}
                      onEndReachedThreshold={0.5}
                      renderItem={({ item, index }) => {
                        const listData = item;
                        return (
                          <View
                            style={StyleSheet.applyWidth(
                              { alignItems: 'center', padding: 12 },
                              dimensions.width
                            )}
                          >
                            <Link
                              accessible={true}
                              selectable={false}
                              {...GlobalStyles.LinkStyles(theme)['Link'].props}
                              style={StyleSheet.applyWidth(
                                StyleSheet.compose(
                                  GlobalStyles.LinkStyles(theme)['Link'].style,
                                  {
                                    color: theme.colors.text.strong,
                                    fontFamily: 'Poppins_600SemiBold_Italic',
                                    fontSize: 16,
                                    textAlign: 'center',
                                  }
                                ),
                                dimensions.width
                              )}
                              title={`${listData?.Title}`}
                            />
                            <Text
                              accessible={true}
                              selectable={false}
                              {...GlobalStyles.TextStyles(theme)['Text'].props}
                              style={StyleSheet.applyWidth(
                                StyleSheet.compose(
                                  GlobalStyles.TextStyles(theme)['Text'].style,
                                  { marginTop: 12, textAlign: 'center' }
                                ),
                                dimensions.width
                              )}
                            >
                              {listData?.description}
                            </Text>
                          </View>
                        );
                      }}
                      showsHorizontalScrollIndicator={true}
                      showsVerticalScrollIndicator={true}
                      contentContainerStyle={StyleSheet.applyWidth(
                        { marginBottom: 40 },
                        dimensions.width
                      )}
                    />
                  );
                }}
              </ERYDXanoApi.FetchGetFAQsGET>
            </Surface>
          </View>
        )}
      </>
      {/* Contact us container */}
      <>
        {!showContactUs ? null : (
          <View
            style={StyleSheet.applyWidth(
              {
                alignItems: 'stretch',
                bottom: 0,
                left: 0,
                position: 'absolute',
                right: 0,
                top: 0,
                width: '100%',
              },
              dimensions.width
            )}
          >
            {/* Header */}
            <View
              style={StyleSheet.applyWidth(
                {
                  alignItems: 'center',
                  backgroundColor: Constants['APP_THEME'],
                  flexDirection: 'row',
                  justifyContent: 'space-between',
                  paddingLeft: '3%',
                  paddingRight: '3%',
                  paddingTop: '10%',
                },
                dimensions.width
              )}
            >
              {/* View 2 */}
              <View
                style={StyleSheet.applyWidth({ width: 48 }, dimensions.width)}
              />
              <View
                style={StyleSheet.applyWidth(
                  {
                    alignItems: 'center',
                    flex: 1,
                    flexDirection: 'row',
                    justifyContent: 'center',
                  },
                  dimensions.width
                )}
              >
                <Icon
                  size={24}
                  color={palettes.App['Custom Color']}
                  name={'MaterialIcons/contact-mail'}
                  style={StyleSheet.applyWidth(
                    { marginRight: '3%' },
                    dimensions.width
                  )}
                />
                <Text
                  accessible={true}
                  selectable={false}
                  {...GlobalStyles.TextStyles(theme)['Text'].props}
                  style={StyleSheet.applyWidth(
                    StyleSheet.compose(
                      GlobalStyles.TextStyles(theme)['Text'].style,
                      {
                        color: palettes.Brand.Surface,
                        fontFamily: 'Poppins_500Medium',
                        fontSize: 18,
                        textTransform: 'uppercase',
                      }
                    ),
                    dimensions.width
                  )}
                >
                  {'Contact us'}
                </Text>
              </View>
              {/* Close */}
              <Pressable
                onPress={() => {
                  try {
                    setShowContactUs(false);
                  } catch (err) {
                    console.error(err);
                  }
                }}
              >
                <View
                  style={StyleSheet.applyWidth(
                    {
                      alignItems: 'flex-end',
                      height: 48,
                      justifyContent: 'center',
                      width: 48,
                    },
                    dimensions.width
                  )}
                >
                  <Icon
                    size={24}
                    color={palettes.App['Custom Color']}
                    name={'AntDesign/close'}
                  />
                </View>
              </Pressable>
            </View>

            <Surface
              elevation={0}
              {...GlobalStyles.SurfaceStyles(theme)['Surface'].props}
              style={StyleSheet.applyWidth(
                StyleSheet.compose(
                  GlobalStyles.SurfaceStyles(theme)['Surface'].style,
                  {
                    alignItems: 'center',
                    height: '100%',
                    justifyContent: 'center',
                    paddingTop: '10%',
                  }
                ),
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
                {
                  'Address: 2121 LAMAR ST,\nHOUSTON, TX 77003\n\nEmail: CONTACT@ERYD.US\nTel: 832-426-3333'
                }
              </Text>
            </Surface>
          </View>
        )}
      </>
      {/* Confirm Modal */}
      <>
        {!showConfirmDeactivateModal ? null : (
          <View
            style={StyleSheet.applyWidth(
              {
                alignItems: 'center',
                bottom: 0,
                justifyContent: 'center',
                left: 0,
                position: 'absolute',
                right: 0,
                top: 0,
              },
              dimensions.width
            )}
          >
            {/* Modal Blur Bg */}
            <View
              style={StyleSheet.applyWidth(
                {
                  backgroundColor: palettes.Brand.Surface,
                  bottom: 0,
                  left: 0,
                  opacity: 0.54,
                  position: 'absolute',
                  right: 0,
                  top: 0,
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
                title={'Get Started'}
                {...GlobalStyles.ButtonStyles(theme)['Button'].props}
                style={StyleSheet.applyWidth(
                  StyleSheet.compose(
                    GlobalStyles.ButtonStyles(theme)['Button'].style,
                    {
                      backgroundColor: 'rgba(0, 0, 0, 0)',
                      height: '100%',
                      width: '100%',
                    }
                  ),
                  dimensions.width
                )}
              />
            </View>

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
                  {'Are you sure?'}
                </Text>
              </View>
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
                  <Text
                    accessible={true}
                    selectable={false}
                    {...GlobalStyles.TextStyles(theme)['Text'].props}
                    style={StyleSheet.applyWidth(
                      GlobalStyles.TextStyles(theme)['Text'].style,
                      dimensions.width
                    )}
                  >
                    {'You want to deactivate account?'}
                  </Text>
                </View>
                {/* View 2 */}
                <View
                  style={StyleSheet.applyWidth(
                    { flexDirection: 'row', justifyContent: 'space-between' },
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
                      GlobalStyles.ButtonStyles(theme)['CTA'].style,
                      dimensions.width
                    )}
                    title={'Cancel'}
                  />
                  {/* Button 2 */}
                  <Button
                    accessible={true}
                    iconPosition={'left'}
                    onPress={() => {
                      const handler = async () => {
                        try {
                          (
                            await eRYDXanoDeactivateAccountDELETE.mutateAsync({
                              user_id: Constants['ERYD_AUTH_USER_UUID'],
                            })
                          )?.json;
                          setShowConfirmDeactivateModal(false);
                          setGlobalVariableValue({
                            key: 'SHOW_SIDE_MENU',
                            value: false,
                          });
                          setGlobalVariableValue({
                            key: 'ERYD_AUTH_TOKEN',
                            value: null,
                          });
                          navigation.navigate('WelcomeScreen');
                        } catch (err) {
                          console.error(err);
                        }
                      };
                      handler();
                    }}
                    {...GlobalStyles.ButtonStyles(theme)['CTA'].props}
                    style={StyleSheet.applyWidth(
                      StyleSheet.compose(
                        GlobalStyles.ButtonStyles(theme)['CTA'].style,
                        { backgroundColor: theme.colors.background.danger }
                      ),
                      dimensions.width
                    )}
                    title={'Continue'}
                  />
                </View>
              </View>
            </Surface>
          </View>
        )}
      </>
    </View>
  );
};

export default withTheme(Side2Block);

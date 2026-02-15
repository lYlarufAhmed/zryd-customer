import React from 'react';
import {
  Button,
  Checkbox,
  Markdown,
  ScreenContainer,
  SimpleStyleScrollView,
  Surface,
  withTheme,
} from '@draftbit/ui';
import { useIsFocused } from '@react-navigation/native';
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
import LogoBlock from '../components/LogoBlock';
import SideMenuBlock from '../components/SideMenuBlock';
import TopNavigationBlock from '../components/TopNavigationBlock';
import * as GlobalVariables from '../config/GlobalVariableContext';
import Images from '../config/Images';
import * as CustomCode from '../custom-files/CustomCode';
import * as Lottie from '../custom-files/Lottie';
import * as SignatureCanvas from '../custom-files/SignatureCanvas';
import showBasicFlashMessage from '../global-functions/showBasicFlashMessage';
import palettes from '../themes/palettes';
import * as Utils from '../utils';
import Breakpoints from '../utils/Breakpoints';
import * as StyleSheet from '../utils/StyleSheet';
import imageSource from '../utils/imageSource';
import useWindowDimensions from '../utils/useWindowDimensions';

const CustomerHomeScreen = props => {
  const { theme, navigation } = props;
  const dimensions = useWindowDimensions();
  const Constants = GlobalVariables.useValues();
  const Variables = Constants;
  const setGlobalVariableValue = GlobalVariables.useSetValue();
  const [checkboxValue, setCheckboxValue] = React.useState(false);
  const [checkingStatus, setCheckingStatus] = React.useState(false);
  const [currLocation, setCurrLocation] = React.useState({});
  const [errorMsg, setErrorMsg] = React.useState('');
  const [fetchErr, setFetchErr] = React.useState('');
  const [onGoingOrder, setOnGoingOrder] = React.useState({});
  const [show_sig_pad, setShow_sig_pad] = React.useState(false);
  const [showingMore, setShowingMore] = React.useState(false);
  const [sigBase, setSigBase] = React.useState('');
  const [storeLocations, setStoreLocations] = React.useState([]);
  const [uploading, setUploading] = React.useState(false);
  const WaitAndNav = approvedStatus => {
    setTimeout(() => {
      console.log("i'm inside of Wait and nav...");
      setCheckingStatus(false);
      if (approvedStatus === 'Approved') {
        navigation.navigate('BottomTabNavigator', {
          screen: 'CustomerHome',
          params: { screen: 'CustomerChooseRYDScreen' },
        });
      } else {
        navigation.navigate('LoginScreen');
      }
    }, 2400);
  };
  const eRYDXanoUploadSignaturePOST = ERYDXanoApi.useUploadSignaturePOST();
  const isFocused = useIsFocused();
  React.useEffect(() => {
    const handler = async () => {
      try {
        if (!isFocused) {
          return;
        }
        /* hidden 'API Request' action */
        /* hidden 'Set Variable' action */
        /* hidden 'Set Variable' action */
        /* hidden 'Conditional Stop' action */
        const authMe = (await ERYDXanoApi.authMeGET(Constants))?.json;
        setGlobalVariableValue({
          key: 'ONBOARDING_USER',
          value: (() => {
            const e = authMe;
            console.log(e);
            return e;
          })(),
        });
        if (!Constants['ZRYD_AUTH_TOKEN']) {
          return;
        }
        setShow_sig_pad(authMe?.profile?.signature ? false : true);
      } catch (err) {
        console.error(err);
      }
    };
    handler();
  }, [isFocused]);

  return (
    <ScreenContainer
      scrollable={false}
      hasBottomSafeArea={true}
      hasSafeArea={true}
      hasTopSafeArea={true}
    >
      <TopNavigationBlock isBackIconVisible={false} screenName={'Home'} />
      <>{!Constants['SHOW_SIDE_MENU'] ? null : <SideMenuBlock />}</>
      {/* Container */}
      <View
        style={StyleSheet.applyWidth(
          { flex: 1, height: '100%' },
          dimensions.width
        )}
      >
        {/* Main */}
        <View
          style={StyleSheet.applyWidth(
            { flex: 1, height: '100%', justifyContent: 'space-between' },
            dimensions.width
          )}
        >
          {/* Logo 2 */}
          <LogoBlock />
          {/* Ryd Now! */}
          <View
            style={StyleSheet.applyWidth(
              {
                alignItems: 'center',
                flex: 1,
                justifyContent: 'space-evenly',
                paddingBottom: '16%',
              },
              dimensions.width
            )}
          >
            <Image
              {...GlobalStyles.ImageStyles(theme)['Image'].props}
              resizeMode={'contain'}
              source={imageSource(Images['Image1'])}
              style={StyleSheet.applyWidth(
                StyleSheet.compose(
                  GlobalStyles.ImageStyles(theme)['Image'].style,
                  { height: 250, width: '100%' }
                ),
                dimensions.width
              )}
            />
            {/* RYD Now */}
            <Button
              accessible={true}
              iconPosition={'left'}
              onPress={() => {
                const handler = async () => {
                  try {
                    setCheckingStatus(true);
                    const status = (
                      await ERYDXanoApi.getCustomerVeriffStatusGET(Constants)
                    )?.json;
                    /* hidden 'Log to Console' action */
                    setCheckingStatus(false);
                    /* hidden 'Run a Custom Function' action */
                    if (status === 'Approved') {
                      navigation.navigate('BottomTabNavigator', {
                        screen: 'CustomerHome',
                        params: { screen: 'CustomerChooseRYDScreen' },
                      });
                    } else {
                      showBasicFlashMessage(
                        'Please complete your verification!',
                        'warning',
                        undefined,
                        undefined,
                        undefined,
                        undefined
                      );
                      if (navigation.canGoBack()) {
                        navigation.popToTop();
                      }
                      navigation.replace('LoginScreen');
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
                    borderRadius: 4,
                    color: theme.colors.background.brand,
                    fontSize: 24,
                    height: 60,
                    width: '94%',
                  }
                ),
                dimensions.width
              )}
              title={'RYD Now!'}
            />
          </View>
        </View>
      </View>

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
      {/* Modal Waiver */}
      <Modal
        supportedOrientations={['portrait', 'landscape']}
        transparent={false}
        animationType={'fade'}
        presentationStyle={'pageSheet'}
        visible={show_sig_pad}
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
            <ERYDXanoApi.FetchGetSignupWaiverGET
              handlers={{
                onData: fetchData => {
                  try {
                    /* hidden 'Log to Console' action */
                  } catch (err) {
                    console.error(err);
                  }
                },
              }}
            >
              {({ loading, error, data, refetchGetSignupWaiver }) => {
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
            </ERYDXanoApi.FetchGetSignupWaiverGET>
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
                  <Utils.CustomCodeErrorBoundary>
                    <SignatureCanvas.Onboarding
                      theme={props.theme}
                      setSig={setSigBase}
                      sig={sigBase}
                    />
                  </Utils.CustomCodeErrorBoundary>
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

export default withTheme(CustomerHomeScreen);

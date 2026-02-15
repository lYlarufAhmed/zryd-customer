import React from 'react';
import {
  Button,
  Checkbox,
  Icon,
  Markdown,
  Pressable,
  ScreenContainer,
  SimpleStyleScrollView,
  Touchable,
  withTheme,
} from '@draftbit/ui';
import { useIsFocused } from '@react-navigation/native';
import { ActivityIndicator, Text, View } from 'react-native';
import { Fetch } from 'react-request';
import * as GlobalStyles from '../GlobalStyles.js';
import * as ERYDXanoApi from '../apis/ERYDXanoApi.js';
import * as GlobalVariables from '../config/GlobalVariableContext';
import * as CustomCode from '../custom-files/CustomCode';
import * as ExternalPackages from '../custom-files/ExternalPackages';
import * as SignatureCanvas from '../custom-files/SignatureCanvas';
import formatTS from '../global-functions/formatTS';
import palettes from '../themes/palettes';
import * as Utils from '../utils';
import Breakpoints from '../utils/Breakpoints';
import * as StyleSheet from '../utils/StyleSheet';
import useWindowDimensions from '../utils/useWindowDimensions';

const CustomerOnboardingTandCScreen = props => {
  const { theme, navigation } = props;
  const dimensions = useWindowDimensions();
  const Constants = GlobalVariables.useValues();
  const Variables = Constants;
  const [checkboxValue, setCheckboxValue] = React.useState(false);
  const [errorMsg, setErrorMsg] = React.useState('');
  const [show_sig_pad, setShow_sig_pad] = React.useState(false);
  const [showingMore, setShowingMore] = React.useState(false);
  const [sigBase, setSigBase] = React.useState('');
  const [uploading, setUploading] = React.useState(false);
  const readSig = () => {
    readSignature();
  };

  const startCardEntryFlow = async () => {
    const cardEntryConfig = {
      collectPostalCode: false,
    };
    console.log('start card entry');
    try {
      await ExternalPackages.SQIPCardEntry.startCardEntryFlow(
        cardEntryConfig,
        onCardNonceRequestSuccess,
        onCardEntryCancel
      );
    } catch (e) {
      console.log('error in on start function', e.message);
    }
  };
  const ref = React.useRef();
  const readSignature = () => {
    ref.current.readSignature();
  };
  const eRYDXanoUploadSignaturePOST = ERYDXanoApi.useUploadSignaturePOST();
  const isFocused = useIsFocused();
  React.useEffect(() => {
    try {
      if (!isFocused) {
        return;
      }
      /* hidden 'API Request' action */
      if (Constants['ONBOARDING_USER']?.profile?.signature?.url) {
        navigation.navigate('BottomTabNavigator');
      }
    } catch (err) {
      console.error(err);
    }
  }, [isFocused]);

  return (
    <ScreenContainer
      scrollable={false}
      hasSafeArea={true}
      hasTopSafeArea={false}
    >
      {/* Header */}
      <View
        style={StyleSheet.applyWidth(
          {
            alignItems: 'center',
            backgroundColor: Constants['APP_THEME'],
            flexDirection: 'row',
            height: 55,
            justifyContent: 'space-between',
          },
          dimensions.width
        )}
      >
        {/* Notification */}
        <Pressable>
          <View
            style={StyleSheet.applyWidth(
              {
                alignItems: 'center',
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
              name={'AntDesign/arrowleft'}
            />
          </View>
        </Pressable>

        <Text
          accessible={true}
          selectable={false}
          {...GlobalStyles.TextStyles(theme)['Internal_Screen_Headings'].props}
          style={StyleSheet.applyWidth(
            GlobalStyles.TextStyles(theme)['Internal_Screen_Headings'].style,
            dimensions.width
          )}
        >
          {'Terms & Conditions'}
        </Text>
        {/* Menu */}
        <Pressable disabled={true}>
          <View
            style={StyleSheet.applyWidth(
              {
                alignItems: 'center',
                height: 48,
                justifyContent: 'center',
                width: 48,
              },
              dimensions.width
            )}
          ></View>
        </Pressable>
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
          <ERYDXanoApi.FetchGetSignupWaiverGET>
            {({ loading, error, data, refetchGetSignupWaiver }) => {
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
          </ERYDXanoApi.FetchGetSignupWaiverGET>
        </SimpleStyleScrollView>
        {/* View 3 */}
        <View
          style={StyleSheet.applyWidth(
            { paddingLeft: '3%', paddingTop: '5%' },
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
            {!checkboxValue ? null : (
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
                      /* hidden 'Set Variable' action */
                      if (navigation.canGoBack()) {
                        navigation.popToTop();
                      }
                      navigation.replace('BottomTabNavigator');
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
    </ScreenContainer>
  );
};

export default withTheme(CustomerOnboardingTandCScreen);

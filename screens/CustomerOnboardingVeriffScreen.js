import React from 'react';
import { Button, ScreenContainer, withTheme } from '@draftbit/ui';
import { useIsFocused } from '@react-navigation/native';
import * as WebBrowser from 'expo-web-browser';
import { ActivityIndicator, Text, View } from 'react-native';
import { Fetch } from 'react-request';
import * as GlobalStyles from '../GlobalStyles.js';
import * as VeriffAPIApi from '../apis/VeriffAPIApi.js';
import LogoBlock from '../components/LogoBlock';
import * as GlobalVariables from '../config/GlobalVariableContext';
import generateDeepLinkingURI from '../global-functions/generateDeepLinkingURI';
import startVeriffSessionAndReturnStatusAsync from '../global-functions/startVeriffSessionAndReturnStatusAsync';
import palettes from '../themes/palettes';
import Breakpoints from '../utils/Breakpoints';
import * as StyleSheet from '../utils/StyleSheet';
import useWindowDimensions from '../utils/useWindowDimensions';

const CustomerOnboardingVeriffScreen = props => {
  const { theme, navigation } = props;
  const dimensions = useWindowDimensions();
  const Constants = GlobalVariables.useValues();
  const Variables = Constants;
  const setGlobalVariableValue = GlobalVariables.useSetValue();
  const [country, setCountry] = React.useState('');
  const [docNumber, setDocNumber] = React.useState('');
  const [infoUpdated, setInfoUpdated] = React.useState(false);
  const [isSubmitting, setIsSubmitting] = React.useState(false);
  const [pickerValue, setPickerValue] = React.useState('');
  const [sessionUrl, setSessionUrl] = React.useState('');
  const [textInputValue, setTextInputValue] = React.useState('');
  const veriffAPICreateABasicSessionPOST =
    VeriffAPIApi.useCreateABasicSessionPOST();
  const isFocused = useIsFocused();
  React.useEffect(() => {
    const handler = async () => {
      try {
        if (!isFocused) {
          return;
        }
        const sessionUrl = Constants['ONGOING_SESSION']?.verification?.url;
        if (sessionUrl) {
          await WebBrowser.openBrowserAsync(`${sessionUrl}`);
        } else {
          /* hidden 'API Request' action */
          /* hidden 'Set Variable' action */
          /* hidden 'Run a Custom Function' action */
          /* hidden 'Navigate' action */
        }
      } catch (err) {
        console.error(err);
      }
    };
    handler();
  }, [isFocused]);

  return (
    <ScreenContainer
      hasSafeArea={false}
      scrollable={false}
      hasTopSafeArea={true}
    >
      {/* Main */}
      <View
        style={StyleSheet.applyWidth(
          { flex: 1, padding: '3%' },
          dimensions.width
        )}
      >
        <LogoBlock />
        {/* Veriff session */}
        <>
          {Constants['ONGOING_SESSION']?.verification?.url ? null : (
            <VeriffAPIApi.FetchCreateABasicSessionPOST
              handlers={{
                on2xx: veriffSessionData => {
                  const handler = async () => {
                    try {
                      setGlobalVariableValue({
                        key: 'ONGOING_SESSION',
                        value: veriffSessionData?.json,
                      });
                      await WebBrowser.openBrowserAsync(
                        `${veriffSessionData?.json?.verification?.url}`
                      );
                    } catch (err) {
                      console.error(err);
                    }
                  };
                  handler();
                },
              }}
              redirectUrl={(() => {
                const e = generateDeepLinkingURI(
                  'CustomerOnboardingVeriffResultScreen'
                );
                console.log(e);
                return e;
              })()}
              userId={''}
            >
              {({ loading, error, data, refetchCreateABasicSession }) => {
                const veriffSessionData = data?.json;
                if (loading) {
                  return <ActivityIndicator />;
                }

                if (error || data?.status < 200 || data?.status >= 300) {
                  return <ActivityIndicator />;
                }

                return null;
              }}
            </VeriffAPIApi.FetchCreateABasicSessionPOST>
          )}
        </>
        <>
          {!Constants['ONGOING_SESSION']?.verification?.url ? null : (
            <View
              style={StyleSheet.applyWidth(
                { alignItems: 'center', flex: 1, justifyContent: 'center' },
                dimensions.width
              )}
            >
              {/* Message */}
              <Text
                accessible={true}
                selectable={false}
                {...GlobalStyles.TextStyles(theme)['Tab_Menu'].props}
                style={StyleSheet.applyWidth(
                  StyleSheet.compose(
                    GlobalStyles.TextStyles(theme)['Tab_Menu'].style,
                    { fontSize: 18 }
                  ),
                  dimensions.width
                )}
              >
                {Constants['ONGOING_SESSION']?.verification.status === 'created'
                  ? 'Please complete the Veriff verification'
                  : 'There is a problem with the veriff session please retry'}
              </Text>
              {/* Complete */}
              <>
                {!(
                  Constants['ONGOING_SESSION']?.verification.status ===
                  'created'
                ) ? null : (
                  <Button
                    accessible={true}
                    iconPosition={'left'}
                    onPress={() => {
                      const handler = async () => {
                        try {
                          await WebBrowser.openBrowserAsync(
                            `${Constants['ONGOING_SESSION']?.verification?.url}`
                          );
                        } catch (err) {
                          console.error(err);
                        }
                      };
                      handler();
                    }}
                    {...GlobalStyles.ButtonStyles(theme)['CTA'].props}
                    style={StyleSheet.applyWidth(
                      GlobalStyles.ButtonStyles(theme)['CTA'].style,
                      dimensions.width
                    )}
                    title={"Let's go!"}
                  />
                )}
              </>
              {/* Retry */}
              <>
                {Constants['ONGOING_SESSION']?.verification.status ===
                'created' ? null : (
                  <Button
                    accessible={true}
                    iconPosition={'left'}
                    onPress={() => {
                      try {
                        setGlobalVariableValue({
                          key: 'ONGOING_SESSION',
                          value: {},
                        });
                      } catch (err) {
                        console.error(err);
                      }
                    }}
                    {...GlobalStyles.ButtonStyles(theme)['CTA'].props}
                    style={StyleSheet.applyWidth(
                      GlobalStyles.ButtonStyles(theme)['CTA'].style,
                      dimensions.width
                    )}
                    title={'Retry'}
                  />
                )}
              </>
            </View>
          )}
        </>
      </View>
    </ScreenContainer>
  );
};

export default withTheme(CustomerOnboardingVeriffScreen);

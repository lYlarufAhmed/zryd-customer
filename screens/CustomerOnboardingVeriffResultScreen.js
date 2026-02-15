import React from 'react';
import { Button, ScreenContainer, withTheme } from '@draftbit/ui';
import { useIsFocused } from '@react-navigation/native';
import { ActivityIndicator, Platform, Text, View } from 'react-native';
import { Fetch } from 'react-request';
import * as GlobalStyles from '../GlobalStyles.js';
import * as ERYDXanoApi from '../apis/ERYDXanoApi.js';
import LogoBlock from '../components/LogoBlock';
import * as GlobalVariables from '../config/GlobalVariableContext';
import * as CustomCode from '../custom-files/CustomCode';
import * as ExternalPackages from '../custom-files/ExternalPackages';
import showBasicFlashMessage from '../global-functions/showBasicFlashMessage';
import palettes from '../themes/palettes';
import Breakpoints from '../utils/Breakpoints';
import * as StyleSheet from '../utils/StyleSheet';
import useWindowDimensions from '../utils/useWindowDimensions';

const defaultProps = {
  dob: '',
  firstName: 'Maruf',
  gender: '',
  lastName: 'Ahmed',
  redirected: '',
  requiringSigning: true,
};

const CustomerOnboardingVeriffResultScreen = props => {
  const { theme, navigation } = props;
  const dimensions = useWindowDimensions();
  const Constants = GlobalVariables.useValues();
  const Variables = Constants;
  const setGlobalVariableValue = GlobalVariables.useSetValue();
  const [country, setCountry] = React.useState('');
  const [docNumber, setDocNumber] = React.useState('');
  const [isSubmitting, setIsSubmitting] = React.useState(false);
  const [pickerValue, setPickerValue] = React.useState('');
  const [resultMessage, setResultMessage] = React.useState('');
  const [textInputValue, setTextInputValue] = React.useState('');
  const dismissWebBrowser = () => {
    try {
      ExternalPackages.WebBrowser.dismissBrowser();
    } catch (e) {
      console.log(e);
    }
  };

  const isVerificationRequired = (Variables, status) => {
    return !Variables.VERIFF_POSITIVE_STATUS.includes(status);
  };
  const isFocused = useIsFocused();
  React.useEffect(() => {
    try {
      if (!isFocused) {
        return;
      }
      if (Platform.OS === 'ios') {
        dismissWebBrowser();
      }
    } catch (err) {
      console.error(err);
    }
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
        <>
          {!Constants['ONGOING_SESSION']?.verification?.id ? null : (
            <ERYDXanoApi.FetchCheckVeriffStatusGET
              handlers={{
                on401: fetchData => {
                  try {
                    /* hidden 'Set Variable' action */
                    /* hidden 'Set Variable' action */
                    /* hidden 'Set Variable' action */
                    /* hidden 'Navigate' action */
                  } catch (err) {
                    console.error(err);
                  }
                },
                onData: fetchData => {
                  try {
                    /* hidden 'Run a Custom Function' action */
                    /* hidden 'If/Else' action */
                    /* hidden 'If/Else' action */
                    setResultMessage(
                      fetchData?.message
                        ? fetchData?.message
                        : fetchData?.decision !== 'approved'
                        ? 'The verification is not approved!'
                        : 'Your verification was successful!'
                    );
                    console.log(fetchData);
                  } catch (err) {
                    console.error(err);
                  }
                },
              }}
              refetchInterval={10000}
              session_id={(() => {
                const e = Constants['ONGOING_SESSION']?.verification?.id;
                console.log('ongoing session', e);
                return e;
              })()}
            >
              {({ loading, error, data, refetchCheckVeriffStatus }) => {
                const fetchData = data?.json;
                if (loading) {
                  return <View />;
                }

                if (error || data?.status < 200 || data?.status >= 300) {
                  return (
                    <>
                      {/* View 2 */}
                      <View
                        style={StyleSheet.applyWidth(
                          { flex: 1 },
                          dimensions.width
                        )}
                      >
                        {/* View 3 */}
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
                          <Text
                            accessible={true}
                            selectable={false}
                            {...GlobalStyles.TextStyles(theme)['Text'].props}
                            style={StyleSheet.applyWidth(
                              StyleSheet.compose(
                                GlobalStyles.TextStyles(theme)['Text'].style,
                                { fontSize: 18 }
                              ),
                              dimensions.width
                            )}
                          >
                            {'The session was not successful!'}
                          </Text>
                          {/* Restart */}
                          <Button
                            accessible={true}
                            iconPosition={'left'}
                            onPress={() => {
                              try {
                                /* hidden 'If/Else' action */
                                setGlobalVariableValue({
                                  key: 'ONGOING_SESSION',
                                  value: {},
                                });
                                navigation.goBack();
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
                        </View>
                      </View>
                    </>
                  );
                }

                return (
                  <>
                    {/* View 3 */}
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
                      <Text
                        accessible={true}
                        selectable={false}
                        {...GlobalStyles.TextStyles(theme)['Text'].props}
                        style={StyleSheet.applyWidth(
                          StyleSheet.compose(
                            GlobalStyles.TextStyles(theme)['Text'].style,
                            { fontSize: 18 }
                          ),
                          dimensions.width
                        )}
                      >
                        {resultMessage}
                      </Text>
                      {/* Go create profile */}
                      <>
                        {!(
                          fetchData?.decision === 'approved' &&
                          !fetchData?.user_id
                        ) ? null : (
                          <Button
                            accessible={true}
                            iconPosition={'left'}
                            onPress={() => {
                              try {
                                navigation.navigate(
                                  'CustomerOnboardingProfileScreen'
                                );
                              } catch (err) {
                                console.error(err);
                              }
                            }}
                            {...GlobalStyles.ButtonStyles(theme)['CTA'].props}
                            style={StyleSheet.applyWidth(
                              GlobalStyles.ButtonStyles(theme)['CTA'].style,
                              dimensions.width
                            )}
                            title={'Signup'}
                          />
                        )}
                      </>
                      {/* Login */}
                      <>
                        {!(
                          fetchData?.decision === 'approved' &&
                          fetchData?.user_id
                        ) ? null : (
                          <Button
                            accessible={true}
                            iconPosition={'left'}
                            onPress={() => {
                              try {
                                navigation.navigate('LoginScreen');
                              } catch (err) {
                                console.error(err);
                              }
                            }}
                            {...GlobalStyles.ButtonStyles(theme)['CTA'].props}
                            style={StyleSheet.applyWidth(
                              GlobalStyles.ButtonStyles(theme)['CTA'].style,
                              dimensions.width
                            )}
                            title={'Login'}
                          />
                        )}
                      </>
                      {/* Restart */}
                      <>
                        {!(fetchData?.decision !== 'approved') ? null : (
                          <Button
                            accessible={true}
                            iconPosition={'left'}
                            onPress={() => {
                              try {
                                /* hidden 'If/Else' action */
                                setGlobalVariableValue({
                                  key: 'ONGOING_SESSION',
                                  value: {},
                                });
                                navigation.goBack();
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
                  </>
                );
              }}
            </ERYDXanoApi.FetchCheckVeriffStatusGET>
          )}
        </>
        <>
          {Constants['ONGOING_SESSION']?.verification?.id ? null : (
            <View
              style={StyleSheet.applyWidth(
                { alignItems: 'center', flex: 1, justifyContent: 'center' },
                dimensions.width
              )}
            >
              <>
                {Constants['ONGOING_SESSION']?.verification?.id ? null : (
                  <Text
                    accessible={true}
                    selectable={false}
                    {...GlobalStyles.TextStyles(theme)['Text'].props}
                    style={StyleSheet.applyWidth(
                      StyleSheet.compose(
                        GlobalStyles.TextStyles(theme)['Text'].style,
                        { fontSize: 18 }
                      ),
                      dimensions.width
                    )}
                  >
                    {'No session id found!'}
                  </Text>
                )}
              </>
              {/* Restart */}
              <Button
                accessible={true}
                iconPosition={'left'}
                onPress={() => {
                  try {
                    /* hidden 'If/Else' action */
                    setGlobalVariableValue({
                      key: 'ONGOING_SESSION',
                      value: {},
                    });
                    navigation.goBack();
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
            </View>
          )}
        </>
      </View>
    </ScreenContainer>
  );
};

export default withTheme(CustomerOnboardingVeriffResultScreen);

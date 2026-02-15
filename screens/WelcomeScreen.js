import React from 'react';
import { Button, ScreenContainer, VideoPlayer, withTheme } from '@draftbit/ui';
import { useIsFocused } from '@react-navigation/native';
import { Modal, Platform, Text, View } from 'react-native';
import * as GlobalStyles from '../GlobalStyles.js';
import * as ERYDXanoApi from '../apis/ERYDXanoApi.js';
import LargeActivityModalBlock from '../components/LargeActivityModalBlock';
import LogoBlock from '../components/LogoBlock';
import * as GlobalVariables from '../config/GlobalVariableContext';
import * as CustomCode from '../custom-files/CustomCode';
import palettes from '../themes/palettes';
import Breakpoints from '../utils/Breakpoints';
import * as StyleSheet from '../utils/StyleSheet';
import getLocationUtil from '../utils/getLocation';
import imageSource from '../utils/imageSource';
import useWindowDimensions from '../utils/useWindowDimensions';
import waitUtil from '../utils/wait';

const WelcomeScreen = props => {
  const { theme, navigation } = props;
  const dimensions = useWindowDimensions();
  const Constants = GlobalVariables.useValues();
  const Variables = Constants;
  const setGlobalVariableValue = GlobalVariables.useSetValue();
  const [loadingLocation, setLoadingLocation] = React.useState(false);
  React.useEffect(() => {
    // console.log({ lng: Constants['USER_CURR_LONG'], tok: Constants['ZRYD_AUTH_TOKEN'] })
    if (Constants['USER_CURR_LONG']) {
      setLoadingLocation(false);
      if (Constants['ZRYD_AUTH_TOKEN']?.length)
        navigation.navigate('LoginScreen');
    }
  }, [Constants['USER_CURR_LONG'], Constants['ZRYD_AUTH_TOKEN']]);
  const isFocused = useIsFocused();
  React.useEffect(() => {
    const handler = async () => {
      try {
        if (!isFocused) {
          return;
        }
        if (!(Platform.OS === 'web')) {
          setLoadingLocation(true);
        }
        /* hidden 'Get Location' action */
        /* hidden 'Set Variable' action */
        /* hidden 'Set Variable' action */
        /* hidden 'Navigate' action */
        const appConfig = (await ERYDXanoApi.getAppConfigGET(Constants))?.json;
        setGlobalVariableValue({
          key: 'APP_CONFIG',
          value: appConfig,
        });
        setLoadingLocation(false);
      } catch (err) {
        console.error(err);
      }
    };
    handler();
  }, [isFocused]);

  return (
    <ScreenContainer hasSafeArea={false} scrollable={false}>
      <VideoPlayer
        posterResizeMode={'cover'}
        rate={1}
        resizeMode={'cover'}
        usePoster={false}
        volume={0.5}
        {...GlobalStyles.VideoPlayerStyles(theme)['Video'].props}
        isLooping={true}
        isMuted={true}
        shouldPlay={true}
        source={imageSource(
          'https://res.cloudinary.com/dk2ncz4xh/video/upload/f_mp4,vc_h264,q_auto/v1724154944/itmq5qpbhjzvkd1fwyrl'
        )}
        style={StyleSheet.applyWidth(
          StyleSheet.compose(
            GlobalStyles.VideoPlayerStyles(theme)['Video'].style,
            { height: '100%', width: '100%' }
          ),
          dimensions.width
        )}
        useNativeControls={false}
      />
      {/* Container */}
      <View
        style={StyleSheet.applyWidth(
          {
            backgroundColor: 'rgba(0, 0, 0, 0)',
            bottom: 0,
            flex: 1,
            height: '100%',
            justifyContent: 'space-between',
            left: 0,
            position: 'absolute',
            right: 0,
            top: 0,
            width: '100%',
            zIndex: 12,
          },
          dimensions.width
        )}
      >
        {/* Top View */}
        <View
          style={StyleSheet.applyWidth(
            { alignItems: 'center', height: 180, paddingTop: 50 },
            dimensions.width
          )}
        >
          {/* Welcome To */}
          <Text
            accessible={true}
            selectable={false}
            {...GlobalStyles.TextStyles(theme)['Onboarding_Screen_Headers']
              .props}
            style={StyleSheet.applyWidth(
              StyleSheet.compose(
                GlobalStyles.TextStyles(theme)['Onboarding_Screen_Headers']
                  .style,
                {
                  color: Constants['COLOR_LABELS'],
                  fontFamily: 'System',
                  fontSize: 35,
                  fontWeight: '700',
                }
              ),
              dimensions.width
            )}
          >
            {'Welcome To'}
          </Text>
          <LogoBlock />
        </View>
        {/* CTAs */}
        <View
          style={StyleSheet.applyWidth({ paddingBottom: 70 }, dimensions.width)}
        >
          {/* Login */}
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
            activeOpacity={0.3}
            style={StyleSheet.applyWidth(
              StyleSheet.compose(
                GlobalStyles.ButtonStyles(theme)['CTA'].style,
                { color: Constants['COLOR_CTA'] }
              ),
              dimensions.width
            )}
            title={'LOG IN'}
          />
          {/* Sign up */}
          <Button
            accessible={true}
            iconPosition={'left'}
            onPress={() => {
              try {
                navigation.navigate('CustomerOnboardingVeriffScreen');
              } catch (err) {
                console.error(err);
              }
            }}
            {...GlobalStyles.ButtonStyles(theme)['CTA'].props}
            activeOpacity={0.3}
            style={StyleSheet.applyWidth(
              StyleSheet.compose(
                GlobalStyles.ButtonStyles(theme)['CTA'].style,
                { color: Constants['COLOR_CTA'], marginTop: 20 }
              ),
              dimensions.width
            )}
            title={'SIGN UP'}
          />
        </View>
      </View>
      <>{!loadingLocation ? null : <LargeActivityModalBlock />}</>
    </ScreenContainer>
  );
};

export default withTheme(WelcomeScreen);

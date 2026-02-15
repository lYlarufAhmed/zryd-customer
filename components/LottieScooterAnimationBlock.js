import React from 'react';
import { Surface, withTheme } from '@draftbit/ui';
import { ActivityIndicator, Platform, Text, View } from 'react-native';
import * as GlobalStyles from '../GlobalStyles.js';
import * as GlobalVariables from '../config/GlobalVariableContext';
import * as CustomCode from '../custom-files/CustomCode';
import * as LottieAnimationNoCondition from '../custom-files/LottieAnimationNoCondition';
import palettes from '../themes/palettes';
import * as Utils from '../utils';
import Breakpoints from '../utils/Breakpoints';
import * as StyleSheet from '../utils/StyleSheet';
import useWindowDimensions from '../utils/useWindowDimensions';

const LottieScooterAnimationBlock = props => {
  const { theme } = props;
  const dimensions = useWindowDimensions();
  const Constants = GlobalVariables.useValues();
  const Variables = Constants;
  const WaitAndNav = approvedStatus => {
    setTimeout(() => {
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

  return (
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
            <>
              {!(Platform.OS === 'web') ? null : (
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
              )}
            </>
            <>
              {Platform.OS === 'web' ? null : (
                <Utils.CustomCodeErrorBoundary>
                  <LottieAnimationNoCondition.Scooter
                    width="100%"
                    height="100%"
                  />
                </Utils.CustomCodeErrorBoundary>
              )}
            </>
          </View>
        </View>
        {/* Header */}
        <View
          style={StyleSheet.applyWidth(
            { alignItems: 'center', justifyContent: 'center', paddingTop: 12 },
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
  );
};

export default withTheme(LottieScooterAnimationBlock);

import React from 'react';
import { Button, Surface, withTheme } from '@draftbit/ui';
import { ActivityIndicator, Text, View } from 'react-native';
import * as GlobalStyles from '../GlobalStyles.js';
import palettes from '../themes/palettes';
import Breakpoints from '../utils/Breakpoints';
import * as StyleSheet from '../utils/StyleSheet';
import useWindowDimensions from '../utils/useWindowDimensions';

const LargeActivityModalBlock = props => {
  const { theme } = props;
  const dimensions = useWindowDimensions();

  return (
    <View
      style={StyleSheet.applyWidth(
        {
          alignItems: 'center',
          bottom: 0,
          height: '100%',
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
            borderRadius: 12,
            bottom: '25%',
            left: '10%',
            opacity: 0.68,
            position: 'absolute',
            right: '10%',
            top: '25%',
          },
          dimensions.width
        )}
      >
        <Button
          accessible={true}
          iconPosition={'left'}
          title={'Get Started'}
          {...GlobalStyles.ButtonStyles(theme)['Button'].props}
          disabled={true}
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
      </Surface>
    </View>
  );
};

export default withTheme(LargeActivityModalBlock);

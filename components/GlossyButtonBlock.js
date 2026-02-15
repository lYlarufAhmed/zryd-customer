import React from 'react';
import { LinearGradient, Touchable, withTheme } from '@draftbit/ui';
import { Text, View } from 'react-native';
import * as GlobalStyles from '../GlobalStyles.js';
import palettes from '../themes/palettes';
import Breakpoints from '../utils/Breakpoints';
import * as StyleSheet from '../utils/StyleSheet';
import useWindowDimensions from '../utils/useWindowDimensions';

const defaultProps = { Height: 38, Title: 'Button Name', textSize: 14 };

const GlossyButtonBlock = props => {
  const { theme } = props;
  const dimensions = useWindowDimensions();

  return (
    <View
      style={StyleSheet.applyWidth(
        { borderRadius: 50, width: '100%' },
        dimensions.width
      )}
    >
      {/* Button Container */}
      <View
        style={StyleSheet.applyWidth(
          {
            alignItems: 'center',
            backgroundColor: '#000000',
            borderRadius: 50,
            height: props.Height ?? defaultProps.Height,
            justifyContent: 'center',
            width: '100%',
          },
          dimensions.width
        )}
      >
        <View
          style={StyleSheet.applyWidth(
            {
              backgroundColor: 'rgba(255, 255, 255, 0.1)',
              borderRadius: 50,
              flex: 1,
              height: 15,
              left: '5%',
              opacity: 0.9,
              position: 'absolute',
              right: '5%',
              top: '13%',
              zIndex: 2,
            },
            dimensions.width
          )}
        />
        <Touchable
          style={StyleSheet.applyWidth(
            { height: '100%', width: '100%' },
            dimensions.width
          )}
        >
          <View
            style={StyleSheet.applyWidth(
              {
                backgroundColor: 'rgba(0, 0, 0, 0)',
                borderRadius: 50,
                height: '100%',
                width: '100%',
              },
              dimensions.width
            )}
          >
            <LinearGradient
              endY={100}
              startX={0}
              startY={0}
              {...GlobalStyles.LinearGradientStyles(theme)['Linear Gradient']
                .props}
              color1={'rgba(255, 255, 255, 0.6)'}
              color2={'rgba(0, 0, 0, 0.3)'}
              color3={'rgba(255, 255, 255, 0.2)'}
              endX={0}
              style={StyleSheet.applyWidth(
                StyleSheet.compose(
                  GlobalStyles.LinearGradientStyles(theme)['Linear Gradient']
                    .style,
                  {
                    alignItems: 'center',
                    borderRadius: 50,
                    height: '100%',
                    justifyContent: 'center',
                    width: '100%',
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
                    {
                      color: theme.colors.background.brand,
                      fontFamily: 'Poppins_600SemiBold',
                      textAlign: 'center',
                    }
                  ),
                  dimensions.width
                )}
              >
                {'Button Name'}
              </Text>
            </LinearGradient>
          </View>
        </Touchable>
      </View>
    </View>
  );
};

export default withTheme(GlossyButtonBlock);

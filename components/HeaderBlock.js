import React from 'react';
import { Icon, Pressable, withTheme } from '@draftbit/ui';
import { Text, View } from 'react-native';
import * as GlobalStyles from '../GlobalStyles.js';
import * as GlobalVariables from '../config/GlobalVariableContext';
import palettes from '../themes/palettes';
import Breakpoints from '../utils/Breakpoints';
import * as StyleSheet from '../utils/StyleSheet';
import useWindowDimensions from '../utils/useWindowDimensions';

const HeaderBlock = props => {
  const { theme } = props;
  const dimensions = useWindowDimensions();
  const Constants = GlobalVariables.useValues();
  const Variables = Constants;

  return (
    <View
      style={StyleSheet.applyWidth(
        {
          alignItems: 'center',
          backgroundColor: Constants['APP_THEME'],
          flexDirection: 'row',
          height: 65,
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
            name={'MaterialIcons/notifications-active'}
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
        {'Home'}
      </Text>
      {/* Menu */}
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
            name={'MaterialIcons/menu'}
          />
        </View>
      </Pressable>
    </View>
  );
};

export default withTheme(HeaderBlock);

import React from 'react';
import { Icon, Pressable, withTheme } from '@draftbit/ui';
import { useNavigation } from '@react-navigation/native';
import { Text, View } from 'react-native';
import * as GlobalStyles from '../GlobalStyles.js';
import palettes from '../themes/palettes';
import Breakpoints from '../utils/Breakpoints';
import * as StyleSheet from '../utils/StyleSheet';
import useWindowDimensions from '../utils/useWindowDimensions';

const CustomTabBarBlock = props => {
  const { theme } = props;
  const dimensions = useWindowDimensions();
  const navigation = useNavigation();

  return (
    <View
      style={StyleSheet.applyWidth(
        {
          alignItems: 'center',
          flexDirection: 'row',
          height: 60,
          justifyContent: 'space-between',
        },
        dimensions.width
      )}
    >
      {/* Home */}
      <Pressable
        activeOpacity={0.3}
        style={StyleSheet.applyWidth({ width: '25%' }, dimensions.width)}
      >
        <View
          style={StyleSheet.applyWidth(
            { alignItems: 'center', width: '100%' },
            dimensions.width
          )}
        >
          <Icon size={24} name={'MaterialCommunityIcons/home'} />
          <Text
            accessible={true}
            selectable={false}
            {...GlobalStyles.TextStyles(theme)['Tab_Menu'].props}
            style={StyleSheet.applyWidth(
              StyleSheet.compose(
                GlobalStyles.TextStyles(theme)['Tab_Menu'].style,
                { color: theme.colors.text.strong }
              ),
              dimensions.width
            )}
          >
            {'Home'}
          </Text>
        </View>
      </Pressable>
      {/* RYD */}
      <Pressable
        onPress={() => {
          try {
            navigation.navigate('BottomTabNavigator');
          } catch (err) {
            console.error(err);
          }
        }}
        activeOpacity={0.3}
        style={StyleSheet.applyWidth({ width: '25%' }, dimensions.width)}
      >
        <View
          style={StyleSheet.applyWidth(
            { alignItems: 'center', width: '100%' },
            dimensions.width
          )}
        >
          <Icon
            size={24}
            color={theme.colors.text.light}
            name={'MaterialCommunityIcons/flash'}
          />
          <Text
            accessible={true}
            selectable={false}
            {...GlobalStyles.TextStyles(theme)['Tab_Menu'].props}
            style={StyleSheet.applyWidth(
              GlobalStyles.TextStyles(theme)['Tab_Menu'].style,
              dimensions.width
            )}
          >
            {'RYD'}
          </Text>
        </View>
      </Pressable>
      {/* Add RYDer */}
      <Pressable
        activeOpacity={0.3}
        style={StyleSheet.applyWidth({ width: '25%' }, dimensions.width)}
      >
        <View
          style={StyleSheet.applyWidth(
            { alignItems: 'center', width: '100%' },
            dimensions.width
          )}
        >
          <Icon
            color={theme.colors.text.light}
            name={'FontAwesome/group'}
            size={20}
            style={StyleSheet.applyWidth({ marginBottom: 4 }, dimensions.width)}
          />
          <Text
            accessible={true}
            selectable={false}
            {...GlobalStyles.TextStyles(theme)['Tab_Menu'].props}
            style={StyleSheet.applyWidth(
              GlobalStyles.TextStyles(theme)['Tab_Menu'].style,
              dimensions.width
            )}
          >
            {'Add RYDer'}
          </Text>
        </View>
      </Pressable>
      {/* Profile */}
      <Pressable
        activeOpacity={0.3}
        style={StyleSheet.applyWidth({ width: '25%' }, dimensions.width)}
      >
        <View
          style={StyleSheet.applyWidth(
            { alignItems: 'center', width: '100%' },
            dimensions.width
          )}
        >
          <Icon
            color={theme.colors.text.light}
            name={'FontAwesome/user-circle-o'}
            size={20}
            style={StyleSheet.applyWidth({ marginBottom: 4 }, dimensions.width)}
          />
          <Text
            accessible={true}
            selectable={false}
            {...GlobalStyles.TextStyles(theme)['Tab_Menu'].props}
            style={StyleSheet.applyWidth(
              GlobalStyles.TextStyles(theme)['Tab_Menu'].style,
              dimensions.width
            )}
          >
            {'Profile'}
          </Text>
        </View>
      </Pressable>
    </View>
  );
};

export default withTheme(CustomTabBarBlock);

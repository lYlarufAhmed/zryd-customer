import React from 'react';
import { Icon, IconButton, Pressable, withTheme } from '@draftbit/ui';
import { useNavigation } from '@react-navigation/native';
import { Text, View } from 'react-native';
import { Fetch } from 'react-request';
import * as GlobalStyles from '../GlobalStyles.js';
import * as GlobalVariables from '../config/GlobalVariableContext';
import palettes from '../themes/palettes';
import Breakpoints from '../utils/Breakpoints';
import * as StyleSheet from '../utils/StyleSheet';
import useWindowDimensions from '../utils/useWindowDimensions';

const defaultProps = {
  isBackIconVisible: true,
  isFromInventory: false,
  isFromReturn: false,
  screenName: 'Screen Name',
};

const TopNavigationBlock = props => {
  const { theme } = props;
  const dimensions = useWindowDimensions();
  const navigation = useNavigation();
  const Constants = GlobalVariables.useValues();
  const Variables = Constants;
  const setGlobalVariableValue = GlobalVariables.useSetValue();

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
      <>
        {props.isBackIconVisible ?? defaultProps.isBackIconVisible ? null : (
          <View
            style={StyleSheet.applyWidth(
              { marginLeft: 12, width: 32 },
              dimensions.width
            )}
          />
        )}
      </>
      <>
        {!(props.isBackIconVisible ?? defaultProps.isBackIconVisible) ? null : (
          <IconButton
            onPress={() => {
              console.log('Icon Button ON_PRESS Start');
              let error = null;
              try {
                console.log('Start ON_PRESS:0 IF');
                if (props.isFromInventory ?? defaultProps.isFromInventory) {
                  navigation.navigate('EmployeeLocations');
                } else {
                  if (props.isFromReturn ?? defaultProps.isFromReturn) {
                    navigation.navigate('BottomTabNavigator', {
                      screen: 'EmployeeOrders',
                      params: { screen: 'EmployeeOrdersScreen' },
                    });
                  } else {
                    navigation.goBack();
                  }
                }
                console.log('Complete ON_PRESS:0 IF');
              } catch (err) {
                console.error(err);
                error = err.message ?? err;
              }
              console.log(
                'Icon Button ON_PRESS Complete',
                error ? { error } : 'no error'
              );
            }}
            size={32}
            color={theme.colors.background.brand}
            icon={'AntDesign/arrowleft'}
            style={StyleSheet.applyWidth({ marginLeft: 12 }, dimensions.width)}
          />
        )}
      </>
      <>
        {(props.screenName ?? defaultProps.screenName)
          ?.toLowerCase()
          .includes(' ryd') ? null : (
          <Text
            accessible={true}
            selectable={false}
            {...GlobalStyles.TextStyles(theme)['Internal_Screen_Headings']
              .props}
            style={StyleSheet.applyWidth(
              StyleSheet.compose(
                GlobalStyles.TextStyles(theme)['Internal_Screen_Headings']
                  .style,
                {
                  fontFamily: 'Poppins_400Regular',
                  textTransform: 'capitalize',
                }
              ),
              dimensions.width
            )}
          >
            {props.screenName ?? defaultProps.screenName}
          </Text>
        )}
      </>
      {/* Text 2 */}
      <>
        {!(props.screenName ?? defaultProps.screenName)
          ?.toLowerCase()
          .includes(' ryd') ? null : (
          <Text
            accessible={true}
            selectable={false}
            {...GlobalStyles.TextStyles(theme)['Internal_Screen_Headings']
              .props}
            style={StyleSheet.applyWidth(
              StyleSheet.compose(
                GlobalStyles.TextStyles(theme)['Internal_Screen_Headings']
                  .style,
                { fontFamily: 'Poppins_400Regular' }
              ),
              dimensions.width
            )}
          >
            {props.screenName ?? defaultProps.screenName}
          </Text>
        )}
      </>
      {/* Menu */}
      <Pressable
        onPress={() => {
          try {
            setGlobalVariableValue({
              key: 'SHOW_SIDE_MENU',
              value: true,
            });
          } catch (err) {
            console.error(err);
          }
        }}
      >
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

export default withTheme(TopNavigationBlock);

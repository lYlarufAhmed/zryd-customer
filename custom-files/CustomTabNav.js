import { View, Text, TouchableOpacity } from 'react-native';
import { Icon, ScreenContainer, withTheme } from '@draftbit/ui';
import * as GlobalVariables from '../config/GlobalVariableContext';

export function MyTabBar({ state, descriptors, navigation }) {
  // <Icon size={24} name={'FontAwesome/home'} />
  // {/* Icon 2 */ }
  // <Icon size={24} name={'MaterialCommunityIcons/flash'} />
  // {/* Icon 3 */ }
  // <Icon size={24} name={'Ionicons/people-sharp'} />
  // {/* Icon 4 */ }
  // <Icon size={24} name={'Ionicons/md-person-circle-outline'} />
  const routeIcons = {
    Home: 'FontAwesome/home',
    RYD: 'MaterialCommunityIcons/flash',
    RYDers: 'FontAwesome/group',
    Profile: 'Ionicons/person-circle',
    Customers: 'FontAwesome/group',
    Locations: 'MaterialIcons/inventory',
    Dashboard: 'MaterialCommunityIcons/view-dashboard',
    Orders: 'MaterialCommunityIcons/scooter',
  };

  const variables = GlobalVariables.useValues();
  const setGlobalVariableValue = GlobalVariables.useSetValue();
  const currentRole = variables.ERYD_AUTH_ROLE;
  console.log(currentRole);
  return (
    <View style={{ flexDirection: 'row' }}>
      {state.routes.map((route, index) => {
        if (
          !route.name.includes(
            currentRole == 'customer' ? 'Customer' : 'Employee'
          )
        )
          return;
        const { options } = descriptors[route.key];
        // console.log('Here is the options from custom tab: ', descriptors)
        const label =
          options.tabBarLabel !== undefined
            ? options.tabBarLabel
            : options.title !== undefined
            ? options.title
            : route.name;

        const isFocused = state.index === index;

        const onPress = () => {
          setGlobalVariableValue({ key: 'SHOW_SIDE_MENU', value: false });
          const event = navigation.emit({
            type: 'tabPress',
            target: route.key,
            canPreventDefault: true,
          });

          if (!isFocused && !event.defaultPrevented) {
            navigation.navigate(route.name, route.params);
          }
        };

        const onLongPress = () => {
          setGlobalVariableValue({ key: 'SHOW_SIDE_MENU', value: false });
          navigation.emit({
            type: 'tabLongPress',
            target: route.key,
          });
        };

        return (
          <TouchableOpacity
            accessibilityRole="button"
            accessibilityState={isFocused ? { selected: true } : {}}
            accessibilityLabel={options.tabBarAccessibilityLabel}
            testID={options.tabBarTestID}
            onPress={onPress}
            onLongPress={onLongPress}
            style={{
              flex: 1,
              alignItems: 'center',
              justifyContent: 'center',
              paddingVertical: 10,
            }}
          >
            <Icon
              size={24}
              color={isFocused ? 'black' : 'gray'}
              name={
                label === 'Dashboard' ? routeIcons['Home'] : routeIcons[label]
              }
            />
            <Text style={{ color: isFocused ? 'black' : 'gray' }}>
              {label === 'Dashboard' ? 'Home' : label}
            </Text>
          </TouchableOpacity>
        );
      })}
    </View>
  );
}

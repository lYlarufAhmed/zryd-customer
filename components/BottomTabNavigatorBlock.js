import React from 'react';
import { Icon, SimpleStyleFlatList, withTheme } from '@draftbit/ui';
import { Text, View } from 'react-native';
import * as GlobalStyles from '../GlobalStyles.js';
import * as GlobalVariables from '../config/GlobalVariableContext';
import palettes from '../themes/palettes';
import Breakpoints from '../utils/Breakpoints';
import * as StyleSheet from '../utils/StyleSheet';
import useWindowDimensions from '../utils/useWindowDimensions';

const defaultProps = {
  currentRoute: { icon: 'Entypo/home', name: 'RouteOne', label: 'Route 1' },
  icon: null,
  lebel: null,
  routes: [
    { icon: 'Entypo/home', name: 'RouteOne', label: 'Route 1' },
    { icon: 'Entypo/home', name: 'RouteTwo', label: 'Route 2' },
    { icon: 'Entypo/home', name: 'RouteThree', label: 'Route 3' },
  ],
};

const BottomTabNavigatorBlock = props => {
  const { theme } = props;
  const dimensions = useWindowDimensions();
  const Constants = GlobalVariables.useValues();
  const Variables = Constants;
  const [forCustomer, setForCustomer] = React.useState(
    Constants['ERYD_AUTH_ROLE'] === 'customer'
  );

  return (
    <View
      style={StyleSheet.applyWidth(
        { justifyContent: 'space-around' },
        dimensions.width
      )}
    >
      <SimpleStyleFlatList
        data={(() => {
          const e = props.routes ?? defaultProps.routes;
          console.log(e);
          return e;
        })()}
        horizontal={false}
        inverted={false}
        keyExtractor={(listData, index) =>
          listData?.id ??
          listData?.uuid ??
          index?.toString() ??
          JSON.stringify(listData)
        }
        keyboardShouldPersistTaps={'never'}
        listKey={'G0NmYhq0'}
        nestedScrollEnabled={false}
        numColumns={1}
        onEndReachedThreshold={0.5}
        renderItem={({ item, index }) => {
          const listData = item;
          return (
            <>
              {!(listData?.name).includes('Customer') ? null : (
                <View
                  onLayout={event => {
                    try {
                      /* hidden 'Log to Console' action */
                    } catch (err) {
                      console.error(err);
                    }
                  }}
                  style={StyleSheet.applyWidth(
                    { alignItems: 'center' },
                    dimensions.width
                  )}
                >
                  <Icon size={24} name={listData?.icon} />
                  <Text
                    accessible={true}
                    selectable={false}
                    {...GlobalStyles.TextStyles(theme)['Text'].props}
                    style={StyleSheet.applyWidth(
                      GlobalStyles.TextStyles(theme)['Text'].style,
                      dimensions.width
                    )}
                  >
                    {listData?.label}
                  </Text>
                </View>
              )}
            </>
          );
        }}
        showsHorizontalScrollIndicator={true}
        showsVerticalScrollIndicator={true}
        style={StyleSheet.applyWidth(
          {
            alignItems: 'center',
            flexDirection: 'row',
            justifyContent: 'space-around',
          },
          dimensions.width
        )}
      />
    </View>
  );
};

export default withTheme(BottomTabNavigatorBlock);

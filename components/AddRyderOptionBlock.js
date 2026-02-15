import React from 'react';
import { Icon, withTheme } from '@draftbit/ui';
import { Text, View } from 'react-native';
import * as GlobalStyles from '../GlobalStyles.js';
import palettes from '../themes/palettes';
import Breakpoints from '../utils/Breakpoints';
import * as StyleSheet from '../utils/StyleSheet';
import useWindowDimensions from '../utils/useWindowDimensions';

const defaultProps = {
  adding_type_name: 'type name',
  icon: 'FontAwesome/child',
};

const AddRyderOptionBlock = props => {
  const { theme } = props;
  const dimensions = useWindowDimensions();

  return (
    <View
      style={StyleSheet.applyWidth(
        {
          alignItems: 'center',
          borderWidth: 1,
          flexDirection: 'row',
          gap: 8,
          justifyContent: 'center',
          paddingBottom: 6,
          paddingTop: 6,
        },
        dimensions.width
      )}
    >
      <View style={StyleSheet.applyWidth({ marginTop: 4 }, dimensions.width)}>
        <Text
          accessible={true}
          selectable={false}
          {...GlobalStyles.TextStyles(theme)['Text'].props}
          style={StyleSheet.applyWidth(
            StyleSheet.compose(GlobalStyles.TextStyles(theme)['Text'].style, {
              fontFamily: 'Poppins_500Medium',
              fontSize: 18,
              textTransform: 'capitalize',
            }),
            dimensions.width
          )}
        >
          {props.adding_type_name ?? defaultProps.adding_type_name}
        </Text>
      </View>
      <Icon size={24} name={props.icon ?? defaultProps.icon} />
    </View>
  );
};

export default withTheme(AddRyderOptionBlock);

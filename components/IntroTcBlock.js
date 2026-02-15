import React from 'react';
import { withTheme } from '@draftbit/ui';
import { Text } from 'react-native';
import * as GlobalStyles from '../GlobalStyles.js';
import palettes from '../themes/palettes';
import Breakpoints from '../utils/Breakpoints';
import * as StyleSheet from '../utils/StyleSheet';
import useWindowDimensions from '../utils/useWindowDimensions';

const IntroTcBlock = props => {
  const { theme } = props;
  const dimensions = useWindowDimensions();

  return (
    <Text
      accessible={true}
      selectable={false}
      {...GlobalStyles.TextStyles(theme)['Text'].props}
      style={StyleSheet.applyWidth(
        GlobalStyles.TextStyles(theme)['Text'].style,
        dimensions.width
      )}
    >
      {'In consideration of the services '}
      <Text
        accessible={true}
        selectable={false}
        {...GlobalStyles.TextStyles(theme)['Text'].props}
        style={StyleSheet.applyWidth(
          StyleSheet.compose(GlobalStyles.TextStyles(theme)['Text'].style, {
            fontFamily: 'Poppins_700Bold',
          }),
          dimensions.width
        )}
      >
        {'RD&M Hospitality Group LLC, Escut Group, LLC, and Electric RYD, LLC'}
      </Text>
      {/* Text 2 */}
      <Text
        accessible={true}
        selectable={false}
        {...GlobalStyles.TextStyles(theme)['Text'].props}
        style={StyleSheet.applyWidth(
          GlobalStyles.TextStyles(theme)['Text'].style,
          dimensions.width
        )}
      >
        {
          ' of  their agents, owners, officers, volunteers, employees, and all other persons or entities acting in any capacity on their behalf (hereinafter collectively referred to   as '
        }
      </Text>
      {/* Text 3 */}
      <Text
        accessible={true}
        selectable={false}
        {...GlobalStyles.TextStyles(theme)['Text'].props}
        style={StyleSheet.applyWidth(
          StyleSheet.compose(GlobalStyles.TextStyles(theme)['Text'].style, {
            fontFamily: 'Poppins_700Bold',
          }),
          dimensions.width
        )}
      >
        {'"ERYD"'}
      </Text>
      {/* Text 4 */}
      <Text
        accessible={true}
        selectable={false}
        {...GlobalStyles.TextStyles(theme)['Text'].props}
        style={StyleSheet.applyWidth(
          GlobalStyles.TextStyles(theme)['Text'].style,
          dimensions.width
        )}
      >
        {')...'}
      </Text>
    </Text>
  );
};

export default withTheme(IntroTcBlock);

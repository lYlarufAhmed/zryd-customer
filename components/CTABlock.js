import React from 'react';
import { Button, withTheme } from '@draftbit/ui';
import * as GlobalStyles from '../GlobalStyles.js';
import * as GlobalVariables from '../config/GlobalVariableContext';
import palettes from '../themes/palettes';
import Breakpoints from '../utils/Breakpoints';
import * as StyleSheet from '../utils/StyleSheet';
import useWindowDimensions from '../utils/useWindowDimensions';

const CTABlock = props => {
  const { theme } = props;
  const dimensions = useWindowDimensions();
  const Constants = GlobalVariables.useValues();
  const Variables = Constants;

  return (
    <Button
      accessible={true}
      iconPosition={'left'}
      {...GlobalStyles.ButtonStyles(theme)['CTA'].props}
      style={StyleSheet.applyWidth(
        StyleSheet.compose(GlobalStyles.ButtonStyles(theme)['CTA'].style, {
          color: Constants['COLOR_CTA'],
          marginTop: 0,
        }),
        dimensions.width
      )}
      title={'SIGN UP'}
    />
  );
};

export default withTheme(CTABlock);

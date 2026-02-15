import React from 'react';
import { Picker, withTheme } from '@draftbit/ui';
import { Text, View } from 'react-native';
import * as GlobalStyles from '../GlobalStyles.js';
import palettes from '../themes/palettes';
import Breakpoints from '../utils/Breakpoints';
import * as StyleSheet from '../utils/StyleSheet';
import useWindowDimensions from '../utils/useWindowDimensions';

const CountryPickerBlock = props => {
  const { theme } = props;
  const dimensions = useWindowDimensions();
  const [country, setCountry] = React.useState('');
  const [countryOptions, setCountryOptions] = React.useState([]);

  return (
    <View style={StyleSheet.applyWidth({ marginTop: '5%' }, dimensions.width)}>
      <Text
        accessible={true}
        selectable={false}
        {...GlobalStyles.TextStyles(theme)['form_Labels'].props}
        style={StyleSheet.applyWidth(
          GlobalStyles.TextStyles(theme)['form_Labels'].style,
          dimensions.width
        )}
      >
        {'Country:'}
      </Text>
      <Picker
        autoDismissKeyboard={true}
        dropDownBackgroundColor={theme.colors.background.brand}
        dropDownBorderColor={theme.colors.border.brand}
        dropDownBorderRadius={8}
        dropDownBorderWidth={1}
        dropDownTextColor={theme.colors.text.strong}
        iconSize={24}
        leftIconMode={'inset'}
        mode={'native'}
        onValueChange={newPickerValue => {
          try {
            setCountry(newPickerValue);
          } catch (err) {
            console.error(err);
          }
        }}
        placeholder={'Select an option'}
        selectedIconColor={theme.colors.text.strong}
        selectedIconName={'Feather/check'}
        selectedIconSize={20}
        type={'solid'}
        options={countryOptions}
        style={StyleSheet.applyWidth(
          { paddingBottom: 6, paddingTop: 6 },
          dimensions.width
        )}
        value={country}
      />
    </View>
  );
};

export default withTheme(CountryPickerBlock);

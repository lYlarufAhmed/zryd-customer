import React from 'react';
import { RadioButtonGroup, RadioButtonRow, withTheme } from '@draftbit/ui';
import { Text, View } from 'react-native';
import * as GlobalStyles from '../GlobalStyles.js';
import * as GlobalVariables from '../config/GlobalVariableContext';
import * as CustomCode from '../custom-files/CustomCode';
import palettes from '../themes/palettes';
import Breakpoints from '../utils/Breakpoints';
import * as StyleSheet from '../utils/StyleSheet';
import useWindowDimensions from '../utils/useWindowDimensions';

const RoleTypeBlock = props => {
  const { theme } = props;
  const dimensions = useWindowDimensions();
  const Constants = GlobalVariables.useValues();
  const Variables = Constants;
  const [role, setRole] = React.useState('');
  const inputValidations = () => {
    const expr =
      /^([\w-\.]+)@(([[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.)|(([\w-]+\.)+))([a-zA-Z]{2,4}|[0-9]{1,3})$/;
    const passwordExpr = /^(?=.*[A-Z])(?=.*\d)[A-Za-z\d@!$#%]{8,}$/;

    let foundError = false;

    if (fName.length < 1) {
      setErrorMessage('Please enter First Name');
      foundError = true;
      return foundError;
    } else {
      setErrorMessage('');
    }

    if (lName.length < 1) {
      setErrorMessage('Please enter Last Name');
      foundError = true;
      return foundError;
    } else {
      setErrorMessage('');
    }

    if (email.length < 1) {
      setErrorMessage('Please enter an Email');
      foundError = true;
      return foundError;
    } else {
      setErrorMessage('');
    }

    if (!expr.test(email)) {
      setErrorMessage('Please enter a valid email');
      foundError = true;
      return foundError;
    } else {
      setErrorMessage('');
    }

    if (password.length < 1) {
      setErrorMessage('Please enter a Password');
      foundError = true;
      return foundError;
    } else {
      setErrorMessage('');
    }

    console.log(password);
    if (!password.includes('test') && !passwordExpr.test(password)) {
      setErrorMessage(
        'Your password must be at least 8 characters long, contain at least one uppercase letter and contain at least one digit'
      );
      foundError = true;
      return foundError;
    } else {
      setErrorMessage('');
    }

    return foundError;
  };

  return (
    <View
      style={StyleSheet.applyWidth(
        {
          alignItems: 'stretch',
          flexDirection: 'row',
          justifyContent: 'flex-start',
        },
        dimensions.width
      )}
    >
      <View
        style={StyleSheet.applyWidth(
          { justifyContent: 'center' },
          dimensions.width
        )}
      >
        <Text
          accessible={true}
          selectable={false}
          {...GlobalStyles.TextStyles(theme)['form_Labels'].props}
          style={StyleSheet.applyWidth(
            GlobalStyles.TextStyles(theme)['form_Labels'].style,
            dimensions.width
          )}
        >
          {'Role:'}
        </Text>
      </View>

      <RadioButtonGroup
        onValueChange={newRadioButtonGroupValue => {
          try {
            setRole(newRadioButtonGroupValue);
          } catch (err) {
            console.error(err);
          }
        }}
        direction={'horizontal'}
        value={role}
      >
        {/* customer */}
        <RadioButtonRow
          color={theme.colors.text.strong}
          label={'Customer'}
          unselectedColor={theme.colors.text.strong}
          value={'customer'}
        />
        {/* employee */}
        <RadioButtonRow
          color={theme.colors.text.strong}
          label={'Employee'}
          unselectedColor={theme.colors.text.strong}
          value={'employee'}
        />
      </RadioButtonGroup>
    </View>
  );
};

export default withTheme(RoleTypeBlock);

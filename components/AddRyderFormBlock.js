import React from 'react';
import {
  Button,
  SimpleStyleKeyboardAwareScrollView,
  TextInput,
  withTheme,
} from '@draftbit/ui';
import { useNavigation } from '@react-navigation/native';
import { Text, View } from 'react-native';
import * as GlobalStyles from '../GlobalStyles.js';
import * as GlobalVariables from '../config/GlobalVariableContext';
import palettes from '../themes/palettes';
import Breakpoints from '../utils/Breakpoints';
import * as StyleSheet from '../utils/StyleSheet';
import useWindowDimensions from '../utils/useWindowDimensions';

const AddRyderFormBlock = props => {
  const { theme } = props;
  const dimensions = useWindowDimensions();
  const navigation = useNavigation();
  const Constants = GlobalVariables.useValues();
  const Variables = Constants;
  const [name, setName] = React.useState('');
  const [textInputValue, setTextInputValue] = React.useState('');

  return (
    <View style={StyleSheet.applyWidth({ flex: 1 }, dimensions.width)}>
      {/* Keyboard Aware Scroll View 2 */}
      <SimpleStyleKeyboardAwareScrollView
        enableAutomaticScroll={false}
        enableOnAndroid={false}
        enableResetScrollToCoords={false}
        keyboardShouldPersistTaps={'never'}
        showsVerticalScrollIndicator={true}
        viewIsInsideTabBar={false}
      >
        {/* Top View */}
        <View
          style={StyleSheet.applyWidth(
            { alignItems: 'stretch', flex: 1, margin: 20, paddingTop: 50 },
            dimensions.width
          )}
        >
          {/* Heading */}
          <Text
            accessible={true}
            selectable={false}
            {...GlobalStyles.TextStyles(theme)['Onboarding_Screen_Headers']
              .props}
            style={StyleSheet.applyWidth(
              StyleSheet.compose(
                GlobalStyles.TextStyles(theme)['Onboarding_Screen_Headers']
                  .style,
                { color: Constants['COLOR_LABELS'], marginBottom: 10 }
              ),
              dimensions.width
            )}
          >
            {'Add RYDer'}
          </Text>
          {/* Full Name */}
          <View
            {...GlobalStyles.ViewStyles(theme)['Form_Field_View'].props}
            style={StyleSheet.applyWidth(
              GlobalStyles.ViewStyles(theme)['Form_Field_View'].style,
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
              {'Full Name'}
            </Text>
            <TextInput
              autoCapitalize={'none'}
              autoCorrect={true}
              changeTextDelay={500}
              onChangeText={newTextInputValue => {
                const textInputValue = newTextInputValue;
                try {
                  undefined;
                } catch (err) {
                  console.error(err);
                }
              }}
              webShowOutline={true}
              {...GlobalStyles.TextInputStyles(theme)['form_Inputs'].props}
              autoComplete={'name'}
              placeholder={'Enter full name...'}
              placeholderTextColor={theme.colors.text.light}
              style={StyleSheet.applyWidth(
                GlobalStyles.TextInputStyles(theme)['form_Inputs'].style,
                dimensions.width
              )}
              value={name}
            />
          </View>
          {/* Mobile Number */}
          <View
            {...GlobalStyles.ViewStyles(theme)['Form_Field_View'].props}
            style={StyleSheet.applyWidth(
              GlobalStyles.ViewStyles(theme)['Form_Field_View'].style,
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
              {'Mobile Number'}
            </Text>
            <TextInput
              autoCapitalize={'none'}
              autoCorrect={true}
              changeTextDelay={500}
              onChangeText={newTextInputValue => {
                const textInputValue = newTextInputValue;
                try {
                  undefined;
                } catch (err) {
                  console.error(err);
                }
              }}
              webShowOutline={true}
              {...GlobalStyles.TextInputStyles(theme)['form_Inputs'].props}
              placeholder={'Enter mobile number...'}
              placeholderTextColor={theme.colors.text.light}
              secureTextEntry={true}
              style={StyleSheet.applyWidth(
                GlobalStyles.TextInputStyles(theme)['form_Inputs'].style,
                dimensions.width
              )}
              value={name}
            />
          </View>
          {/* Email */}
          <View
            {...GlobalStyles.ViewStyles(theme)['Form_Field_View'].props}
            style={StyleSheet.applyWidth(
              GlobalStyles.ViewStyles(theme)['Form_Field_View'].style,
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
              {'Email'}
            </Text>
            <TextInput
              autoCapitalize={'none'}
              autoCorrect={true}
              changeTextDelay={500}
              onChangeText={newTextInputValue => {
                const textInputValue = newTextInputValue;
                try {
                  undefined;
                } catch (err) {
                  console.error(err);
                }
              }}
              webShowOutline={true}
              {...GlobalStyles.TextInputStyles(theme)['form_Inputs'].props}
              autoComplete={'email'}
              placeholder={'Enter email...'}
              placeholderTextColor={theme.colors.text.light}
              style={StyleSheet.applyWidth(
                GlobalStyles.TextInputStyles(theme)['form_Inputs'].style,
                dimensions.width
              )}
              value={name}
            />
          </View>
          {/* Driving License */}
          <View
            {...GlobalStyles.ViewStyles(theme)['Form_Field_View'].props}
            style={StyleSheet.applyWidth(
              GlobalStyles.ViewStyles(theme)['Form_Field_View'].style,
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
              {'License Number'}
            </Text>
            <TextInput
              autoCapitalize={'none'}
              autoCorrect={true}
              changeTextDelay={500}
              onChangeText={newTextInputValue => {
                const textInputValue = newTextInputValue;
                try {
                  undefined;
                } catch (err) {
                  console.error(err);
                }
              }}
              webShowOutline={true}
              {...GlobalStyles.TextInputStyles(theme)['form_Inputs'].props}
              autoComplete={'email'}
              placeholder={'Enter License number..'}
              placeholderTextColor={theme.colors.text.light}
              style={StyleSheet.applyWidth(
                GlobalStyles.TextInputStyles(theme)['form_Inputs'].style,
                dimensions.width
              )}
              value={name}
            />
          </View>
        </View>
      </SimpleStyleKeyboardAwareScrollView>
      {/* CTAs */}
      <View
        style={StyleSheet.applyWidth({ paddingBottom: 70 }, dimensions.width)}
      >
        {/* Save */}
        <Button
          accessible={true}
          iconPosition={'left'}
          onPress={() => {
            try {
              navigation.navigate('BottomTabNavigator');
            } catch (err) {
              console.error(err);
            }
          }}
          {...GlobalStyles.ButtonStyles(theme)['CTA'].props}
          style={StyleSheet.applyWidth(
            StyleSheet.compose(GlobalStyles.ButtonStyles(theme)['CTA'].style, {
              color: Constants['COLOR_CTA'],
              marginTop: 0,
            }),
            dimensions.width
          )}
          title={'Save'}
        />
      </View>
    </View>
  );
};

export default withTheme(AddRyderFormBlock);

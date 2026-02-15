import React from 'react';
import {
  Button,
  LinearGradient,
  Link,
  ScreenContainer,
  SimpleStyleKeyboardAwareScrollView,
  TextInput,
  withTheme,
} from '@draftbit/ui';
import { BlurView } from 'expo-blur';
import { Text, View } from 'react-native';
import * as GlobalStyles from '../GlobalStyles.js';
import * as ERYDXanoApi from '../apis/ERYDXanoApi.js';
import SideMenuBlock from '../components/SideMenuBlock';
import TopNavigationBlock from '../components/TopNavigationBlock';
import * as GlobalVariables from '../config/GlobalVariableContext';
import * as CustomCode from '../custom-files/CustomCode';
import isNumber from '../global-functions/isNumber';
import showBasicFlashMessage from '../global-functions/showBasicFlashMessage';
import palettes from '../themes/palettes';
import Breakpoints from '../utils/Breakpoints';
import * as StyleSheet from '../utils/StyleSheet';
import useWindowDimensions from '../utils/useWindowDimensions';

const AddPaymentMethodScreen = props => {
  const { theme, navigation } = props;
  const dimensions = useWindowDimensions();
  const Constants = GlobalVariables.useValues();
  const Variables = Constants;
  const [avsStreet, setAvsStreet] = React.useState('');
  const [avsZip, setAvsZip] = React.useState('');
  const [cardNumber, setCardNumber] = React.useState('');
  const [error, setError] = React.useState('');
  const [isLoading, setIsLoading] = React.useState(false);
  const [monthInput, setMonthInput] = React.useState('');
  const [nameOnCard, setNameOnCard] = React.useState('');
  const [textInput2Value, setTextInput2Value] = React.useState('');
  const [textInput2Value2, setTextInput2Value2] = React.useState('');
  const [textInput2Value3, setTextInput2Value3] = React.useState('');
  const [textInput2Value4, setTextInput2Value4] = React.useState('');
  const [textInputValue, setTextInputValue] = React.useState('');
  const [textInputValue2, setTextInputValue2] = React.useState('');
  const [yearInput, setYearInput] = React.useState('');
  const validateCard = () => {
    // Type the code for the body of your function or hook here.
    // Functions can be triggered via Button/Touchable actions.
    // Hooks are run per ReactJS rules.

    /* String line breaks are accomplished with backticks ( example: `line one
line two` ) and will not work with special characters inside of quotes ( example: "line one line two" ) */

    // Name on card, (nameOnCard),
    // Card No, (cardNumber),
    // Expiry Month (monthInput),
    // Expiry Year (yearInput),
    // AddressStreet (avsStreet),
    // Zip (avsZip)
    setError('');

    if (!nameOnCard) {
      setError('Name on Card is required');
      return false;
    }

    if (!cardNumber) {
      setError('Card Number is required');
      return false;
    }
    console.log('card length', cardNumber.length);
    if (cardNumber.length < 14 || cardNumber.length > 16) {
      setError('Card Number is invalid');
      return false;
    }

    if (!monthInput) {
      setError('Month is required');
      return false;
    }

    if (parseInt(monthInput) < 1 || parseInt(monthInput) > 12) {
      setError('Month is invalid');
      return false;
    }

    if (!yearInput) {
      setError('Year is required');
      return false;
    }

    if (
      yearInput.length != 4 ||
      new Date().getFullYear() > parseInt(yearInput)
    ) {
      setError('Year is invalid');
      return false;
    }

    // if(!avsStreet){
    // setError('Address Street is required')
    //     return false
    // }

    // if(!avsZip){
    // setError('ZIP is required')
    //     return false
    // }

    // if(avsZip.length != 5){
    //     setError('ZIP is invalid')
    //     return false
    // }

    return true;
  };
  const eRYDXanoPostALuminoCardPOST = ERYDXanoApi.usePostALuminoCardPOST();

  return (
    <ScreenContainer scrollable={false} hasSafeArea={true}>
      {/* Container */}
      <View
        style={StyleSheet.applyWidth(
          { height: '100%', width: '100%' },
          dimensions.width
        )}
      >
        <TopNavigationBlock screenName={'Add A Card'} />
        <>{!Constants['SHOW_SIDE_MENU'] ? null : <SideMenuBlock />}</>
        {/* Main */}
        <View
          style={StyleSheet.applyWidth(
            { flex: 1, gap: 12, padding: '3%' },
            dimensions.width
          )}
        >
          <SimpleStyleKeyboardAwareScrollView
            enableOnAndroid={false}
            enableResetScrollToCoords={false}
            keyboardShouldPersistTaps={'never'}
            showsVerticalScrollIndicator={true}
            enableAutomaticScroll={true}
            style={StyleSheet.applyWidth(
              { flex: 1, gap: 12 },
              dimensions.width
            )}
            viewIsInsideTabBar={true}
          >
            {/* Card */}
            <View
              style={StyleSheet.applyWidth(
                {
                  alignSelf: 'center',
                  borderRadius: 8,
                  borderWidth: 1,
                  gap: 12,
                  height: '24%',
                  justifyContent: 'space-between',
                  overflow: 'hidden',
                  width: '70%',
                },
                dimensions.width
              )}
            >
              <LinearGradient
                endX={100}
                endY={100}
                startX={0}
                startY={0}
                {...GlobalStyles.LinearGradientStyles(theme)['Linear Gradient']
                  .props}
                color1={theme.colors.branding.secondary}
                color2={theme.colors.text.strong}
                color3={theme.colors.branding.secondary}
                style={StyleSheet.applyWidth(
                  StyleSheet.compose(
                    GlobalStyles.LinearGradientStyles(theme)['Linear Gradient']
                      .style,
                    { justifyContent: 'space-between', padding: 16 }
                  ),
                  dimensions.width
                )}
              >
                {/* top */}
                <View
                  style={StyleSheet.applyWidth(
                    { alignItems: 'flex-end' },
                    dimensions.width
                  )}
                >
                  {/* Top  */}
                  <View
                    style={StyleSheet.applyWidth(
                      {
                        alignItems: 'center',
                        borderColor: palettes.App.White,
                        borderRadius: 4,
                        borderWidth: 1,
                        height: 30,
                        justifyContent: 'center',
                        width: 60,
                      },
                      dimensions.width
                    )}
                  >
                    <BlurView
                      {...GlobalStyles.BlurViewStyles(theme)['Blur View'].props}
                      intensity={100}
                      style={StyleSheet.applyWidth(
                        StyleSheet.compose(
                          GlobalStyles.BlurViewStyles(theme)['Blur View'].style,
                          {
                            backgroundColor: theme.colors.border.brand,
                            flexBasis: 1,
                          }
                        ),
                        dimensions.width
                      )}
                      tint={'light'}
                    />
                  </View>
                </View>
                {/* Middle */}
                <View
                  style={StyleSheet.applyWidth(
                    { flexDirection: 'row', justifyContent: 'space-between' },
                    dimensions.width
                  )}
                >
                  <Text
                    accessible={true}
                    selectable={false}
                    {...GlobalStyles.TextStyles(theme)['Text'].props}
                    style={StyleSheet.applyWidth(
                      StyleSheet.compose(
                        GlobalStyles.TextStyles(theme)['Text'].style,
                        { color: theme.colors.background.brand }
                      ),
                      dimensions.width
                    )}
                  >
                    {'0000'}
                  </Text>
                  {/* Text 2 */}
                  <Text
                    accessible={true}
                    selectable={false}
                    {...GlobalStyles.TextStyles(theme)['Text'].props}
                    style={StyleSheet.applyWidth(
                      StyleSheet.compose(
                        GlobalStyles.TextStyles(theme)['Text'].style,
                        { color: theme.colors.background.brand }
                      ),
                      dimensions.width
                    )}
                  >
                    {'0000'}
                  </Text>
                  {/* Text 3 */}
                  <Text
                    accessible={true}
                    selectable={false}
                    {...GlobalStyles.TextStyles(theme)['Text'].props}
                    style={StyleSheet.applyWidth(
                      StyleSheet.compose(
                        GlobalStyles.TextStyles(theme)['Text'].style,
                        { color: theme.colors.background.brand }
                      ),
                      dimensions.width
                    )}
                  >
                    {'0000'}
                  </Text>
                  {/* Text 4 */}
                  <Text
                    accessible={true}
                    selectable={false}
                    {...GlobalStyles.TextStyles(theme)['Text'].props}
                    style={StyleSheet.applyWidth(
                      StyleSheet.compose(
                        GlobalStyles.TextStyles(theme)['Text'].style,
                        { color: theme.colors.background.brand }
                      ),
                      dimensions.width
                    )}
                  >
                    {'0000\n'}
                  </Text>
                </View>
                {/* Bottom */}
                <View
                  style={StyleSheet.applyWidth(
                    { flexDirection: 'row', justifyContent: 'space-between' },
                    dimensions.width
                  )}
                >
                  {/* Left */}
                  <View
                    style={StyleSheet.applyWidth({ gap: 4 }, dimensions.width)}
                  >
                    <Text
                      accessible={true}
                      selectable={false}
                      {...GlobalStyles.TextStyles(theme)['Text'].props}
                      style={StyleSheet.applyWidth(
                        StyleSheet.compose(
                          GlobalStyles.TextStyles(theme)['Text'].style,
                          {
                            color: palettes.App.White,
                            fontFamily: 'Poppins_300Light',
                            fontSize: 10,
                            textTransform: 'uppercase',
                          }
                        ),
                        dimensions.width
                      )}
                    >
                      {'card holder'}
                    </Text>
                    {/* Text 2 */}
                    <Text
                      accessible={true}
                      selectable={false}
                      {...GlobalStyles.TextStyles(theme)['Text'].props}
                      style={StyleSheet.applyWidth(
                        StyleSheet.compose(
                          GlobalStyles.TextStyles(theme)['Text'].style,
                          { color: palettes.App.White }
                        ),
                        dimensions.width
                      )}
                    >
                      {'---'}
                    </Text>
                  </View>
                  {/* Right */}
                  <View
                    style={StyleSheet.applyWidth(
                      { alignItems: 'flex-end', gap: 4 },
                      dimensions.width
                    )}
                  >
                    <Text
                      accessible={true}
                      selectable={false}
                      {...GlobalStyles.TextStyles(theme)['Text'].props}
                      style={StyleSheet.applyWidth(
                        StyleSheet.compose(
                          GlobalStyles.TextStyles(theme)['Text'].style,
                          {
                            color: palettes.App.White,
                            fontFamily: 'Poppins_300Light',
                            fontSize: 10,
                            textTransform: 'uppercase',
                          }
                        ),
                        dimensions.width
                      )}
                    >
                      {'Expiration Month/Year'}
                    </Text>
                    {/* Text 2 */}
                    <Text
                      accessible={true}
                      selectable={false}
                      {...GlobalStyles.TextStyles(theme)['Text'].props}
                      style={StyleSheet.applyWidth(
                        StyleSheet.compose(
                          GlobalStyles.TextStyles(theme)['Text'].style,
                          {
                            color: palettes.App.Peoplebit_White,
                            fontFamily: 'Poppins_300Light',
                          }
                        ),
                        dimensions.width
                      )}
                    >
                      {'--- / ---'}
                    </Text>
                  </View>
                </View>
              </LinearGradient>
            </View>
            {/* Data Input */}
            <View style={StyleSheet.applyWidth({ gap: 12 }, dimensions.width)}>
              {/* Name On Card */}
              <View style={StyleSheet.applyWidth({ gap: 4 }, dimensions.width)}>
                <Text
                  accessible={true}
                  selectable={false}
                  {...GlobalStyles.TextStyles(theme)['Text'].props}
                  style={StyleSheet.applyWidth(
                    GlobalStyles.TextStyles(theme)['Text'].style,
                    dimensions.width
                  )}
                >
                  {'Name on Card'}
                </Text>
                <TextInput
                  autoCapitalize={'none'}
                  autoCorrect={true}
                  changeTextDelay={500}
                  onChangeText={newTextInputValue => {
                    try {
                      setNameOnCard(newTextInputValue);
                    } catch (err) {
                      console.error(err);
                    }
                  }}
                  webShowOutline={true}
                  {...GlobalStyles.TextInputStyles(theme)['Text Input'].props}
                  placeholder={'John Doe'}
                  style={StyleSheet.applyWidth(
                    StyleSheet.compose(
                      GlobalStyles.TextInputStyles(theme)['Text Input'].style,
                      { borderColor: theme.colors.text.strong }
                    ),
                    dimensions.width
                  )}
                  value={nameOnCard}
                />
              </View>
              {/* Card No. */}
              <View style={StyleSheet.applyWidth({ gap: 4 }, dimensions.width)}>
                <Text
                  accessible={true}
                  selectable={false}
                  {...GlobalStyles.TextStyles(theme)['Text'].props}
                  style={StyleSheet.applyWidth(
                    GlobalStyles.TextStyles(theme)['Text'].style,
                    dimensions.width
                  )}
                >
                  {'Card No.*'}
                </Text>
                {/* Text Input 2 */}
                <TextInput
                  autoCapitalize={'none'}
                  autoCorrect={true}
                  changeTextDelay={500}
                  onChangeText={newTextInput2Value => {
                    try {
                      if (isNumber(newTextInput2Value)) {
                        setCardNumber(newTextInput2Value);
                      } else {
                        setCardNumber('');
                      }
                    } catch (err) {
                      console.error(err);
                    }
                  }}
                  webShowOutline={true}
                  {...GlobalStyles.TextInputStyles(theme)['Text Input'].props}
                  keyboardType={'numeric'}
                  maxLength={16}
                  placeholder={'4242 4242 4242 4242'}
                  style={StyleSheet.applyWidth(
                    StyleSheet.compose(
                      GlobalStyles.TextInputStyles(theme)['Text Input'].style,
                      { borderColor: theme.colors.text.strong }
                    ),
                    dimensions.width
                  )}
                  value={cardNumber}
                />
              </View>
              {/* Expiry Info */}
              <View
                style={StyleSheet.applyWidth(
                  { flexDirection: 'row', justifyContent: 'space-between' },
                  dimensions.width
                )}
              >
                {/* Expiry Month */}
                <View
                  style={StyleSheet.applyWidth({ gap: 4 }, dimensions.width)}
                >
                  <Text
                    accessible={true}
                    selectable={false}
                    {...GlobalStyles.TextStyles(theme)['Text'].props}
                    style={StyleSheet.applyWidth(
                      GlobalStyles.TextStyles(theme)['Text'].style,
                      dimensions.width
                    )}
                  >
                    {'Expiration Month*'}
                  </Text>
                  {/* Text Input 2 */}
                  <TextInput
                    autoCapitalize={'none'}
                    autoCorrect={true}
                    changeTextDelay={500}
                    onChangeText={newTextInput2Value => {
                      try {
                        if (isNumber(newTextInput2Value)) {
                          setMonthInput(newTextInput2Value);
                        } else {
                          setMonthInput('');
                        }
                      } catch (err) {
                        console.error(err);
                      }
                    }}
                    webShowOutline={true}
                    {...GlobalStyles.TextInputStyles(theme)['Text Input'].props}
                    keyboardType={'numeric'}
                    maxLength={2}
                    placeholder={'07'}
                    style={StyleSheet.applyWidth(
                      StyleSheet.compose(
                        GlobalStyles.TextInputStyles(theme)['Text Input'].style,
                        { borderColor: theme.colors.text.strong }
                      ),
                      dimensions.width
                    )}
                    value={monthInput}
                  />
                </View>
                {/* Expiry year */}
                <View
                  style={StyleSheet.applyWidth({ gap: 4 }, dimensions.width)}
                >
                  <Text
                    accessible={true}
                    selectable={false}
                    {...GlobalStyles.TextStyles(theme)['Text'].props}
                    style={StyleSheet.applyWidth(
                      GlobalStyles.TextStyles(theme)['Text'].style,
                      dimensions.width
                    )}
                  >
                    {'Expiration Year*'}
                  </Text>
                  <TextInput
                    autoCapitalize={'none'}
                    autoCorrect={true}
                    changeTextDelay={500}
                    onChangeText={newTextInputValue => {
                      try {
                        if (
                          (() => {
                            const e = isNumber(newTextInputValue);
                            console.log('is Number', e);
                            return e;
                          })()
                        ) {
                          setYearInput(newTextInputValue);
                        } else {
                          setYearInput('');
                        }
                      } catch (err) {
                        console.error(err);
                      }
                    }}
                    webShowOutline={true}
                    {...GlobalStyles.TextInputStyles(theme)['Text Input'].props}
                    keyboardType={'numeric'}
                    maxLength={4}
                    placeholder={'2026'}
                    style={StyleSheet.applyWidth(
                      StyleSheet.compose(
                        GlobalStyles.TextInputStyles(theme)['Text Input'].style,
                        { borderColor: theme.colors.text.strong }
                      ),
                      dimensions.width
                    )}
                    value={yearInput}
                  />
                </View>
              </View>
              {/* AVS Info */}
              <View
                style={StyleSheet.applyWidth(
                  {
                    flexDirection: 'row',
                    gap: 8,
                    justifyContent: 'space-between',
                  },
                  dimensions.width
                )}
              >
                {/* Avs Street */}
                <View
                  style={StyleSheet.applyWidth(
                    { gap: 4, width: '70%' },
                    dimensions.width
                  )}
                >
                  <Text
                    accessible={true}
                    selectable={false}
                    {...GlobalStyles.TextStyles(theme)['Text'].props}
                    style={StyleSheet.applyWidth(
                      GlobalStyles.TextStyles(theme)['Text'].style,
                      dimensions.width
                    )}
                  >
                    {'Address Street'}
                  </Text>
                  {/* Text Input 2 */}
                  <TextInput
                    autoCapitalize={'none'}
                    autoCorrect={true}
                    changeTextDelay={500}
                    onChangeText={newTextInput2Value => {
                      try {
                        setAvsStreet(newTextInput2Value);
                      } catch (err) {
                        console.error(err);
                      }
                    }}
                    webShowOutline={true}
                    {...GlobalStyles.TextInputStyles(theme)['Text Input'].props}
                    placeholder={'508 Whiff Oaf Lane'}
                    style={StyleSheet.applyWidth(
                      StyleSheet.compose(
                        GlobalStyles.TextInputStyles(theme)['Text Input'].style,
                        { borderColor: theme.colors.text.strong }
                      ),
                      dimensions.width
                    )}
                    value={avsStreet}
                  />
                </View>
                {/* AVS Zip */}
                <View
                  style={StyleSheet.applyWidth(
                    { gap: 4, width: '25%' },
                    dimensions.width
                  )}
                >
                  <Text
                    accessible={true}
                    selectable={false}
                    {...GlobalStyles.TextStyles(theme)['Text'].props}
                    style={StyleSheet.applyWidth(
                      GlobalStyles.TextStyles(theme)['Text'].style,
                      dimensions.width
                    )}
                  >
                    {'Zip'}
                  </Text>
                  {/* Text Input 2 */}
                  <TextInput
                    autoCapitalize={'none'}
                    autoCorrect={true}
                    changeTextDelay={500}
                    onChangeText={newTextInput2Value => {
                      try {
                        if (isNumber(newTextInput2Value)) {
                          setAvsZip(newTextInput2Value);
                        } else {
                          setAvsZip('');
                        }
                      } catch (err) {
                        console.error(err);
                      }
                    }}
                    webShowOutline={true}
                    {...GlobalStyles.TextInputStyles(theme)['Text Input'].props}
                    keyboardType={'number-pad'}
                    maxLength={5}
                    placeholder={'77521'}
                    style={StyleSheet.applyWidth(
                      StyleSheet.compose(
                        GlobalStyles.TextInputStyles(theme)['Text Input'].style,
                        { borderColor: theme.colors.text.strong }
                      ),
                      dimensions.width
                    )}
                    value={avsZip}
                  />
                </View>
              </View>
              {/* View 2 */}
              <View
                style={StyleSheet.applyWidth(
                  { justifyContent: 'center' },
                  dimensions.width
                )}
              >
                {/* Error */}
                <>
                  {!error ? null : (
                    <Text
                      accessible={true}
                      selectable={false}
                      {...GlobalStyles.TextStyles(theme)['Text'].props}
                      style={StyleSheet.applyWidth(
                        StyleSheet.compose(
                          GlobalStyles.TextStyles(theme)['Text'].style,
                          {
                            color: theme.colors.background.danger,
                            fontFamily: 'Poppins_400Regular_Italic',
                            fontSize: 12,
                            textAlign: 'left',
                          }
                        ),
                        dimensions.width
                      )}
                    >
                      {error}
                    </Text>
                  )}
                </>
              </View>

              <View
                style={StyleSheet.applyWidth(
                  { justifyContent: 'center', paddingTop: 24 },
                  dimensions.width
                )}
              >
                {/* Desclaimer */}
                <Text
                  accessible={true}
                  selectable={false}
                  {...GlobalStyles.TextStyles(theme)['Text'].props}
                  style={StyleSheet.applyWidth(
                    StyleSheet.compose(
                      GlobalStyles.TextStyles(theme)['Text'].style,
                      {
                        fontFamily: 'Poppins_400Regular_Italic',
                        fontSize: 12,
                        textAlign: 'center',
                      }
                    ),
                    dimensions.width
                  )}
                >
                  {
                    'Note: We do not store your payment information; all transactions are securely handled by trusted payment provider.'
                  }
                </Text>
              </View>
            </View>
          </SimpleStyleKeyboardAwareScrollView>
          {/* Actions */}
          <View style={StyleSheet.applyWidth({ gap: 12 }, dimensions.width)}>
            <Link
              accessible={true}
              onPress={() => {
                try {
                  navigation.goBack();
                } catch (err) {
                  console.error(err);
                }
              }}
              selectable={false}
              {...GlobalStyles.LinkStyles(theme)['Link'].props}
              style={StyleSheet.applyWidth(
                StyleSheet.compose(
                  GlobalStyles.LinkStyles(theme)['Link'].style,
                  { color: theme.colors.background.danger, textAlign: 'center' }
                ),
                dimensions.width
              )}
              title={'Cancel'}
            />
            <Button
              accessible={true}
              iconPosition={'left'}
              onPress={() => {
                const handler = async () => {
                  try {
                    const validateResult = validateCard();
                    if (!validateResult) {
                      return;
                    }
                    setIsLoading(true);
                    const res = (
                      await eRYDXanoPostALuminoCardPOST.mutateAsync({
                        avs_address: avsStreet,
                        avs_zip: avsZip,
                        card_number: cardNumber,
                        expiry_month: monthInput,
                        expiry_year: yearInput,
                        name_on_card: nameOnCard,
                      })
                    )?.json;
                    setIsLoading(false);
                    /* hidden 'Log to Console' action */
                    if (res?.response?.status === 201) {
                      showBasicFlashMessage(
                        'Card Sucessfully Added',
                        undefined,
                        undefined,
                        undefined,
                        undefined,
                        undefined
                      );
                      navigation.goBack();
                    } else {
                      showBasicFlashMessage(
                        'There was a problem adding card!',
                        'error',
                        undefined,
                        undefined,
                        undefined,
                        undefined
                      );
                    }
                  } catch (err) {
                    console.error(err);
                  }
                };
                handler();
              }}
              {...GlobalStyles.ButtonStyles(theme)['Button'].props}
              loading={isLoading}
              style={StyleSheet.applyWidth(
                GlobalStyles.ButtonStyles(theme)['Button'].style,
                dimensions.width
              )}
              title={'Add Card'}
            />
          </View>
        </View>
      </View>
    </ScreenContainer>
  );
};

export default withTheme(AddPaymentMethodScreen);

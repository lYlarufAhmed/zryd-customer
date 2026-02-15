import React from 'react';
import { Button, Surface, withTheme } from '@draftbit/ui';
import { useNavigation } from '@react-navigation/native';
import { Text, View } from 'react-native';
import * as GlobalStyles from '../GlobalStyles.js';
import * as ERYDXanoApi from '../apis/ERYDXanoApi.js';
import * as GlobalVariables from '../config/GlobalVariableContext';
import palettes from '../themes/palettes';
import Breakpoints from '../utils/Breakpoints';
import * as StyleSheet from '../utils/StyleSheet';
import useWindowDimensions from '../utils/useWindowDimensions';

const ConfirmModalBlock = props => {
  const { theme } = props;
  const dimensions = useWindowDimensions();
  const navigation = useNavigation();
  const Constants = GlobalVariables.useValues();
  const Variables = Constants;
  const setGlobalVariableValue = GlobalVariables.useSetValue();
  const [showConfirmDeactivateModal, setShowConfirmDeactivateModal] =
    React.useState(false);
  const eRYDXanoDeactivateAccountDELETE =
    ERYDXanoApi.useDeactivateAccountDELETE();

  return (
    <View
      style={StyleSheet.applyWidth(
        {
          alignItems: 'center',
          bottom: 0,
          height: '100%',
          justifyContent: 'center',
          left: 0,
          position: 'absolute',
          right: 0,
          top: 0,
        },
        dimensions.width
      )}
    >
      {/* Modal Blur Bg */}
      <View
        style={StyleSheet.applyWidth(
          {
            bottom: 0,
            left: 0,
            opacity: 0.54,
            position: 'absolute',
            right: 0,
            top: 0,
          },
          dimensions.width
        )}
      >
        <Button
          accessible={true}
          iconPosition={'left'}
          onPress={() => {
            try {
              setShowConfirmDeactivateModal(false);
            } catch (err) {
              console.error(err);
            }
          }}
          title={'Get Started'}
          {...GlobalStyles.ButtonStyles(theme)['Button'].props}
          style={StyleSheet.applyWidth(
            StyleSheet.compose(
              GlobalStyles.ButtonStyles(theme)['Button'].style,
              {
                backgroundColor: 'rgba(0, 0, 0, 0)',
                height: '100%',
                width: '100%',
              }
            ),
            dimensions.width
          )}
        />
      </View>

      <Surface
        elevation={0}
        {...GlobalStyles.SurfaceStyles(theme)['Surface'].props}
        style={StyleSheet.applyWidth(
          StyleSheet.compose(
            GlobalStyles.SurfaceStyles(theme)['Surface'].style,
            { borderRadius: 12, height: 200, width: '65%' }
          ),
          dimensions.width
        )}
      >
        {/* Header */}
        <View
          style={StyleSheet.applyWidth(
            { alignItems: 'center', justifyContent: 'center', paddingTop: 12 },
            dimensions.width
          )}
        >
          <Text
            accessible={true}
            selectable={false}
            {...GlobalStyles.TextStyles(theme)['Tab_Menu'].props}
            style={StyleSheet.applyWidth(
              StyleSheet.compose(
                GlobalStyles.TextStyles(theme)['Tab_Menu'].style,
                {
                  color: theme.colors.text.strong,
                  fontFamily: 'Poppins_700Bold',
                  fontSize: 16,
                  marginTop: 8,
                }
              ),
              dimensions.width
            )}
          >
            {'Are you sure?'}
          </Text>
        </View>
        {/* Body */}
        <View
          style={StyleSheet.applyWidth(
            {
              alignItems: 'center',
              flex: 1,
              flexDirection: 'column',
              justifyContent: 'space-between',
            },
            dimensions.width
          )}
        >
          <View
            style={StyleSheet.applyWidth(
              { alignItems: 'center', flex: 1, justifyContent: 'center' },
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
              {'You want to deactivate account?'}
            </Text>
          </View>
          {/* View 2 */}
          <View
            style={StyleSheet.applyWidth(
              { flexDirection: 'row', justifyContent: 'space-between' },
              dimensions.width
            )}
          >
            <Button
              accessible={true}
              iconPosition={'left'}
              onPress={() => {
                try {
                  setShowConfirmDeactivateModal(false);
                } catch (err) {
                  console.error(err);
                }
              }}
              {...GlobalStyles.ButtonStyles(theme)['CTA'].props}
              style={StyleSheet.applyWidth(
                GlobalStyles.ButtonStyles(theme)['CTA'].style,
                dimensions.width
              )}
              title={'Cancel'}
            />
            {/* Button 2 */}
            <Button
              accessible={true}
              iconPosition={'left'}
              onPress={() => {
                const handler = async () => {
                  try {
                    (
                      await eRYDXanoDeactivateAccountDELETE.mutateAsync({
                        user_id: Constants['ERYD_AUTH_USER_UUID'],
                      })
                    )?.json;
                    setShowConfirmDeactivateModal(false);
                    setGlobalVariableValue({
                      key: 'SHOW_SIDE_MENU',
                      value: false,
                    });
                    setGlobalVariableValue({
                      key: 'ERYD_AUTH_TOKEN',
                      value: null,
                    });
                    navigation.navigate('WelcomeScreen');
                  } catch (err) {
                    console.error(err);
                  }
                };
                handler();
              }}
              {...GlobalStyles.ButtonStyles(theme)['CTA'].props}
              style={StyleSheet.applyWidth(
                StyleSheet.compose(
                  GlobalStyles.ButtonStyles(theme)['CTA'].style,
                  { backgroundColor: theme.colors.background.danger }
                ),
                dimensions.width
              )}
              title={'Continue'}
            />
          </View>
        </View>
      </Surface>
    </View>
  );
};

export default withTheme(ConfirmModalBlock);

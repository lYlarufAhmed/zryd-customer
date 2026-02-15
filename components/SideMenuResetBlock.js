import React from 'react';
import { Button, Icon, Pressable, Surface, withTheme } from '@draftbit/ui';
import { useNavigation } from '@react-navigation/native';
import { Text, View } from 'react-native';
import * as GlobalStyles from '../GlobalStyles.js';
import * as GlobalVariables from '../config/GlobalVariableContext';
import palettes from '../themes/palettes';
import Breakpoints from '../utils/Breakpoints';
import * as StyleSheet from '../utils/StyleSheet';
import useWindowDimensions from '../utils/useWindowDimensions';

const SideMenuResetBlock = props => {
  const { theme } = props;
  const dimensions = useWindowDimensions();
  const navigation = useNavigation();
  const Constants = GlobalVariables.useValues();
  const Variables = Constants;
  const setGlobalVariableValue = GlobalVariables.useSetValue();

  return (
    <View
      style={StyleSheet.applyWidth(
        {
          alignItems: 'flex-end',
          bottom: 0,
          height: '100%',
          left: 0,
          position: 'absolute',
          right: 0,
          top: 0,
          zIndex: 10,
        },
        dimensions.width
      )}
    >
      {/* Blur Bg */}
      <View
        style={StyleSheet.applyWidth(
          {
            backgroundColor: palettes.Brand.Surface,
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
              setGlobalVariableValue({
                key: 'SHOW_SIDE_MENU',
                value: false,
              });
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
      {/* Container */}
      <View
        style={StyleSheet.applyWidth(
          { alignItems: 'stretch', height: '80%', width: '80%' },
          dimensions.width
        )}
      >
        {/* Header */}
        <View
          style={StyleSheet.applyWidth(
            {
              alignItems: 'center',
              backgroundColor: Constants['APP_THEME'],
              flexDirection: 'row',
              justifyContent: 'space-between',
              paddingTop: '15%',
            },
            dimensions.width
          )}
        >
          {/* User */}
          <Pressable>
            <View
              style={StyleSheet.applyWidth(
                {
                  alignItems: 'center',
                  height: 48,
                  justifyContent: 'center',
                  width: 48,
                },
                dimensions.width
              )}
            >
              <Icon
                size={24}
                color={palettes.App['Custom Color']}
                name={'FontAwesome/user-circle'}
              />
            </View>
          </Pressable>

          <Text
            accessible={true}
            selectable={false}
            {...GlobalStyles.TextStyles(theme)['Internal_Screen_Headings']
              .props}
            style={StyleSheet.applyWidth(
              GlobalStyles.TextStyles(theme)['Internal_Screen_Headings'].style,
              dimensions.width
            )}
          >
            {null}
          </Text>
          {/* Close */}
          <Pressable
            onPress={() => {
              try {
                setGlobalVariableValue({
                  key: 'SHOW_SIDE_MENU',
                  value: false,
                });
              } catch (err) {
                console.error(err);
              }
            }}
          >
            <View
              style={StyleSheet.applyWidth(
                {
                  alignItems: 'center',
                  height: 48,
                  justifyContent: 'center',
                  width: 48,
                },
                dimensions.width
              )}
            >
              <Icon
                size={24}
                color={palettes.App['Custom Color']}
                name={'AntDesign/close'}
              />
            </View>
          </Pressable>
        </View>

        <Surface
          elevation={0}
          {...GlobalStyles.SurfaceStyles(theme)['Surface'].props}
          style={StyleSheet.applyWidth(
            StyleSheet.compose(
              GlobalStyles.SurfaceStyles(theme)['Surface'].style,
              { height: '100%' }
            ),
            dimensions.width
          )}
        >
          <View
            style={StyleSheet.applyWidth(
              { alignItems: 'center', flex: 1, justifyContent: 'flex-end' },
              dimensions.width
            )}
          >
            {/* CTA */}
            <Button
              accessible={true}
              iconPosition={'left'}
              onPress={() => {
                try {
                  setGlobalVariableValue({
                    key: 'ERYD_AUTH_TOKEN',
                    value: null,
                  });
                  setGlobalVariableValue({
                    key: 'ERYD_AUTH_ROLE',
                    value: null,
                  });
                  setGlobalVariableValue({
                    key: 'ERYD_AUTH_USER_UUID',
                    value: null,
                  });
                  if (navigation.canGoBack()) {
                    navigation.popToTop();
                  }
                  navigation.replace('LoginScreen');
                  setGlobalVariableValue({
                    key: 'SHOW_SIDE_MENU',
                    value: false,
                  });
                } catch (err) {
                  console.error(err);
                }
              }}
              {...GlobalStyles.ButtonStyles(theme)['CTA'].props}
              style={StyleSheet.applyWidth(
                StyleSheet.compose(
                  GlobalStyles.ButtonStyles(theme)['CTA'].style,
                  {
                    backgroundColor: theme.colors.background.danger,
                    color: theme.colors.background.brand,
                    marginTop: 0,
                    width: '70%',
                  }
                ),
                dimensions.width
              )}
              title={'Logout'}
            />
          </View>
        </Surface>
      </View>
    </View>
  );
};

export default withTheme(SideMenuResetBlock);

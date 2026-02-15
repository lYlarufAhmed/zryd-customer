import React from 'react';
import { Circle, Pressable, Surface, withTheme } from '@draftbit/ui';
import { useNavigation } from '@react-navigation/native';
import { Text, View } from 'react-native';
import * as GlobalStyles from '../GlobalStyles.js';
import palettes from '../themes/palettes';
import Breakpoints from '../utils/Breakpoints';
import * as StyleSheet from '../utils/StyleSheet';
import useWindowDimensions from '../utils/useWindowDimensions';

const defaultProps = {
  fName: 'Full',
  isDeleteShow: false,
  lName: 'Name',
  phone: 12345678,
  uid: 0,
};

const UserListComponentBlock = props => {
  const { theme } = props;
  const dimensions = useWindowDimensions();
  const navigation = useNavigation();
  const [customerID, setCustomerID] = React.useState(0);
  const [deletingRiderId, setDeletingRiderId] = React.useState(0);
  const [showDeleteConfirm, setShowDeleteConfirm] = React.useState(false);

  return (
    <View
      style={StyleSheet.applyWidth(
        { borderWidth: 1, padding: 8, width: '100%' },
        dimensions.width
      )}
    >
      <Surface
        elevation={0}
        {...GlobalStyles.SurfaceStyles(theme)['Surface'].props}
        style={StyleSheet.applyWidth(
          StyleSheet.compose(
            GlobalStyles.SurfaceStyles(theme)['Surface'].style,
            {
              alignItems: 'center',
              borderRadius: 8,
              flexDirection: 'row',
              justifyContent: 'space-between',
              minHeight: 50,
            }
          ),
          dimensions.width
        )}
      >
        <View
          style={StyleSheet.applyWidth(
            {
              alignContent: 'center',
              alignItems: 'center',
              flexDirection: 'row',
            },
            dimensions.width
          )}
        >
          <Circle
            {...GlobalStyles.CircleStyles(theme)['Circle'].props}
            style={StyleSheet.applyWidth(
              StyleSheet.compose(
                GlobalStyles.CircleStyles(theme)['Circle'].style,
                { padding: 16 }
              ),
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
                    color: palettes.Brand.Surface,
                    fontFamily: 'Poppins_700Bold',
                    textTransform: 'uppercase',
                  }
                ),
                dimensions.width
              )}
            >
              {(props.fName ?? defaultProps.fName).slice(0, 1)}
              {(props.lName ?? defaultProps.lName).slice(0, 1)}
            </Text>
          </Circle>
          {/* content */}
          <View
            style={StyleSheet.applyWidth(
              {
                flexDirection: 'column',
                justifyContent: 'center',
                padding: 12,
              },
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
                    fontFamily: 'Poppins_600SemiBold',
                    fontSize: 18,
                    textTransform: 'capitalize',
                  }
                ),
                dimensions.width
              )}
            >
              {props.fName ?? defaultProps.fName}{' '}
              {props.lName ?? defaultProps.lName}
            </Text>
          </View>
        </View>
      </Surface>
    </View>
  );
};

export default withTheme(UserListComponentBlock);

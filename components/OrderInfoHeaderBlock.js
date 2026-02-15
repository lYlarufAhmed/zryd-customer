import React from 'react';
import { withTheme } from '@draftbit/ui';
import { Text, View } from 'react-native';
import * as GlobalStyles from '../GlobalStyles.js';
import palettes from '../themes/palettes';
import Breakpoints from '../utils/Breakpoints';
import * as StyleSheet from '../utils/StyleSheet';
import useWindowDimensions from '../utils/useWindowDimensions';

const defaultProps = {
  email: 'test@email.com',
  fname: 'First',
  lname: 'Last',
  location: null,
  order_id: 1234,
  phone_no: '123 4356',
};

const OrderInfoHeaderBlock = props => {
  const { theme } = props;
  const dimensions = useWindowDimensions();

  return (
    <View
      style={StyleSheet.applyWidth(
        { borderWidth: 1, padding: 8 },
        dimensions.width
      )}
    >
      {/* order id */}
      <View
        style={StyleSheet.applyWidth(
          { flexDirection: 'row', gap: 6 },
          dimensions.width
        )}
      >
        {/* title */}
        <Text
          accessible={true}
          selectable={false}
          {...GlobalStyles.TextStyles(theme)['Text'].props}
          style={StyleSheet.applyWidth(
            StyleSheet.compose(GlobalStyles.TextStyles(theme)['Text'].style, {
              fontFamily: 'Poppins_500Medium',
            }),
            dimensions.width
          )}
        >
          {'Order ID:'}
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
          {'#'}
          {props.order_id ?? defaultProps.order_id}
        </Text>
      </View>
      {/* Customer Name */}
      <View
        style={StyleSheet.applyWidth(
          { flexDirection: 'row', gap: 6 },
          dimensions.width
        )}
      >
        {/* title */}
        <Text
          accessible={true}
          selectable={false}
          {...GlobalStyles.TextStyles(theme)['Text'].props}
          style={StyleSheet.applyWidth(
            StyleSheet.compose(GlobalStyles.TextStyles(theme)['Text'].style, {
              fontFamily: 'Poppins_500Medium',
            }),
            dimensions.width
          )}
        >
          {'Customer Name: '}
        </Text>
        {/* names */}
        <Text
          accessible={true}
          selectable={false}
          {...GlobalStyles.TextStyles(theme)['Text'].props}
          style={StyleSheet.applyWidth(
            GlobalStyles.TextStyles(theme)['Text'].style,
            dimensions.width
          )}
        >
          {props.fname ?? defaultProps.fname}{' '}
          {props.lname ?? defaultProps.lname}
        </Text>
      </View>
      {/* Customer Email */}
      <View
        style={StyleSheet.applyWidth(
          { flexDirection: 'row', gap: 6 },
          dimensions.width
        )}
      >
        {/* title */}
        <Text
          accessible={true}
          selectable={false}
          {...GlobalStyles.TextStyles(theme)['Text'].props}
          style={StyleSheet.applyWidth(
            StyleSheet.compose(GlobalStyles.TextStyles(theme)['Text'].style, {
              fontFamily: 'Poppins_500Medium',
            }),
            dimensions.width
          )}
        >
          {'Email:'}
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
          {props.email ?? defaultProps.email}
        </Text>
      </View>
      {/* Customer Phone */}
      <View
        style={StyleSheet.applyWidth(
          { flexDirection: 'row', gap: 6 },
          dimensions.width
        )}
      >
        {/* Title */}
        <Text
          accessible={true}
          selectable={false}
          {...GlobalStyles.TextStyles(theme)['Text'].props}
          style={StyleSheet.applyWidth(
            StyleSheet.compose(GlobalStyles.TextStyles(theme)['Text'].style, {
              fontFamily: 'Poppins_500Medium',
            }),
            dimensions.width
          )}
        >
          {'Phone: '}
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
          {props.phone_no ?? defaultProps.phone_no}
        </Text>
      </View>
      {/* Location */}
      <>
        {!(props.location ?? defaultProps.location) ? null : (
          <View
            style={StyleSheet.applyWidth(
              { flexDirection: 'row', gap: 6 },
              dimensions.width
            )}
          >
            {/* Title */}
            <Text
              accessible={true}
              selectable={false}
              {...GlobalStyles.TextStyles(theme)['Text'].props}
              style={StyleSheet.applyWidth(
                StyleSheet.compose(
                  GlobalStyles.TextStyles(theme)['Text'].style,
                  { fontFamily: 'Poppins_500Medium' }
                ),
                dimensions.width
              )}
            >
              {'Location :'}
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
              {props.location ?? defaultProps.location}
            </Text>
          </View>
        )}
      </>
    </View>
  );
};

export default withTheme(OrderInfoHeaderBlock);

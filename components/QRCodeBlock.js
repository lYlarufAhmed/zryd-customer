import React from 'react';
import { withTheme } from '@draftbit/ui';
import { Image, Text, View } from 'react-native';
import * as GlobalStyles from '../GlobalStyles.js';
import * as GlobalVariables from '../config/GlobalVariableContext';
import generateQRCodeUrl from '../global-functions/generateQRCodeUrl';
import palettes from '../themes/palettes';
import Breakpoints from '../utils/Breakpoints';
import * as StyleSheet from '../utils/StyleSheet';
import imageSource from '../utils/imageSource';
import useWindowDimensions from '../utils/useWindowDimensions';

const QRCodeBlock = props => {
  const { theme } = props;
  const dimensions = useWindowDimensions();
  const Constants = GlobalVariables.useValues();
  const Variables = Constants;
  const [onGoingOrder, setOnGoingOrder] = React.useState({});

  return (
    <View
      style={StyleSheet.applyWidth(
        {
          alignItems: 'center',
          backgroundColor: theme.colors.background.brand,
          bottom: 0,
          justifyContent: 'center',
          left: 0,
          position: 'absolute',
          right: 0,
          top: 0,
        },
        dimensions.width
      )}
    >
      <Text
        accessible={true}
        selectable={false}
        {...GlobalStyles.TextStyles(theme)['Text'].props}
        style={StyleSheet.applyWidth(
          StyleSheet.compose(GlobalStyles.TextStyles(theme)['Text'].style, {
            fontFamily: 'Poppins_800ExtraBold',
            marginBottom: 12,
            marginLeft: 12,
            marginRight: 12,
            textAlign: 'center',
            textTransform: 'uppercase',
          }),
          dimensions.width
        )}
      >
        {'Pleaese Use The QR Code To Check-Out And Return The Scooters'}
      </Text>
      {/* QR code */}
      <Image
        {...GlobalStyles.ImageStyles(theme)['Image'].props}
        resizeMode={'contain'}
        source={imageSource(
          `${generateQRCodeUrl(
            JSON.stringify(onGoingOrder),
            Constants['QR_CODE_DIM'],
            Constants['QR_CODE_DIM']
          )}`
        )}
        style={StyleSheet.applyWidth(
          StyleSheet.compose(GlobalStyles.ImageStyles(theme)['Image'].style, {
            height: Constants['QR_CODE_DIM'],
            width: Constants['QR_CODE_DIM'],
          }),
          dimensions.width
        )}
      />
    </View>
  );
};

export default withTheme(QRCodeBlock);

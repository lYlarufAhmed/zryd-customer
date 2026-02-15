import palettes from '../themes/palettes';
import React, { useRef } from 'react';
// import {  View, Button } from "react-native";
import SignatureScreen from 'react-native-signature-canvas';
import * as GlobalStyles from '../GlobalStyles.js';
import * as GlobalVariables from '../config/GlobalVariableContext';
import { Button, IconButton } from '@draftbit/ui';
import * as StyleSheet from '../utils/StyleSheet';
import { View, useWindowDimensions, Text } from 'react-native';
import * as FileSystem from 'expo-file-system';
import * as ERYDXanoApi from '../apis/ERYDXanoApi.js';
import { Alert } from 'react-native';

const saveSig = signature => {
  /*
    This can be used to save the signature file in the local storage
    */
  const path = FileSystem.cacheDirectory + 'sign.png';
  FileSystem.writeAsStringAsync(
    path,
    signature.replace('data:image/png;base64,', ''),
    { encoding: FileSystem.EncodingType.Base64 }
  )
    .then(() => FileSystem.getInfoAsync(path))
    .then(console.log)
    .catch(console.error);
};
const Index = ({ theme, setSig }) => {
  const Constants = GlobalVariables.useValues();
  const dimensions = useWindowDimensions();
  const ref = useRef();
  const eRYDXanoUploadSignaturePOST = ERYDXanoApi.useUploadSignaturePOST();

  const handleOK = async signature => {
    console.log(signature.slice(-10));
    // saveSig(signature);
    // push to the db
    try {
      setSig(signature);
    } catch (e) {
      Alert.alert('Error saving image', e.message);
    }

    // Add navigate action here.
    // navigation.navigate()
  };

  const handleClear = () => {
    ref.current.clearSignature();
  };

  const handleConfirm = () => {
    console.log('end');
    ref.current.readSignature();
  };

  const style = `.m-signature-pad--footer {display: none; margin: 0px;}`;
  return (
    <>
      <View>
        {/* Signature pad */}
        <View
          style={StyleSheet.applyWidth(
            {
              borderColor: theme.colors.border.brand,
              borderWidth: 1,
              height: 220,
              marginTop: '2%',
            },
            dimensions.width
          )}
        >
          <SignatureScreen ref={ref} onOK={handleOK} webStyle={style} />
          <View
            style={{
              alignItems: 'center',
            }}
          >
            <Text>Please Sign here</Text>
          </View>
        </View>
        {/* Wrapper */}
        <View
          style={StyleSheet.applyWidth(
            {
              flexDirection: 'row',
              justifyContent: 'space-between',
              paddingTop: '5%',
            },
            dimensions.width
          )}
        >
          {/* CTA */}
          <Button
            style={StyleSheet.applyWidth(
              StyleSheet.compose(GlobalStyles.ButtonStyles(theme)['CTA'], {
                backgroundColor: 'rgba(0, 0, 0, 0)',
                borderColor: theme.colors.text.strong,
                borderRadius: 2,
                borderWidth: 1,
                color: theme.colors.text.strong,
                margin: 0,
                marginTop: 0,
                width: '45%',
              }),
              dimensions.width
            )}
            onPress={handleClear}
            title={'Clear'}
          />
          {/* Save */}
          <Button
            style={StyleSheet.applyWidth(
              StyleSheet.compose(GlobalStyles.ButtonStyles(theme)['CTA'], {
                borderRadius: 2,
                color: '#fff',
                backgroundColor: '#000',
                margin: 0,
                marginTop: 0,
                width: '45%',
              }),
              dimensions.width
            )}
            title={'Save'}
            onPress={handleConfirm}
          />
        </View>
      </View>
    </>
  );
};

const Onboarding = ({ theme, setSig, sig, isLoading }) => {
  const dimensions = useWindowDimensions();
  const ref = useRef();
  const Constants = GlobalVariables.useValues();

  const handleOK = async signature => {
    console.log(signature.slice(-10));
    // saveSig(signature);
    // push to the db
    try {
      setSig(signature);
    } catch (e) {
      Alert.alert('Error saving image', e.message);
    }

    // Add navigate action here.
    // navigation.navigate()
  };

  const handleClear = () => {
    ref.current.clearSignature();
  };

  const handleConfirm = () => {
    console.log('end');
    ref.current.readSignature();
  };

  const style = `.m-signature-pad--footer {display: none; margin: 0px;}`;
  return (
    <View>
      {/* Signature pad */}
      <View
        style={StyleSheet.applyWidth(
          {
            borderColor: theme.colors.border.brand,
            borderWidth: 1,
            height: 220,
            marginTop: '2%',
          },
          dimensions.width
        )}
      >
        <SignatureScreen ref={ref} onOK={handleOK} webStyle={style} />
        <View>
          <IconButton
            color={theme.colors.text.strong}
            icon={'Entypo/eraser'}
            size={32}
            onPress={handleClear}
          />
        </View>
      </View>
      {/* Wrapper */}
      <View
        style={StyleSheet.applyWidth(
          {
            flexDirection: 'row',
            justifyContent: 'space-between',
            paddingTop: '5%',
          },
          dimensions.width
        )}
      >
        {/* Save !sig && */}
        {
          <Button
            style={StyleSheet.applyWidth(
              StyleSheet.compose(GlobalStyles.ButtonStyles(theme)['CTA'], {
                borderRadius: 2,
                color: Constants['COLOR_CTA'],
                backgroundColor: theme.colors.text.strong,
                margin: 0,
                marginTop: 0,
                width: '100%',
              }),
              dimensions.width
            )}
            title={'I Agree'}
            onPress={handleConfirm}
            loading={isLoading}
          />
        }
      </View>
    </View>
  );
};

const General = ({ theme, handleOk }) => {
  const dimensions = useWindowDimensions();
  const ref = useRef();

  // const handleOK = async (signature) => {
  //     console.log(signature.slice(-10));
  //     // saveSig(signature);
  //     // push to the db
  //     try {
  //         setSig(signature)

  //     } catch (e) {
  //         Alert.alert("Error saving image", e.message)
  //     }

  //     // Add navigate action here.
  //     // navigation.navigate()
  // };

  const handleClear = () => {
    ref.current.clearSignature();
  };

  const handleConfirm = () => {
    console.log('end');
    ref.current.readSignature();
  };

  const style = `.m-signature-pad--footer {display: none; margin: 0px;}`;
  return (
    <>
      <View>
        {/* Signature pad */}
        <View
          style={StyleSheet.applyWidth(
            {
              borderColor: theme.colors.border.brand,
              borderWidth: 1,
              height: 220,
              marginTop: '2%',
            },
            dimensions.width
          )}
        >
          <SignatureScreen ref={ref} onOK={handleOK} webStyle={style} />
          <View
            style={{
              alignItems: 'center',
            }}
          >
            <Text>Please Sign here</Text>
          </View>
        </View>
        {/* Wrapper */}
        <View
          style={StyleSheet.applyWidth(
            {
              flexDirection: 'row',
              justifyContent: 'space-between',
              paddingTop: '5%',
            },
            dimensions.width
          )}
        >
          {/* CTA */}
          <Button
            style={StyleSheet.applyWidth(
              StyleSheet.compose(GlobalStyles.ButtonStyles(theme)['CTA'], {
                backgroundColor: 'rgba(0, 0, 0, 0)',
                borderColor: theme.colors.text.strong,
                borderRadius: 2,
                borderWidth: 1,
                color: theme.colors.text.strong,
                margin: 0,
                marginTop: 0,
                width: '45%',
              }),
              dimensions.width
            )}
            onPress={handleClear}
            title={'Clear'}
          />
          {/* Save */}
          <Button
            style={StyleSheet.applyWidth(
              StyleSheet.compose(GlobalStyles.ButtonStyles(theme)['CTA'], {
                borderRadius: 2,
                color: '#fff',
                backgroundColor: theme.colors.text.strong,
                margin: 0,
                marginTop: 0,
                width: '45%',
              }),
              dimensions.width
            )}
            title={'Save'}
            onPress={handleConfirm}
          />
        </View>
      </View>
    </>
  );
};

export { Index, Onboarding };

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    height: 250,
    padding: 10,
  },
  row: {
    display: 'flex',
    flexDirection: 'row',
    justifyContent: 'space-between',
    width: '100%',
    alignItems: 'center',
  },
});

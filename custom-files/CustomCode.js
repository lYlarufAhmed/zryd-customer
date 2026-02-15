import palettes from '../themes/palettes';
import React, { useState, useEffect } from 'react';
import { StyleSheet, View, Text, Alert } from 'react-native';
import { Camera } from 'expo-camera';

export function Scanner(props) {
  const [hasPermission, setHasPermission] = useState(null);
  // const [scanned, setScanned] = useState(false);
  const { theme, handler } = props;

  useEffect(() => {
    (async () => {
      const { status } = await Camera.requestCameraPermissionsAsync();
      setHasPermission(status === 'granted');
    })();
  }, []);

  useEffect(() => {
    onHandlePermission();
  }, []);

  // handle camera permission
  const onHandlePermission = async () => {
    const { status } = await Camera.requestCameraPermissionsAsync();
    setHasPermission(status === 'granted');
  };

  // handle scanning

  if (hasPermission === null) {
    return (
      <Text
        style={[styles.TextUh, { color: palettes.App.custom_rgb94_106_120 }]}
      >
        Requesting for camera permission
      </Text>
    );
  }
  if (hasPermission === false) {
    return (
      <Text
        style={[styles.TextUh, { color: palettes.App.custom_rgb94_106_120 }]}
      >
        No access to camera
      </Text>
    );
  }

  return (
    <View style={styles.container}>
      <View style={styles.barcodeBox}>
        <Camera
          // onBarCodeScanned={scanned ? undefined : handler}
          onBarCodeScanned={handler}
          // style={{ height: 375, width: 375 }}
          style={{ height: '100%', width: '100%' }}
        />
      </View>
    </View>
  );
}

// export function UpdatedScanner({ theme, handler }) {
//   const [hasPermission, setHasPermission] = useState(null);
//   const [scanned, setScanned] = useState(false);

//   useEffect(() => {
//     const getCameraPermissions = async () => {
//       const { status } = await Camera.requestCameraPermissionsAsync();
//       setHasPermission(status === "granted");
//     };

//     getCameraPermissions();
//   }, []);

//   const handleBarCodeScanned = ({ type, data }) => {
//     setScanned(true);
//     alert(`Bar code with type ${type} and data ${data} has been scanned!`);
//   };

//   if (hasPermission === null) {
//     return <Text>Requesting for camera permission</Text>;
//   }
//   if (hasPermission === false) {
//     return <Text>No access to camera</Text>;
//   }

//   return (
//     <View style={styles.container}>
//       <CameraView
//         onBarcodeScanned={scanned ? undefined : handler}
//         barcodeScannerSettings={{
//           barcodeTypes: ["qr", "pdf417"],
//         }}
//         style={StyleSheet.absoluteFillObject}
//       />
//     </View>
//   );
// }

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#FBFCFE',
    alignItems: 'center',
    justifyContent: 'center',
    flex: 1,
  },
  barcodeBox: {
    alignItems: 'center',
    justifyContent: 'center',
    height: 300,
    width: 300,
    overflow: 'hidden',
    borderRadius: 50,
    marginTop: 50,
  },
  TextUh: {
    fontFamily: 'Poppins_600SemiBold',
    textAlign: 'center',
    marginTop: 20,
  },
});

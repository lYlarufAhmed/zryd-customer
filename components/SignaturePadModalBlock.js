import React from 'react';
import { Button, IconButton, Surface, withTheme } from '@draftbit/ui';
import { View } from 'react-native';
import * as GlobalStyles from '../GlobalStyles.js';
import AgreementBlock from '../components/AgreementBlock';
import * as GlobalVariables from '../config/GlobalVariableContext';
import * as CustomCode from '../custom-files/CustomCode';
import * as SignatureCanvas from '../custom-files/SignatureCanvas';
import formatTS from '../global-functions/formatTS';
import palettes from '../themes/palettes';
import * as Utils from '../utils';
import Breakpoints from '../utils/Breakpoints';
import * as StyleSheet from '../utils/StyleSheet';
import useWindowDimensions from '../utils/useWindowDimensions';

const defaultProps = { setPassSigBase: '', setRiderSigBase: '' };

const SignaturePadModalBlock = props => {
  const { theme } = props;
  const dimensions = useWindowDimensions();
  const Constants = GlobalVariables.useValues();
  const Variables = Constants;
  const [fnameInput, setFnameInput] = React.useState('');
  const [guardianFName, setGuardianFName] = React.useState('');
  const [guardianLName, setGuardianLName] = React.useState('');
  const [lnameInput, setLnameInput] = React.useState('');
  const [onBehalf, setOnBehalf] = React.useState(false);
  const [showSigPad, setShowSigPad] = React.useState(false);
  const [signingRole, setSigningRole] = React.useState('');
  const [tempSigBase64, setTempSigBase64] = React.useState('');
  const handleSaveSig = sig => {
    try {
      // console.log('handling save sig', sig, signingRole)
      setShowSigPad(false);
      if (!sig) {
        return;
      }
      if (signingRole === 'rider') {
        setRiderSigBase(
          (() => {
            const e = sig;
            // console.log('rider signature', e);
            return e;
          })()
        );
      } else {
        setPassSigBase(sig);
      }

      setTempSigBase64('');
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <View
      {...GlobalStyles.ViewStyles(theme)['Custom Modal'].props}
      style={StyleSheet.applyWidth(
        GlobalStyles.ViewStyles(theme)['Custom Modal'].style,
        dimensions.width
      )}
    >
      {/* Modal Container */}
      <View
        {...GlobalStyles.ViewStyles(theme)['Modal Container'].props}
        style={StyleSheet.applyWidth(
          StyleSheet.compose(
            GlobalStyles.ViewStyles(theme)['Modal Container'].style,
            {
              alignItems: 'center',
              bottom: 0,
              flex: 0,
              justifyContent: 'center',
              left: 0,
              opacity: 0.75,
              position: 'absolute',
              right: 0,
              top: 0,
            }
          ),
          dimensions.width
        )}
      >
        <Button
          accessible={true}
          iconPosition={'left'}
          onPress={() => {
            try {
              setShowSigPad(false);
              if (!tempSigBase64) {
                return;
              }
              if (signingRole === 'rider') {
              } else {
              }

              setTempSigBase64('');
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
      {/* Surface 1 */}
      <Surface
        {...GlobalStyles.SurfaceStyles(theme)['Surface'].props}
        elevation={3}
        style={StyleSheet.applyWidth(
          StyleSheet.compose(
            GlobalStyles.SurfaceStyles(theme)['Surface'].style,
            { height: '100%' }
          ),
          dimensions.width
        )}
      >
        {/* View 2 */}
        <View
          style={StyleSheet.applyWidth(
            { height: '60%', overflow: 'hidden' },
            dimensions.width
          )}
        >
          {/* View 3 */}
          <View
            style={StyleSheet.applyWidth(
              { flexDirection: 'row', paddingLeft: 4, paddingTop: 4 },
              dimensions.width
            )}
          >
            <IconButton
              onPress={() => {
                try {
                  setShowSigPad(false);
                } catch (err) {
                  console.error(err);
                }
              }}
              color={theme.colors.text.strong}
              icon={'AntDesign/closecircleo'}
              size={24}
            />
          </View>
          <AgreementBlock
            forRent={true}
            fullName={fnameInput + ' ' + lnameInput}
            guardianFullName={guardianFName + ' ' + guardianLName}
            guardianSignDate={formatTS(new Date(), 'dd-MM-yyyy')}
            hasGuardian={onBehalf}
            signDate={formatTS(new Date(), 'dd-MM-yyyy')}
          />
        </View>

        <View
          style={StyleSheet.applyWidth(
            { paddingLeft: 12, paddingRight: 12 },
            dimensions.width
          )}
        >
          <Utils.CustomCodeErrorBoundary>
            <SignatureCanvas.Index theme={props.theme} setSig={handleSaveSig} />
          </Utils.CustomCodeErrorBoundary>
        </View>
      </Surface>
    </View>
  );
};

export default withTheme(SignaturePadModalBlock);

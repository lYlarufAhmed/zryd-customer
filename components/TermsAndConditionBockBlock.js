import React from 'react';
import {
  Button,
  Checkbox,
  Markdown,
  SimpleStyleScrollView,
  Surface,
  Touchable,
  withTheme,
} from '@draftbit/ui';
import { useIsFocused, useNavigation } from '@react-navigation/native';
import { ActivityIndicator, Text, View } from 'react-native';
import { Fetch } from 'react-request';
import * as GlobalStyles from '../GlobalStyles.js';
import * as ERYDXanoApi from '../apis/ERYDXanoApi.js';
import * as GlobalVariables from '../config/GlobalVariableContext';
import * as CustomCode from '../custom-files/CustomCode';
import * as SignatureCanvas from '../custom-files/SignatureCanvas';
import palettes from '../themes/palettes';
import * as Utils from '../utils';
import Breakpoints from '../utils/Breakpoints';
import * as StyleSheet from '../utils/StyleSheet';
import useWindowDimensions from '../utils/useWindowDimensions';

const defaultProps = { showSignaturePad: true };

const TermsAndConditionBockBlock = props => {
  const { theme } = props;
  const dimensions = useWindowDimensions();
  const navigation = useNavigation();
  const Constants = GlobalVariables.useValues();
  const Variables = Constants;
  const [checkboxValue, setCheckboxValue] = React.useState(false);
  const [errorMsg, setErrorMsg] = React.useState('');
  const [fnameInput, setFnameInput] = React.useState('');
  const [lnameInput, setLnameInput] = React.useState('');
  const [minorFName, setMinorFName] = React.useState('');
  const [minorLName, setMinorLName] = React.useState('');
  const [showSignaturePad, setShowSignaturePad] = React.useState(false);
  const [showingMore, setShowingMore] = React.useState(false);
  const [sigBase, setSigBase] = React.useState('');
  const [signingOnbehalf, setSigningOnbehalf] = React.useState(false);
  const [uploading, setUploading] = React.useState(false);
  const eRYDXanoUploadSignaturePOST = ERYDXanoApi.useUploadSignaturePOST();

  return (
    <View>
      {/* Main */}
      <View
        style={StyleSheet.applyWidth(
          {
            flex: 1,
            height: '100%',
            justifyContent: 'center',
            paddingTop: '2%',
          },
          dimensions.width
        )}
      >
        <SimpleStyleScrollView
          bounces={true}
          horizontal={false}
          keyboardShouldPersistTaps={'never'}
          nestedScrollEnabled={false}
          showsHorizontalScrollIndicator={true}
          showsVerticalScrollIndicator={true}
          style={StyleSheet.applyWidth({ flex: 1 }, dimensions.width)}
        >
          <ERYDXanoApi.FetchGetSignupWaiverGET>
            {({ loading, error, data, refetchGetSignupWaiver }) => {
              const fetchData = data?.json;
              if (loading) {
                return <ActivityIndicator />;
              }

              if (error || data?.status < 200 || data?.status >= 300) {
                return <ActivityIndicator />;
              }

              return (
                <>
                  <Markdown
                    style={StyleSheet.applyWidth(
                      { paddingLeft: '3%', paddingRight: '3%' },
                      dimensions.width
                    )}
                  >
                    {fetchData}
                  </Markdown>
                </>
              );
            }}
          </ERYDXanoApi.FetchGetSignupWaiverGET>
        </SimpleStyleScrollView>
      </View>
    </View>
  );
};

export default withTheme(TermsAndConditionBockBlock);

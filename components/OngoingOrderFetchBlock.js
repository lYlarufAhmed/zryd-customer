import React from 'react';
import { withTheme } from '@draftbit/ui';
import { useIsFocused, useNavigation } from '@react-navigation/native';
import { ActivityIndicator, Text, View } from 'react-native';
import { Fetch } from 'react-request';
import * as GlobalStyles from '../GlobalStyles.js';
import * as ERYDXanoApi from '../apis/ERYDXanoApi.js';
import * as GlobalVariables from '../config/GlobalVariableContext';
import palettes from '../themes/palettes';
import Breakpoints from '../utils/Breakpoints';
import * as StyleSheet from '../utils/StyleSheet';
import useWindowDimensions from '../utils/useWindowDimensions';

const OngoingOrderFetchBlock = props => {
  const { theme } = props;
  const dimensions = useWindowDimensions();
  const navigation = useNavigation();
  const Constants = GlobalVariables.useValues();
  const Variables = Constants;
  const setGlobalVariableValue = GlobalVariables.useSetValue();
  const [onGoingOrder, setOnGoingOrder] = React.useState({});

  return (
    <ERYDXanoApi.FetchGetOngoingOrderGET
      handlers={{
        on401: orderFetchData => {
          try {
            setGlobalVariableValue({
              key: 'ERYD_AUTH_TOKEN',
              value: null,
            });
            if (navigation.canGoBack()) {
              navigation.popToTop();
            }
            navigation.replace('LoginScreen');
          } catch (err) {
            console.error(err);
          }
        },
        onData: orderFetchData => {
          const handler = async () => {
            try {
              setOnGoingOrder(orderFetchData);
              if (orderFetchData?.id) {
              } else {
                if (onGoingOrder?.id) {
                  const link = (
                    await ERYDXanoApi.getOverdueChargePaymentLinkGET(
                      Constants,
                      { order_id: 67 }
                    )
                  )?.json;
                } else {
                }
              }
            } catch (err) {
              console.error(err);
            }
          };
          handler();
        },
      }}
      refetchInterval={60000}
    >
      {({ loading, error, data, refetchGetOngoingOrder }) => {
        const orderFetchData = data?.json;
        if (loading) {
          return <ActivityIndicator />;
        }

        if (error || data?.status < 200 || data?.status >= 300) {
          return <ActivityIndicator />;
        }

        return null;
      }}
    </ERYDXanoApi.FetchGetOngoingOrderGET>
  );
};

export default withTheme(OngoingOrderFetchBlock);

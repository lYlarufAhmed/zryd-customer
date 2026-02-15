import React, { useState, useEffect } from 'react';
import { View, TouchableWithoutFeedback } from 'react-native';
import * as Animatable from 'react-native-animatable';
import SideMenuBlock from '../components/Side2Block';
import * as GlobalVariableContext from '../config/GlobalVariableContext';

export function SideMenuView(props) {
  const variables = GlobalVariableContext.useValues();
  const setGlobalVariable = GlobalVariableContext.useSetValue();

  const hide = () => {
    setGlobalVariable({
      key: 'SIDE_MENU',
      value: false,
    });
  };

  const [shouldRender, setShouldRender] = useState(variables.SIDE_MENU);

  useEffect(() => {
    if (variables.SIDE_MENU) {
      setShouldRender(true);
    } else {
      setTimeout(() => {
        setShouldRender(false);
      }, 50); // set this to the duration of your animation
    }
  }, [variables.SIDE_MENU]);

  if (!shouldRender) return null;

  return (
    <>
      <View
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          zIndex: 998,
        }}
      >
        <TouchableWithoutFeedback onPress={hide}>
          <View style={{ flex: 1 }} />
        </TouchableWithoutFeedback>
      </View>

      <Animatable.View
        animation={variables.SIDE_MENU ? 'fadeInRight' : 'fadeOutRight'}
        style={{
          position: 'absolute',
          top: 0,
          right: 0,
          height: '100%',
          width: '100%',
          zIndex: 999,
          backgroundColor: 'transparant',
        }}
      >
        <View style={{ flex: 1 }}>
          <SideMenuBlock {...props} />
        </View>
      </Animatable.View>
    </>
  );
}

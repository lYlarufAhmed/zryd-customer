// This import is required if you are defining react components in this module.
import React from 'react';

import FlashMessage from 'react-native-flash-message';

import Constants from 'expo-constants';
export const Index = () => (
  <FlashMessage position="top" statusBarHeight={Constants.statusBarHeight} />
);

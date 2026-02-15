const handleRedirect = async navigation => {
  const response = (await ERYDXanoApi.authMeGET(Constants))?.json;
  const profile = response?.profile;
  if (
    (() => {
      const e = isOnboardingRequired(profile);
      // console.log(e);
      return e;
    })()
  ) {
    navigation.navigate('CustomerOnboardingProfileScreen');
  } else {
    navigation.navigate('BottomTabNavigator', {
      screen: 'CustomerHome',
      params: { screen: 'CustomerHomeScreen' },
    });
  }
};

export default handleRedirect;

const getAuthUserFullName = Variables => {
  return `${Variables.ONBOARDING_USER?.profile?.first_name} ${Variables.ONBOARDING_USER?.profile?.last_name}`;
};

export default getAuthUserFullName;

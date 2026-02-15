import React from "react";
import {
  Button,
  Checkbox,
  DatePicker,
  IconButton,
  Markdown,
  Picker,
  RadioButtonGroup,
  RadioButtonRow,
  ScreenContainer,
  SimpleStyleKeyboardAwareScrollView,
  SimpleStyleScrollView,
  TextInput,
  withTheme,
} from "@draftbit/ui";
import { useIsFocused } from "@react-navigation/native";
import { ActivityIndicator, Modal, StatusBar, Text, View } from "react-native";
import { Fetch } from "react-request";
import * as GlobalStyles from "../GlobalStyles.js";
import * as ERYDXanoApi from "../apis/ERYDXanoApi.js";
import LogoBlock from "../components/LogoBlock";
import * as GlobalVariables from "../config/GlobalVariableContext";
import * as CustomCode from "../custom-files/CustomCode";
import * as SignatureCanvas from "../custom-files/SignatureCanvas";
import formatPhoneNumberAYG from "../global-functions/formatPhoneNumberAYG";
import formatTS from "../global-functions/formatTS";
import getNationalNumber from "../global-functions/getNationalNumber";
import showBasicFlashMessage from "../global-functions/showBasicFlashMessage";
import palettes from "../themes/palettes";
import * as Utils from "../utils";
import Breakpoints from "../utils/Breakpoints";
import * as StyleSheet from "../utils/StyleSheet";
import parseBoolean from "../utils/parseBoolean";
import useWindowDimensions from "../utils/useWindowDimensions";

const CustomerOnboardingProfileScreen = (props) => {
  const { theme, navigation } = props;
  const dimensions = useWindowDimensions();
  const Constants = GlobalVariables.useValues();
  const Variables = Constants;
  const setGlobalVariableValue = GlobalVariables.useSetValue();
  const [address, setAddress] = React.useState("");
  const [cellPhone, setCellPhone] = React.useState("");
  const [checkboxValue, setCheckboxValue] = React.useState(false);
  const [dob, setDob] = React.useState(null);
  const [email, setEmail] = React.useState("");
  const [errMsg, setErrMsg] = React.useState("");
  const [errorMessage, setErrorMessage] = React.useState("");
  const [errorMsg, setErrorMsg] = React.useState("");
  const [fName, setFName] = React.useState("");
  const [first_name, setFirst_name] = React.useState("");
  const [gender, setGender] = React.useState("male");
  const [genderOptions, setGenderOptions] = React.useState([
    { label: "Female", value: "female" },
    { label: "Male", value: "male" },
    { label: "Prefer Not To Say", value: "prefer_not_to_say" },
    { label: "Other", value: "other" },
  ]);
  const [lName, setLName] = React.useState("");
  const [last_name, setLast_name] = React.useState("");
  const [password, setPassword] = React.useState("");
  const [phone, setPhone] = React.useState("");
  const [role, setRole] = React.useState("");
  const [roleTitle, setRoleTitle] = React.useState("");
  const [showPassword, setShowPassword] = React.useState(false);
  const [show_sig_pad, setShow_sig_pad] = React.useState(false);
  const [sigBase, setSigBase] = React.useState("");
  const [submitting, setSubmitting] = React.useState(false);
  const [textInputValue, setTextInputValue] = React.useState("");
  const isOnboardingRequired = (profile) => {
    // console.log(profile, !(profile?.onboarded &&
    //     profile?.verification_status == 'Approved' &&
    //     profile?.signature?.url && profile.square_customer_id))
    return !(
      profile?.onboarded &&
      profile?.verification_status == "Approved" &&
      profile?.signature?.url &&
      profile?.square_customer_id
    );
  };

  const validateInput = () => {
    const expr =
      /^([\w-\.]+)@(([[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.)|(([\w-]+\.)+))([a-zA-Z]{2,4}|[0-9]{1,3})$/;
    const passwordRgx =
      /^(?=.*[0-9])(?=.*[a-z])(?=.*[A-Z])(?=.*\W)(?!.* ).{8,16}$/;

    if (email.length < 1) {
      setErrorMessage("Email cannot be empty");
      return false;
    }

    if (!expr.test(email)) {
      setErrorMessage("Please enter a valid email");
      return false;
    }

    if (phone.length != 14) {
      setErrorMessage("Please provide a valid phone number");
      return false; // is invalid
    }

    if (password.length < 1) {
      setErrorMessage("Password cannot be empty");
      return false;
    }

    if (!passwordRgx.test(password)) {
      setErrorMessage(
        "Password must be at least 8 characters long, contain at least one uppercase letter, and one number."
      );
      return false;
    }

    return true; // is valid form
  };
  const eRYDXanoOnboardCustomerPUT = ERYDXanoApi.useOnboardCustomerPUT();
  const eRYDXanoNewVerifiedUserCreationPOST =
    ERYDXanoApi.useNewVerifiedUserCreationPOST();
  const isFocused = useIsFocused();
  React.useEffect(() => {
    try {
      if (!isFocused) {
        return;
      }

      const entry = StatusBar.pushStackEntry?.({ barStyle: "light-content" });
      return () => StatusBar.popStackEntry?.(entry);
    } catch (err) {
      console.error(err);
    }
  }, [isFocused]);
  const phoneField4r8zUDm3Ref = React.useRef();
  const passwordFieldSK5p8yU7Ref = React.useRef();

  return (
    <ScreenContainer hasSafeArea={false} scrollable={false}>
      <>
        {!Constants["ONGOING_SESSION"] ? null : (
          <ERYDXanoApi.FetchGetVeriffPersonDataGET
            handlers={{
              on2xx: (fetchData) => {
                try {
                  setFName(fetchData?.json?.firstName);
                  setLName(fetchData?.json?.lastName);
                  setDob(fetchData?.json?.dateOfBirth);
                  setGender(
                    fetchData?.json?.gender === "M"
                      ? "male"
                      : fetchData?.json?.gender === "F"
                      ? "female"
                      : "prefer_not_to_say"
                  );
                } catch (err) {
                  console.error(err);
                }
              },
              on401: (fetchData) => {
                try {
                  console.log("in 401", fetchData);
                  setGlobalVariableValue({
                    key: "ZRYD_AUTH_TOKEN",
                    value: null,
                  });
                  navigation.navigate("LoginScreen");
                } catch (err) {
                  console.error(err);
                }
              },
              on4xx: (fetchData) => {
                try {
                  console.log("on 4xx ", fetchData);
                  setGlobalVariableValue({
                    key: "ZRYD_AUTH_TOKEN",
                    value: null,
                  });
                  if (navigation.canGoBack()) {
                    navigation.popToTop();
                  }
                  navigation.replace("LoginScreen");
                } catch (err) {
                  console.error(err);
                }
              },
              onData: (fetchData) => {
                try {
                  /* hidden 'Set Variable' action */
                  /* hidden 'If/Else' action */
                } catch (err) {
                  console.error(err);
                }
              },
            }}
            session_id={Constants["ONGOING_SESSION"]?.verification?.id}
          >
            {({ loading, error, data, refetchGetVeriffPersonData }) => {
              const fetchData = data?.json;
              if (loading) {
                return <ActivityIndicator />;
              }

              if (error || data?.status < 200 || data?.status >= 300) {
                return <ActivityIndicator />;
              }

              return (
                <>
                  <SimpleStyleKeyboardAwareScrollView
                    enableResetScrollToCoords={false}
                    showsVerticalScrollIndicator={true}
                    enableAutomaticScroll={true}
                    enableOnAndroid={true}
                    keyboardShouldPersistTaps={"always"}
                    style={StyleSheet.applyWidth({ flex: 1 }, dimensions.width)}
                    viewIsInsideTabBar={true}
                  >
                    {/* Top View */}
                    <View
                      style={StyleSheet.applyWidth(
                        {
                          alignItems: "stretch",
                          margin: 20,
                          marginTop: 10,
                          paddingTop: 25,
                        },
                        dimensions.width
                      )}
                    >
                      <LogoBlock />
                      {/* Heading */}
                      <Text
                        accessible={true}
                        selectable={false}
                        {...GlobalStyles.TextStyles(theme)[
                          "Onboarding_Screen_Headers"
                        ].props}
                        style={StyleSheet.applyWidth(
                          StyleSheet.compose(
                            GlobalStyles.TextStyles(theme)[
                              "Onboarding_Screen_Headers"
                            ].style,
                            {
                              color: Constants["COLOR_LABELS"],
                              fontSize: 20,
                              textTransform: "capitalize",
                            }
                          ),
                          dimensions.width
                        )}
                      >
                        {"We have verified & pre-filled your information."}
                      </Text>
                      {/* Full Name */}
                      <View
                        style={StyleSheet.applyWidth(
                          {
                            flexDirection: "row",
                            gap: 12,
                            justifyContent: "space-between",
                          },
                          dimensions.width
                        )}
                      >
                        {/* First Name */}
                        <View
                          {...GlobalStyles.ViewStyles(theme)["Form_Field_View"]
                            .props}
                          style={StyleSheet.applyWidth(
                            StyleSheet.compose(
                              GlobalStyles.ViewStyles(theme)["Form_Field_View"]
                                .style,
                              { flex: 1, marginTop: 0 }
                            ),
                            dimensions.width
                          )}
                        >
                          <Text
                            accessible={true}
                            selectable={false}
                            {...GlobalStyles.TextStyles(theme)["form_Labels"]
                              .props}
                            adjustsFontSizeToFit={false}
                            style={StyleSheet.applyWidth(
                              StyleSheet.compose(
                                GlobalStyles.TextStyles(theme)["form_Labels"]
                                  .style,
                                { textTransform: "uppercase" }
                              ),
                              dimensions.width
                            )}
                          >
                            {"First Name"}
                          </Text>
                          <>
                            {fetchData?.firstName ? null : (
                              <TextInput
                                autoCorrect={true}
                                changeTextDelay={500}
                                onChangeText={(newTextInputValue) => {
                                  const textInputValue = newTextInputValue;
                                  try {
                                    setFName(newTextInputValue);
                                    setErrorMessage("");
                                  } catch (err) {
                                    console.error(err);
                                  }
                                }}
                                webShowOutline={true}
                                {...GlobalStyles.TextInputStyles(theme)[
                                  "form_Inputs"
                                ].props}
                                autoCapitalize={"words"}
                                autoComplete={"name"}
                                placeholder={"Enter first name..."}
                                placeholderTextColor={theme.colors.text.light}
                                style={StyleSheet.applyWidth(
                                  StyleSheet.compose(
                                    GlobalStyles.TextInputStyles(theme)[
                                      "form_Inputs"
                                    ].style,
                                    {
                                      backgroundColor: fetchData?.firstName
                                        ? palettes.Brand.Divider
                                        : undefined,
                                      width: "100%",
                                    }
                                  ),
                                  dimensions.width
                                )}
                                value={fName}
                              />
                            )}
                          </>
                          <>
                            {!fetchData?.firstName ? null : (
                              <Picker
                                autoDismissKeyboard={true}
                                dropDownBackgroundColor={
                                  theme.colors.background.brand
                                }
                                dropDownBorderColor={theme.colors.border.brand}
                                dropDownBorderRadius={8}
                                dropDownBorderWidth={1}
                                dropDownTextColor={theme.colors.text.strong}
                                iconSize={24}
                                leftIconMode={"inset"}
                                mode={"native"}
                                selectedIconColor={theme.colors.text.strong}
                                selectedIconName={"Feather/check"}
                                selectedIconSize={20}
                                type={"solid"}
                                disabled={true}
                                placeholder={fName ?? ""}
                                placeholderTextColor={theme.colors.text.medium}
                                style={StyleSheet.applyWidth(
                                  {
                                    fontSize: 14,
                                    marginTop: 10,
                                    paddingBottom: 6,
                                    paddingTop: 6,
                                    width: "100%",
                                  },
                                  dimensions.width
                                )}
                              />
                            )}
                          </>
                        </View>
                        {/* Last Name */}
                        <View
                          {...GlobalStyles.ViewStyles(theme)["Form_Field_View"]
                            .props}
                          style={StyleSheet.applyWidth(
                            StyleSheet.compose(
                              GlobalStyles.ViewStyles(theme)["Form_Field_View"]
                                .style,
                              { flex: 1, marginTop: 0 }
                            ),
                            dimensions.width
                          )}
                        >
                          <Text
                            accessible={true}
                            selectable={false}
                            {...GlobalStyles.TextStyles(theme)["form_Labels"]
                              .props}
                            style={StyleSheet.applyWidth(
                              StyleSheet.compose(
                                GlobalStyles.TextStyles(theme)["form_Labels"]
                                  .style,
                                { textTransform: "uppercase" }
                              ),
                              dimensions.width
                            )}
                          >
                            {"Last Name"}
                          </Text>
                          <>
                            {fetchData?.lastName ? null : (
                              <TextInput
                                autoCorrect={true}
                                changeTextDelay={500}
                                onChangeText={(newTextInputValue) => {
                                  try {
                                    setLName(newTextInputValue);
                                    setErrorMessage("");
                                  } catch (err) {
                                    console.error(err);
                                  }
                                }}
                                webShowOutline={true}
                                {...GlobalStyles.TextInputStyles(theme)[
                                  "form_Inputs"
                                ].props}
                                autoCapitalize={"words"}
                                autoComplete={"name"}
                                disabled={fetchData?.lastName ? true : false}
                                editable={!fetchData?.lastName ? false : true}
                                placeholder={"Enter last name.."}
                                placeholderTextColor={theme.colors.text.light}
                                style={StyleSheet.applyWidth(
                                  StyleSheet.compose(
                                    GlobalStyles.TextInputStyles(theme)[
                                      "form_Inputs"
                                    ].style,
                                    { width: "100%" }
                                  ),
                                  dimensions.width
                                )}
                                value={lName}
                              />
                            )}
                          </>
                          <>
                            {!fetchData?.lastName ? null : (
                              <Picker
                                autoDismissKeyboard={true}
                                dropDownBackgroundColor={
                                  theme.colors.background.brand
                                }
                                dropDownBorderColor={theme.colors.border.brand}
                                dropDownBorderRadius={8}
                                dropDownBorderWidth={1}
                                dropDownTextColor={theme.colors.text.strong}
                                iconSize={24}
                                leftIconMode={"inset"}
                                mode={"native"}
                                selectedIconColor={theme.colors.text.strong}
                                selectedIconName={"Feather/check"}
                                selectedIconSize={20}
                                type={"solid"}
                                disabled={true}
                                placeholder={lName}
                                placeholderTextColor={theme.colors.text.medium}
                                style={StyleSheet.applyWidth(
                                  {
                                    fontSize: 14,
                                    marginTop: 10,
                                    paddingBottom: 6,
                                    paddingTop: 6,
                                  },
                                  dimensions.width
                                )}
                              />
                            )}
                          </>
                        </View>
                      </View>
                      {/* DOB & Gender */}
                      <View
                        style={StyleSheet.applyWidth(
                          {
                            flexDirection: "row",
                            gap: 12,
                            justifyContent: "space-between",
                          },
                          dimensions.width
                        )}
                      >
                        {/* DOB */}
                        <View
                          {...GlobalStyles.ViewStyles(theme)["Form_Field_View"]
                            .props}
                          style={StyleSheet.applyWidth(
                            StyleSheet.compose(
                              GlobalStyles.ViewStyles(theme)["Form_Field_View"]
                                .style,
                              { flex: 1, marginTop: 0 }
                            ),
                            dimensions.width
                          )}
                        >
                          <Text
                            accessible={true}
                            selectable={false}
                            {...GlobalStyles.TextStyles(theme)["form_Labels"]
                              .props}
                            style={StyleSheet.applyWidth(
                              StyleSheet.compose(
                                GlobalStyles.TextStyles(theme)["form_Labels"]
                                  .style,
                                { textTransform: "uppercase" }
                              ),
                              dimensions.width
                            )}
                          >
                            {"DOB"}
                          </Text>

                          <View>
                            <DatePicker
                              autoDismissKeyboard={true}
                              hideLabel={false}
                              inline={false}
                              leftIconMode={"inset"}
                              mode={"date"}
                              onDateChange={(newDatePickerValue) => {
                                try {
                                  setDob(newDatePickerValue);
                                } catch (err) {
                                  console.error(err);
                                }
                              }}
                              type={"solid"}
                              date={dob}
                              disabled={fetchData?.dateOfBirth ? true:false}
                              label={""}
                              maximumDate={new Date()}
                              style={StyleSheet.applyWidth(
                                {
                                  borderColor: theme.colors.text.light,
                                  paddingTop: 6,
                                },
                                dimensions.width
                              )}
                            />
                          </View>
                        </View>
                        {/* Gender */}
                        <View
                          {...GlobalStyles.ViewStyles(theme)["Form_Field_View"]
                            .props}
                          style={StyleSheet.applyWidth(
                            StyleSheet.compose(
                              GlobalStyles.ViewStyles(theme)["Form_Field_View"]
                                .style,
                              { flex: 1, marginTop: 0 }
                            ),
                            dimensions.width
                          )}
                        >
                          <Text
                            accessible={true}
                            selectable={false}
                            {...GlobalStyles.TextStyles(theme)["form_Labels"]
                              .props}
                            style={StyleSheet.applyWidth(
                              StyleSheet.compose(
                                GlobalStyles.TextStyles(theme)["form_Labels"]
                                  .style,
                                { textTransform: "uppercase" }
                              ),
                              dimensions.width
                            )}
                          >
                            {"Gender"}
                          </Text>

                          <View>
                            <Picker
                              autoDismissKeyboard={true}
                              dropDownBackgroundColor={
                                theme.colors.background.brand
                              }
                              dropDownBorderColor={theme.colors.border.brand}
                              dropDownBorderRadius={8}
                              dropDownBorderWidth={1}
                              dropDownTextColor={theme.colors.text.strong}
                              iconSize={24}
                              leftIconMode={"inset"}
                              mode={"native"}
                              onValueChange={(newPickerValue) => {
                                try {
                                  setGender(newPickerValue);
                                } catch (err) {
                                  console.error(err);
                                }
                              }}
                              placeholder={"Select an option"}
                              selectedIconColor={theme.colors.text.strong}
                              selectedIconName={"Feather/check"}
                              selectedIconSize={20}
                              type={"solid"}
                              disabled={fetchData?.gender ? true:false}
                              options={genderOptions}
                              style={StyleSheet.applyWidth(
                                { paddingBottom: 6, paddingTop: 6 },
                                dimensions.width
                              )}
                              value={gender}
                            />
                          </View>
                        </View>
                      </View>
                      {/* Email */}
                      <View
                        {...GlobalStyles.ViewStyles(theme)["Form_Field_View"]
                          .props}
                        style={StyleSheet.applyWidth(
                          StyleSheet.compose(
                            GlobalStyles.ViewStyles(theme)["Form_Field_View"]
                              .style,
                            { marginTop: 0 }
                          ),
                          dimensions.width
                        )}
                      >
                        <Text
                          accessible={true}
                          selectable={false}
                          {...GlobalStyles.TextStyles(theme)["form_Labels"]
                            .props}
                          style={StyleSheet.applyWidth(
                            StyleSheet.compose(
                              GlobalStyles.TextStyles(theme)["form_Labels"]
                                .style,
                              { textTransform: "uppercase" }
                            ),
                            dimensions.width
                          )}
                        >
                          {"Email"}
                        </Text>
                        {/* Email Field */}
                        <TextInput
                          autoCapitalize={"none"}
                          changeTextDelay={500}
                          onChangeText={(newEmailFieldValue) => {
                            try {
                              setEmail(newEmailFieldValue);
                              setErrorMessage("");
                            } catch (err) {
                              console.error(err);
                            }
                          }}
                          onSubmitEditing={() => {
                            try {
                              if (email) {
                                phoneField4r8zUDm3Ref.current.focus();
                              }
                            } catch (err) {
                              console.error(err);
                            }
                          }}
                          webShowOutline={true}
                          {...GlobalStyles.TextInputStyles(theme)["form_Inputs"]
                            .props}
                          autoComplete={"email"}
                          autoCorrect={false}
                          keyboardType={"email-address"}
                          placeholder={"example@domain.com"}
                          placeholderTextColor={theme.colors.text.light}
                          returnKeyType={"next"}
                          spellcheck={true}
                          style={StyleSheet.applyWidth(
                            GlobalStyles.TextInputStyles(theme)["form_Inputs"]
                              .style,
                            dimensions.width
                          )}
                          value={email}
                        />
                      </View>
                      {/* Phone */}
                      <View
                        {...GlobalStyles.ViewStyles(theme)["Form_Field_View"]
                          .props}
                        style={StyleSheet.applyWidth(
                          StyleSheet.compose(
                            GlobalStyles.ViewStyles(theme)["Form_Field_View"]
                              .style,
                            { marginTop: 0 }
                          ),
                          dimensions.width
                        )}
                      >
                        <Text
                          accessible={true}
                          selectable={false}
                          {...GlobalStyles.TextStyles(theme)["form_Labels"]
                            .props}
                          style={StyleSheet.applyWidth(
                            GlobalStyles.TextStyles(theme)["form_Labels"].style,
                            dimensions.width
                          )}
                        >
                          {"Phone"}
                        </Text>
                        {/* Phone Field */}
                        <TextInput
                          autoCapitalize={"none"}
                          changeTextDelay={500}
                          onChangeText={(newPhoneFieldValue) => {
                            try {
                              setPhone(
                                formatPhoneNumberAYG(newPhoneFieldValue)
                              );
                              setErrorMessage("");
                            } catch (err) {
                              console.error(err);
                            }
                          }}
                          onSubmitEditing={() => {
                            try {
                              if (phone) {
                                passwordFieldSK5p8yU7Ref.current.focus();
                              }
                            } catch (err) {
                              console.error(err);
                            }
                          }}
                          webShowOutline={true}
                          {...GlobalStyles.TextInputStyles(theme)["form_Inputs"]
                            .props}
                          autoComplete={"tel"}
                          autoCorrect={false}
                          keyboardType={"phone-pad"}
                          maxLength={17}
                          placeholder={"(555) 555-1234"}
                          placeholderTextColor={theme.colors.text.light}
                          ref={phoneField4r8zUDm3Ref}
                          spellcheck={true}
                          style={StyleSheet.applyWidth(
                            GlobalStyles.TextInputStyles(theme)["form_Inputs"]
                              .style,
                            dimensions.width
                          )}
                          textContentType={"telephoneNumber"}
                          value={phone}
                        />
                      </View>
                      {/* Password */}
                      <View
                        {...GlobalStyles.ViewStyles(theme)["Form_Field_View"]
                          .props}
                        style={StyleSheet.applyWidth(
                          StyleSheet.compose(
                            GlobalStyles.ViewStyles(theme)["Form_Field_View"]
                              .style,
                            { marginTop: 0 }
                          ),
                          dimensions.width
                        )}
                      >
                        <Text
                          accessible={true}
                          selectable={false}
                          {...GlobalStyles.TextStyles(theme)["form_Labels"]
                            .props}
                          style={StyleSheet.applyWidth(
                            StyleSheet.compose(
                              GlobalStyles.TextStyles(theme)["form_Labels"]
                                .style,
                              { textTransform: "uppercase" }
                            ),
                            dimensions.width
                          )}
                        >
                          {"Password"}
                        </Text>
                        {/* Password field */}
                        <TextInput
                          autoCapitalize={"none"}
                          changeTextDelay={500}
                          onChangeText={(newPasswordFieldValue) => {
                            try {
                              setPassword(newPasswordFieldValue);
                              setErrorMessage("");
                            } catch (err) {
                              console.error(err);
                            }
                          }}
                          webShowOutline={true}
                          {...GlobalStyles.TextInputStyles(theme)["form_Inputs"]
                            .props}
                          autoCorrect={false}
                          placeholder={"Enter password..."}
                          placeholderTextColor={theme.colors.text.light}
                          ref={passwordFieldSK5p8yU7Ref}
                          returnKeyType={"done"}
                          secureTextEntry={!showPassword}
                          style={StyleSheet.applyWidth(
                            GlobalStyles.TextInputStyles(theme)["form_Inputs"]
                              .style,
                            dimensions.width
                          )}
                          value={password}
                        />
                        <IconButton
                          onPress={() => {
                            try {
                              setShowPassword(!showPassword);
                            } catch (err) {
                              console.error(err);
                            }
                          }}
                          color={theme.colors.text.strong}
                          icon={
                            showPassword ? "Entypo/eye-with-line" : "Entypo/eye"
                          }
                          size={20}
                          style={StyleSheet.applyWidth(
                            { position: "absolute", right: 12, top: 55 },
                            dimensions.width
                          )}
                        />
                      </View>

                      <View
                        style={StyleSheet.applyWidth(
                          { justifyContent: "center" },
                          dimensions.width
                        )}
                      >
                        {/* error */}
                        <Text
                          accessible={true}
                          selectable={false}
                          {...GlobalStyles.TextStyles(theme)["Text"].props}
                          style={StyleSheet.applyWidth(
                            StyleSheet.compose(
                              GlobalStyles.TextStyles(theme)["Text"].style,
                              { color: theme.colors.background.danger }
                            ),
                            dimensions.width
                          )}
                        >
                          {errorMessage}
                        </Text>
                      </View>
                    </View>
                    {/* CTAs */}
                    <View
                      style={StyleSheet.applyWidth(
                        { gap: 12, justifyContent: "flex-end" },
                        dimensions.width
                      )}
                    >
                      {/* Continue */}
                      <Button
                        accessible={true}
                        iconPosition={"left"}
                        onPress={() => {
                          try {
                            if (!validateInput()) {
                              return;
                            }
                            setShow_sig_pad(true);
                            /* hidden 'Set Variable' action */
                            /* hidden 'API Request' action */
                            /* hidden 'Set Variable' action */
                            /* hidden 'Log to Console' action */
                            /* hidden 'Set Variable' action */
                            /* hidden 'Conditional Stop' action */
                            /* hidden 'Navigate' action */
                            /* hidden 'If/Else' action */
                          } catch (err) {
                            console.error(err);
                          }
                        }}
                        {...GlobalStyles.ButtonStyles(theme)["CTA"].props}
                        loading={submitting}
                        style={StyleSheet.applyWidth(
                          StyleSheet.compose(
                            GlobalStyles.ButtonStyles(theme)["CTA"].style,
                            { color: Constants["COLOR_CTA"], marginTop: 6 }
                          ),
                          dimensions.width
                        )}
                        title={"Proceed"}
                      />
                      {/* Cancel */}
                      <Button
                        accessible={true}
                        iconPosition={"left"}
                        onPress={() => {
                          try {
                            setGlobalVariableValue({
                              key: "ZRYD_AUTH_TOKEN",
                              value: null,
                            });
                            setGlobalVariableValue({
                              key: "ZRYD_AUTH_ROLE",
                              value: null,
                            });
                            setGlobalVariableValue({
                              key: "ZRYD_AUTH_USER_UUID",
                              value: null,
                            });
                            /* hidden 'Set Variable' action */
                            if (navigation.canGoBack()) {
                              navigation.popToTop();
                            }
                            navigation.replace("WelcomeScreen");
                          } catch (err) {
                            console.error(err);
                          }
                        }}
                        {...GlobalStyles.ButtonStyles(theme)["CTA"].props}
                        style={StyleSheet.applyWidth(
                          StyleSheet.compose(
                            GlobalStyles.ButtonStyles(theme)["CTA"].style,
                            { marginTop: 0 }
                          ),
                          dimensions.width
                        )}
                        title={"Cancel"}
                      />
                    </View>
                  </SimpleStyleKeyboardAwareScrollView>
                </>
              );
            }}
          </ERYDXanoApi.FetchGetVeriffPersonDataGET>
        )}
      </>
      {/* Modal Waiver */}
      <Modal
        supportedOrientations={["portrait", "landscape"]}
        transparent={false}
        animationType={"fade"}
        presentationStyle={"fullScreen"}
        visible={show_sig_pad}
      >
        {/* Main */}
        <View
          style={StyleSheet.applyWidth(
            { flex: 1, justifyContent: "center", paddingTop: "7%" },
            dimensions.width
          )}
        >
          {/* Close */}
          <View
            style={StyleSheet.applyWidth(
              {
                alignItems: "flex-end",
                paddingLeft: 12,
                paddingRight: 12,
                paddingTop: 12,
              },
              dimensions.width
            )}
          >
            <IconButton
              onPress={() => {
                try {
                  setShow_sig_pad(false);
                } catch (err) {
                  console.error(err);
                }
              }}
              size={32}
              color={theme.colors.text.strong}
              icon={"AntDesign/closecircle"}
            />
          </View>

          <SimpleStyleScrollView
            bounces={true}
            horizontal={false}
            keyboardShouldPersistTaps={"never"}
            nestedScrollEnabled={false}
            showsHorizontalScrollIndicator={true}
            showsVerticalScrollIndicator={true}
            style={StyleSheet.applyWidth({ flex: 1 }, dimensions.width)}
          >
            <ERYDXanoApi.FetchGetWaiverForUnauthUserGET
              first_name={fName}
              handlers={{
                onData: (fetchData) => {
                  try {
                    console.log(fetchData, "fetch data");
                  } catch (err) {
                    console.error(err);
                  }
                },
              }}
              last_name={lName}
            >
              {({ loading, error, data, refetchGetWaiverForUnauthUser }) => {
                const fetchData = data?.json;
                if (loading) {
                  return <ActivityIndicator />;
                }

                if (error || data?.status < 200 || data?.status >= 300) {
                  return <ActivityIndicator />;
                }

                return (
                  <Markdown
                    style={StyleSheet.applyWidth(
                      { paddingLeft: "3%", paddingRight: "3%" },
                      dimensions.width
                    )}
                  >
                    {fetchData}
                  </Markdown>
                );
              }}
            </ERYDXanoApi.FetchGetWaiverForUnauthUserGET>
          </SimpleStyleScrollView>
          {/* View 3 */}
          <View
            style={StyleSheet.applyWidth(
              { paddingBottom: "5%", paddingLeft: "3%", paddingTop: "5%" },
              dimensions.width
            )}
          >
            {/* View 2 */}
            <View
              style={StyleSheet.applyWidth(
                { flexDirection: "row", gap: 6 },
                dimensions.width
              )}
            >
              <Checkbox
                onPress={(newCheckboxValue) => {
                  const checkboxValue = newCheckboxValue;
                  try {
                    setCheckboxValue(newCheckboxValue);
                  } catch (err) {
                    console.error(err);
                  }
                }}
                color={theme.colors.text.strong}
                status={checkboxValue}
                style={StyleSheet.applyWidth(
                  { marginRight: "2%" },
                  dimensions.width
                )}
                uncheckedColor={theme.colors.text.strong}
              />
              <Text
                accessible={true}
                selectable={false}
                {...GlobalStyles.TextStyles(theme)["Text"].props}
                style={StyleSheet.applyWidth(
                  StyleSheet.compose(
                    GlobalStyles.TextStyles(theme)["Text"].style,
                    { fontFamily: "Poppins_500Medium" }
                  ),
                  dimensions.width
                )}
              >
                {
                  "By checking this box, I agree to the Terms and Conditions and consent to sign electronically."
                }
              </Text>
            </View>
            <>
              {!(checkboxValue && !sigBase) ? null : (
                <View
                  style={StyleSheet.applyWidth(
                    { paddingLeft: "3%", paddingRight: "3%" },
                    dimensions.width
                  )}
                >
                  <Utils.CustomCodeErrorBoundary>
                    <SignatureCanvas.Onboarding
                      theme={props.theme}
                      setSig={setSigBase}
                      sig={sigBase}
                      isLoading={submitting}
                    />
                  </Utils.CustomCodeErrorBoundary>
                  {/* Error */}
                  <Text
                    accessible={true}
                    selectable={false}
                    {...GlobalStyles.TextStyles(theme)["Text"].props}
                    style={StyleSheet.applyWidth(
                      GlobalStyles.TextStyles(theme)["Text"].style,
                      dimensions.width
                    )}
                  >
                    {errorMsg}
                  </Text>
                </View>
              )}
            </>
            {/* View 3 */}
            <>
              {!sigBase ? null : (
                <View
                  onLayout={(event) => {
                    const handler = async () => {
                      try {
                        setSubmitting(true);
                        const signupRes = (
                          await eRYDXanoNewVerifiedUserCreationPOST.mutateAsync(
                            {
                              content: sigBase,
                              dob: dob,
                              email: email,
                              first: fName,
                              gender: gender,
                              last: lName,
                              passwrod: password,
                              phone: getNationalNumber(phone),
                              verif:
                                Constants["ONGOING_SESSION"]?.verification?.id,
                            }
                          )
                        )?.json;
                        setSubmitting(false);
                        if (signupRes?.message) {
                          showBasicFlashMessage(
                            signupRes?.message,
                            "error",
                            undefined,
                            undefined,
                            undefined,
                            undefined
                          );
                        } else {
                          if (navigation.canGoBack()) {
                            navigation.popToTop();
                          }
                          navigation.replace("LoginScreen");
                          setGlobalVariableValue({
                            key: "ONGOING_SESSION",
                            value: {},
                          });
                        }

                        setShow_sig_pad(false);
                        setSigBase(null);
                      } catch (err) {
                        console.error(err);
                      }
                    };
                    handler();
                  }}
                />
              )}
            </>
          </View>
        </View>
      </Modal>
    </ScreenContainer>
  );
};

export default withTheme(CustomerOnboardingProfileScreen);

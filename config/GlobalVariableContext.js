import React from 'react';
import { View, ActivityIndicator } from 'react-native';
import * as SplashScreen from 'expo-splash-screen';
import AsyncStorage from '@react-native-async-storage/async-storage';

import { ENV_CONFIG } from './env';

export const DeviceVariables = {
  CUSTOMER_ENUM_VAL: 'customer',
  ZRYD_AUTH_ROLE: '',
  ZRYD_AUTH_TOKEN: '',
  ZRYD_AUTH_USER_UUID: '',
  ZRYD_VERIFF_API_KEY: ENV_CONFIG.VERIFF_API_KEY,
  IS_ONE_TIME_LOGIN: false,
  LUMINO_TOKEN: ENV_CONFIG.LUMINO_TOKEN,
  ONGOING_ORDER_DATA: {},
  RESET_REQUIRED: false,
  __env__: ENV_CONFIG.ZRYD_API_ENV,
};
export const AppVariables = {
  APP_CONFIG: {
    id: 1,
    Logo: {
      url: 'https://x5uk-6qv5-rgut.n7c.xano.io/vault/TVgF7KZf/MhHJR9IQOGrAgn272EbYl81fq0E/xGZ6bg../Eryd+Logo.png',
      meta: { width: 3375, height: 3375 },
      mime: 'image/png',
      name: 'Eryd Logo.png',
      path: '/vault/TVgF7KZf/MhHJR9IQOGrAgn272EbYl81fq0E/xGZ6bg../Eryd+Logo.png',
      size: 74572,
      type: 'image',
      access: 'public',
    },
    Intro: {
      url: 'https://x5uk-6qv5-rgut.n7c.xano.io/vault/TVgF7KZf/4YQfSLikyRXT-iylB2zSQ9dUyKM/YE0JGg../WhatsAppVideo2024-08-13at11.06.10AM-ezgif.com-optimize.gif',
      meta: { width: 360, height: 642 },
      mime: 'image/gif',
      name: 'WhatsAppVideo2024-08-13at11.06.10AM-ezgif.com-optimize.gif',
      path: '/vault/TVgF7KZf/4YQfSLikyRXT-iylB2zSQ9dUyKM/YE0JGg../WhatsAppVideo2024-08-13at11.06.10AM-ezgif.com-optimize.gif',
      size: 6033477,
      type: 'image',
      access: 'public',
    },
    created_at: 1723568114503,
  },
  APP_THEME: '#000000FF',
  COLOR_CTA: '#ffffff',
  COLOR_LABELS: '#000000',
  COUNTRY_PICKER_OPTIONS: [
    { label: 'United States (US)', value: 'US' },
    { label: 'Mexico (MX)', value: 'MX' },
    { label: 'Canada (CA)', value: 'CA' },
    { label: 'Seychelles (SC)', value: 'SC' },
    { label: 'Puerto Rico (PR)', value: 'PR' },
    { label: 'Costa Rica (CR)', value: 'CR' },
    { label: 'Venezuela (VE)', value: 'VE' },
    { label: 'American Samoa (AS)', value: 'AS' },
    { label: 'Angola (AO)', value: 'AO' },
    { label: 'Turks and Caicos Islands (TC)', value: 'TC' },
    { label: 'Panama (PA)', value: 'PA' },
    { label: 'Pakistan (PK)', value: 'PK' },
    { label: 'Benin (BJ)', value: 'BJ' },
    { label: 'British Virgin Islands (VG)', value: 'VG' },
    { label: 'Netherlands (NL)', value: 'NL' },
    { label: 'Spain (ES)', value: 'ES' },
    { label: 'Equatorial Guinea (GQ)', value: 'GQ' },
    { label: 'Gabon (GA)', value: 'GA' },
    { label: 'Zambia (ZM)', value: 'ZM' },
    { label: 'El Salvador (SV)', value: 'SV' },
    { label: 'Uganda (UG)', value: 'UG' },
    { label: 'Romania (RO)', value: 'RO' },
    { label: 'Uzbekistan (UZ)', value: 'UZ' },
    { label: 'North Macedonia (MK)', value: 'MK' },
    { label: 'Moldova (MD)', value: 'MD' },
    { label: 'Guatemala (GT)', value: 'GT' },
    { label: 'Vietnam (VN)', value: 'VN' },
    { label: 'Jersey (JE)', value: 'JE' },
    { label: 'Falkland Islands (FK)', value: 'FK' },
    { label: 'Heard Island and McDonald Islands (HM)', value: 'HM' },
    { label: 'Bahrain (BH)', value: 'BH' },
    { label: 'Thailand (TH)', value: 'TH' },
    { label: 'South Sudan (SS)', value: 'SS' },
    { label: 'Namibia (NA)', value: 'NA' },
    { label: 'Georgia (GE)', value: 'GE' },
    { label: 'Senegal (SN)', value: 'SN' },
    { label: 'Samoa (WS)', value: 'WS' },
    { label: 'Sierra Leone (SL)', value: 'SL' },
    { label: 'Turkmenistan (TM)', value: 'TM' },
    { label: 'Niger (NE)', value: 'NE' },
    { label: 'French Guiana (GF)', value: 'GF' },
    { label: 'Oman (OM)', value: 'OM' },
    { label: 'Kazakhstan (KZ)', value: 'KZ' },
    { label: 'Aruba (AW)', value: 'AW' },
    { label: 'Tunisia (TN)', value: 'TN' },
    { label: 'Liberia (LR)', value: 'LR' },
    { label: 'Australia (AU)', value: 'AU' },
    { label: 'Mayotte (YT)', value: 'YT' },
    { label: 'Russia (RU)', value: 'RU' },
    { label: 'Sudan (SD)', value: 'SD' },
    { label: 'Burkina Faso (BF)', value: 'BF' },
    { label: 'Guyana (GY)', value: 'GY' },
    { label: 'Faroe Islands (FO)', value: 'FO' },
    { label: 'Nauru (NR)', value: 'NR' },
    { label: 'Macau (MO)', value: 'MO' },
    { label: 'Jamaica (JM)', value: 'JM' },
    { label: 'Latvia (LV)', value: 'LV' },
    { label: 'Germany (DE)', value: 'DE' },
    { label: 'Micronesia (FM)', value: 'FM' },
    { label: 'Philippines (PH)', value: 'PH' },
    { label: 'South Africa (ZA)', value: 'ZA' },
    { label: 'Japan (JP)', value: 'JP' },
    { label: 'Saint Pierre and Miquelon (PM)', value: 'PM' },
    { label: 'Mongolia (MN)', value: 'MN' },
    { label: 'Christmas Island (CX)', value: 'CX' },
    { label: 'Armenia (AM)', value: 'AM' },
    { label: 'Slovakia (SK)', value: 'SK' },
    { label: 'Cayman Islands (KY)', value: 'KY' },
    { label: 'Malaysia (MY)', value: 'MY' },
    { label: 'Lebanon (LB)', value: 'LB' },
    { label: 'Indonesia (ID)', value: 'ID' },
    { label: 'Switzerland (CH)', value: 'CH' },
    { label: 'Belgium (BE)', value: 'BE' },
    { label: 'Jordan (JO)', value: 'JO' },
    { label: 'Greenland (GL)', value: 'GL' },
    { label: 'DR Congo (CD)', value: 'CD' },
    { label: 'Argentina (AR)', value: 'AR' },
    { label: 'Republic of the Congo (CG)', value: 'CG' },
    { label: 'Cocos (Keeling) Islands (CC)', value: 'CC' },
    { label: 'Luxembourg (LU)', value: 'LU' },
    { label: 'Gambia (GM)', value: 'GM' },
    { label: 'Trinidad and Tobago (TT)', value: 'TT' },
    { label: 'Tokelau (TK)', value: 'TK' },
    { label: 'Hungary (HU)', value: 'HU' },
    { label: 'Bouvet Island (BV)', value: 'BV' },
    { label: 'Madagascar (MG)', value: 'MG' },
    { label: 'Papua New Guinea (PG)', value: 'PG' },
    { label: 'Denmark (DK)', value: 'DK' },
    { label: 'Wallis and Futuna (WF)', value: 'WF' },
    { label: 'Djibouti (DJ)', value: 'DJ' },
    { label: 'Svalbard and Jan Mayen (SJ)', value: 'SJ' },
    { label: 'San Marino (SM)', value: 'SM' },
    { label: 'Pitcairn Islands (PN)', value: 'PN' },
    { label: 'Taiwan (TW)', value: 'TW' },
    { label: 'Caribbean Netherlands (BQ)', value: 'BQ' },
    { label: 'Palestine (PS)', value: 'PS' },
    { label: 'Central African Republic (CF)', value: 'CF' },
    { label: 'United Kingdom (GB)', value: 'GB' },
    { label: 'Azerbaijan (AZ)', value: 'AZ' },
    { label: 'Comoros (KM)', value: 'KM' },
    { label: 'Ghana (GH)', value: 'GH' },
    { label: 'Ivory Coast (CI)', value: 'CI' },
    { label: 'Botswana (BW)', value: 'BW' },
    { label: 'Serbia (RS)', value: 'RS' },
    { label: 'Dominican Republic (DO)', value: 'DO' },
    { label: 'Saint Lucia (LC)', value: 'LC' },
    { label: 'Guernsey (GG)', value: 'GG' },
    { label: 'United Arab Emirates (AE)', value: 'AE' },
    { label: 'Ireland (IE)', value: 'IE' },
    { label: 'France (FR)', value: 'FR' },
    { label: 'Nepal (NP)', value: 'NP' },
    { label: 'Bhutan (BT)', value: 'BT' },
    { label: 'Portugal (PT)', value: 'PT' },
    { label: 'Hong Kong (HK)', value: 'HK' },
    { label: 'Martinique (MQ)', value: 'MQ' },
    { label: 'Ukraine (UA)', value: 'UA' },
    { label: 'Fiji (FJ)', value: 'FJ' },
    { label: 'Monaco (MC)', value: 'MC' },
    { label: 'Sint Maarten (SX)', value: 'SX' },
    { label: 'Cyprus (CY)', value: 'CY' },
    { label: 'Antigua and Barbuda (AG)', value: 'AG' },
    { label: 'Saint Martin (MF)', value: 'MF' },
    { label: 'Israel (IL)', value: 'IL' },
    { label: 'Greece (GR)', value: 'GR' },
    { label: 'Zimbabwe (ZW)', value: 'ZW' },
    { label: 'Eswatini (SZ)', value: 'SZ' },
    { label: 'Yemen (YE)', value: 'YE' },
    { label: 'Haiti (HT)', value: 'HT' },
    { label: 'Palau (PW)', value: 'PW' },
    { label: 'Vatican City (VA)', value: 'VA' },
    { label: 'Chad (TD)', value: 'TD' },
    { label: 'Cape Verde (CV)', value: 'CV' },
    { label: 'Guam (GU)', value: 'GU' },
    { label: 'Uruguay (UY)', value: 'UY' },
    { label: 'Bosnia and Herzegovina (BA)', value: 'BA' },
    { label: 'Togo (TG)', value: 'TG' },
    { label: 'Ethiopia (ET)', value: 'ET' },
    { label: 'Åland Islands (AX)', value: 'AX' },
    { label: 'Poland (PL)', value: 'PL' },
    { label: 'Montserrat (MS)', value: 'MS' },
    { label: 'Cuba (CU)', value: 'CU' },
    { label: 'Kenya (KE)', value: 'KE' },
    { label: 'Antarctica (AQ)', value: 'AQ' },
    { label: 'Finland (FI)', value: 'FI' },
    { label: 'Kyrgyzstan (KG)', value: 'KG' },
    { label: 'Algeria (DZ)', value: 'DZ' },
    { label: 'Maldives (MV)', value: 'MV' },
    { label: 'Ecuador (EC)', value: 'EC' },
    { label: 'Nicaragua (NI)', value: 'NI' },
    { label: 'Liechtenstein (LI)', value: 'LI' },
    { label: 'South Korea (KR)', value: 'KR' },
    { label: 'Libya (LY)', value: 'LY' },
    { label: 'Solomon Islands (SB)', value: 'SB' },
    { label: 'Lesotho (LS)', value: 'LS' },
    { label: 'Timor-Leste (TL)', value: 'TL' },
    { label: 'Kiribati (KI)', value: 'KI' },
    { label: 'São Tomé and Príncipe (ST)', value: 'ST' },
    { label: 'Egypt (EG)', value: 'EG' },
    { label: 'Syria (SY)', value: 'SY' },
    { label: 'British Indian Ocean Territory (IO)', value: 'IO' },
    { label: 'Réunion (RE)', value: 'RE' },
    { label: 'Barbados (BB)', value: 'BB' },
    { label: 'Mauritius (MU)', value: 'MU' },
    { label: 'Northern Mariana Islands (MP)', value: 'MP' },
    { label: 'Gibraltar (GI)', value: 'GI' },
    { label: 'Saint Helena, Ascension and Tristan da Cunha (SH)', value: 'SH' },
    { label: 'Qatar (QA)', value: 'QA' },
    { label: 'Suriname (SR)', value: 'SR' },
    { label: 'Saudi Arabia (SA)', value: 'SA' },
    { label: 'Tonga (TO)', value: 'TO' },
    { label: 'Honduras (HN)', value: 'HN' },
    { label: 'Lithuania (LT)', value: 'LT' },
    { label: 'Burundi (BI)', value: 'BI' },
    { label: 'Peru (PE)', value: 'PE' },
    { label: 'India (IN)', value: 'IN' },
    { label: 'Slovenia (SI)', value: 'SI' },
    { label: 'Malta (MT)', value: 'MT' },
    { label: 'Italy (IT)', value: 'IT' },
    { label: 'Estonia (EE)', value: 'EE' },
    { label: 'Niue (NU)', value: 'NU' },
    { label: 'Mozambique (MZ)', value: 'MZ' },
    { label: 'Bulgaria (BG)', value: 'BG' },
    { label: 'New Caledonia (NC)', value: 'NC' },
    { label: 'Mauritania (MR)', value: 'MR' },
    { label: 'South Georgia (GS)', value: 'GS' },
    { label: 'Tuvalu (TV)', value: 'TV' },
    { label: 'Norfolk Island (NF)', value: 'NF' },
    { label: 'Belarus (BY)', value: 'BY' },
    { label: 'Bahamas (BS)', value: 'BS' },
    { label: 'Cambodia (KH)', value: 'KH' },
    { label: 'Eritrea (ER)', value: 'ER' },
    { label: 'New Zealand (NZ)', value: 'NZ' },
    { label: 'Western Sahara (EH)', value: 'EH' },
    { label: 'Cook Islands (CK)', value: 'CK' },
    { label: 'Anguilla (AI)', value: 'AI' },
    { label: 'Afghanistan (AF)', value: 'AF' },
    { label: 'Somalia (SO)', value: 'SO' },
    { label: 'Croatia (HR)', value: 'HR' },
    { label: 'Brazil (BR)', value: 'BR' },
    { label: 'French Polynesia (PF)', value: 'PF' },
    { label: 'Myanmar (MM)', value: 'MM' },
    { label: 'Marshall Islands (MH)', value: 'MH' },
    { label: 'Guinea-Bissau (GW)', value: 'GW' },
    { label: 'Belize (BZ)', value: 'BZ' },
    { label: 'Kosovo (XK)', value: 'XK' },
    { label: 'Colombia (CO)', value: 'CO' },
    { label: 'United States Minor Outlying Islands (UM)', value: 'UM' },
    { label: 'Saint Kitts and Nevis (KN)', value: 'KN' },
    { label: 'Austria (AT)', value: 'AT' },
    { label: 'Bolivia (BO)', value: 'BO' },
    { label: 'Tajikistan (TJ)', value: 'TJ' },
    { label: 'Albania (AL)', value: 'AL' },
    { label: 'Paraguay (PY)', value: 'PY' },
    { label: 'Curaçao (CW)', value: 'CW' },
    { label: 'Iran (IR)', value: 'IR' },
    { label: 'North Korea (KP)', value: 'KP' },
    { label: 'Isle of Man (IM)', value: 'IM' },
    { label: 'Brunei (BN)', value: 'BN' },
    { label: 'Iraq (IQ)', value: 'IQ' },
    { label: 'Saint Barthélemy (BL)', value: 'BL' },
    { label: 'Morocco (MA)', value: 'MA' },
    { label: 'Singapore (SG)', value: 'SG' },
    { label: 'Rwanda (RW)', value: 'RW' },
    { label: 'Tanzania (TZ)', value: 'TZ' },
    { label: 'Guinea (GN)', value: 'GN' },
    { label: 'Turkey (TR)', value: 'TR' },
    { label: 'Grenada (GD)', value: 'GD' },
    { label: 'Sweden (SE)', value: 'SE' },
    { label: 'Bangladesh (BD)', value: 'BD' },
    { label: 'China (CN)', value: 'CN' },
    { label: 'Sri Lanka (LK)', value: 'LK' },
    { label: 'Cameroon (CM)', value: 'CM' },
    { label: 'United States Virgin Islands (VI)', value: 'VI' },
    { label: 'Montenegro (ME)', value: 'ME' },
    { label: 'Dominica (DM)', value: 'DM' },
    { label: 'Kuwait (KW)', value: 'KW' },
    { label: 'Bermuda (BM)', value: 'BM' },
    { label: 'Chile (CL)', value: 'CL' },
    { label: 'Guadeloupe (GP)', value: 'GP' },
    { label: 'Saint Vincent and the Grenadines (VC)', value: 'VC' },
    { label: 'Norway (NO)', value: 'NO' },
    { label: 'Iceland (IS)', value: 'IS' },
    { label: 'Mali (ML)', value: 'ML' },
    { label: 'Malawi (MW)', value: 'MW' },
    { label: 'Czechia (CZ)', value: 'CZ' },
    { label: 'Vanuatu (VU)', value: 'VU' },
    { label: 'Nigeria (NG)', value: 'NG' },
    { label: 'Laos (LA)', value: 'LA' },
    { label: 'French Southern and Antarctic Lands (TF)', value: 'TF' },
    { label: 'Andorra (AD)', value: 'AD' },
  ],
  CURR_LOC_ID: -1,
  ENUM_ADMIN_DOC_VAL: 'ipad_doc',
  ENUM_ADMIN_VAL: 'admin',
  ENUM_ASSIGN_VEHICLE_TO_LOCATION: 'assign_vehicle_to_location',
  ENUM_ASSIGN_VEHICLE_TO_RIDER: 'assign_vehicle_to_rider',
  ENUM_CUSTOMER_VAL: 'customer',
  ENUM_DISSOCIATE_VEHICLE: 'dissociate_vehicle',
  ENUM_EMPLOYEE_VAL: 'store_employee',
  ENUM_FETCH_RIDE_DETAILS: 'fetch_order_details',
  ENV: '',
  INSURANCE_PER_UNIT: 5,
  ONBOARDING_USER: {},
  ONGOING_SESSION: {
    verification: { id: '4ab208a1-d527-475d-8299-b025b4319d6c' },
  },
  QR_CODE_DIM: 200,
  REFUND_CAUSE: [
    { id: 1, reason: 'Wrong selection' },
    { id: 2, reason: 'Vehicle unavailable' },
    { id: 3, reason: 'Price change' },
    { id: 4, reason: 'Change in travel plans' },
    { id: 5, reason: 'Found better option' },
    { id: 6, reason: 'Incorrect booking details' },
    { id: 7, reason: 'Others' },
  ],
  RYD_SPELL: 'RYD',
  SHOW_SIDE_MENU: false,
  SHOW_VIDEO: true,
  SIDE_MENU: false,
  TAX_RAT: 0.0825,
  USER_CURR_LAT: '',
  USER_CURR_LONG: '',
  VERIFF_DOC_TYPES: ['PASSPORT', 'ID_CARD', 'DRIVERS_LICENSE'],
  VERIFF_POSITIVE_STATUS: ['Approved'],
};
const GlobalVariableContext = React.createContext();
const GlobalVariableUpdater = React.createContext();
const keySuffix = '';

// Attempt to parse a string as JSON. If the parse fails, return the string as-is.
// This is necessary to account for variables which are already present in local
// storage, but were not stored in JSON syntax (e.g. 'hello' instead of '"hello"').
function tryParseJson(str) {
  try {
    return JSON.parse(str);
  } catch {
    return str;
  }
}

class GlobalVariable {
  /**
   *  Filters an object of key-value pairs for those that should be
   *  persisted to storage, and persists them.
   *
   *  @param values Record<string, string>
   */
  static async syncToLocalStorage(values) {
    const update = Object.entries(values)
      .filter(([key]) => key in DeviceVariables)
      .map(([key, value]) => [key + keySuffix, JSON.stringify(value)]);

    if (update.length > 0) {
      await AsyncStorage.multiSet(update);
    }

    return update;
  }

  static async loadLocalStorage() {
    const keys = Object.keys(DeviceVariables);
    const entries = await AsyncStorage.multiGet(
      keySuffix ? keys.map(k => k + keySuffix) : keys
    );

    // If values isn't set, use the default. These will be written back to
    // storage on the next render.
    const withDefaults = entries.map(([key_, value]) => {
      // Keys only have the suffix appended in storage; strip the key
      // after they are retrieved
      const key = keySuffix ? key_.replace(keySuffix, '') : key_;
      return [key, value ? tryParseJson(value) : DeviceVariables[key]];
    });

    return Object.fromEntries(withDefaults);
  }
}

class State {
  static defaultValues = {
    ...AppVariables,
    ...DeviceVariables,
  };

  static reducer(state, { type, payload }) {
    switch (type) {
      case 'RESET':
        return { values: State.defaultValues, __loaded: true };
      case 'LOAD_FROM_ASYNC_STORAGE':
        return { values: { ...state.values, ...payload }, __loaded: true };
      case 'UPDATE':
        return state.__loaded
          ? {
              ...state,
              values: {
                ...state.values,
                [payload.key]: payload.value,
              },
            }
          : state;
      default:
        return state;
    }
  }

  static initialState = {
    __loaded: false,
    values: State.defaultValues,
  };
}

export function GlobalVariableProvider({ children }) {
  const [state, dispatch] = React.useReducer(State.reducer, State.initialState);

  React.useEffect(() => {
    async function prepare() {
      await SplashScreen.preventAutoHideAsync();
    }

    prepare();
  }, []);

  // This effect runs on mount to overwrite the default value of any
  // key that has a local value.
  React.useEffect(() => {
    async function initialStorageLoader() {
      try {
        const payload = await GlobalVariable.loadLocalStorage();
        if (
          payload?.__env__ &&
          DeviceVariables.__env__ &&
          payload.__env__ !== DeviceVariables.__env__
        ) {
          console.log(
            `Publication Environment changed from ${payload.__env__} to ${DeviceVariables.__env__}. Refreshing variables`
          );
          dispatch({
            type: 'LOAD_FROM_ASYNC_STORAGE',
            payload: DeviceVariables,
          });
        } else {
          dispatch({ type: 'LOAD_FROM_ASYNC_STORAGE', payload });
        }
      } catch (err) {
        console.error(err);
      }
    }
    initialStorageLoader();
  }, []);

  // This effect runs on every state update after the initial load. Gives us
  // best of both worlds: React state updates sync, but current state made
  // durable next async tick.
  React.useEffect(() => {
    async function syncToAsyncStorage() {
      try {
        await GlobalVariable.syncToLocalStorage(state.values);
      } catch (err) {
        console.error(err);
      }
    }
    if (state.__loaded) {
      syncToAsyncStorage();
    }
  }, [state]);

  const onLayoutRootView = React.useCallback(async () => {
    if (state.__loaded) {
      await SplashScreen.hideAsync();
    }
  }, [state.__loaded]);

  // We won't want an app to read a default state when there might be one
  // incoming from storage.
  if (!state.__loaded) {
    return null;
  }

  return (
    <GlobalVariableUpdater.Provider
      value={dispatch}
      onLayout={onLayoutRootView}
    >
      <GlobalVariableContext.Provider value={state.values}>
        {children}
      </GlobalVariableContext.Provider>
    </GlobalVariableUpdater.Provider>
  );
}

// Hooks
export function useSetValue() {
  const dispatch = React.useContext(GlobalVariableUpdater);
  return ({ key, value }) => {
    dispatch({ type: 'UPDATE', payload: { key, value } });
    return value;
  };
}

export function useValues() {
  return React.useContext(GlobalVariableContext);
}

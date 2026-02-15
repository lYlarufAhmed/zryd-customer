import * as React from 'react';
import {
  useQuery,
  useMutation,
  useIsFetching,
  useQueryClient,
} from 'react-query';
import useFetch from 'react-fetch-hook';
import { useIsFocused } from '@react-navigation/native';
import { handleResponse, isOkStatus } from '../utils/handleRestApiResponse';
import usePrevious from '../utils/usePrevious';
import encodeQueryParam from '../utils/encodeQueryParam';
import * as GlobalVariables from '../config/GlobalVariableContext';

export const addPassengerPOST = (
  Constants,
  { bs64, fName, lName },
  handlers = {}
) =>
  fetch(`https://x5uk-6qv5-rgut.n7c.xano.io/api:Sel4O0YE/passenger`, {
    body: JSON.stringify({
      first_name: fName,
      last_name: lName,
      signatureBS64: bs64,
    }),
    headers: {
      Accept: 'application/json',
      Authorization: Constants['ZRYD_AUTH_TOKEN'],
      'Content-Type': 'application/json',
    },
    method: 'POST',
  }).then(res => handleResponse(res, handlers));

export const useAddPassengerPOST = (
  initialArgs = {},
  { handlers = {} } = {}
) => {
  const queryClient = useQueryClient();
  const Constants = GlobalVariables.useValues();
  return useMutation(
    args => addPassengerPOST(Constants, { ...initialArgs, ...args }, handlers),
    {
      onError: (err, variables, { previousValue }) => {
        if (previousValue) {
          return queryClient.setQueryData('passenger', previousValue);
        }
      },
      onSettled: () => {
        queryClient.invalidateQueries('passenger');
        queryClient.invalidateQueries('passengers');
      },
    }
  );
};

export const FetchAddPassengerPOST = ({
  children,
  onData = () => {},
  handlers = {},
  refetchInterval,
  bs64,
  fName,
  lName,
}) => {
  const Constants = GlobalVariables.useValues();
  const isFocused = useIsFocused();
  const prevIsFocused = usePrevious(isFocused);

  const {
    isLoading: loading,
    data,
    error,
    mutate: refetch,
  } = useAddPassengerPOST(
    { bs64, fName, lName },
    { refetchInterval, handlers: { onData, ...handlers } }
  );

  React.useEffect(() => {
    if (!prevIsFocused && isFocused) {
      refetch();
    }
  }, [isFocused, prevIsFocused]);

  React.useEffect(() => {
    if (error) {
      console.error('Fetch error: ' + error.status + ' ' + error.statusText);
      console.error(error);
    }
  }, [error]);
  return children({ loading, data, error, refetchAddPassenger: refetch });
};

export const addRyderPOST = (
  Constants,
  { bs64, dlNum, email, isAdult, pFName, pLName, phone, rFName, rLName },
  handlers = {}
) =>
  fetch(`https://x5uk-6qv5-rgut.n7c.xano.io/api:Sel4O0YE/rider`, {
    body: JSON.stringify({
      first_name: rFName,
      last_name: rLName,
      dl_number: dlNum,
      email: email,
      phone_number: phone,
      is_adult: isAdult,
      parent_first_name: pFName,
      parent_last_name: pLName,
      signatureBS64: bs64,
    }),
    headers: {
      Accept: 'application/json',
      Authorization: Constants['ZRYD_AUTH_TOKEN'],
      'Content-Type': 'application/json',
    },
    method: 'POST',
  }).then(res => handleResponse(res, handlers));

export const useAddRyderPOST = (initialArgs = {}, { handlers = {} } = {}) => {
  const queryClient = useQueryClient();
  const Constants = GlobalVariables.useValues();
  return useMutation(
    args => addRyderPOST(Constants, { ...initialArgs, ...args }, handlers),
    {
      onError: (err, variables, { previousValue }) => {
        if (previousValue) {
          return queryClient.setQueryData('rider', previousValue);
        }
      },
      onSettled: () => {
        queryClient.invalidateQueries('rider');
        queryClient.invalidateQueries('riders');
      },
    }
  );
};

export const FetchAddRyderPOST = ({
  children,
  onData = () => {},
  handlers = {},
  refetchInterval,
  bs64,
  dlNum,
  email,
  isAdult,
  pFName,
  pLName,
  phone,
  rFName,
  rLName,
}) => {
  const Constants = GlobalVariables.useValues();
  const isFocused = useIsFocused();
  const prevIsFocused = usePrevious(isFocused);

  const {
    isLoading: loading,
    data,
    error,
    mutate: refetch,
  } = useAddRyderPOST(
    { bs64, dlNum, email, isAdult, pFName, pLName, phone, rFName, rLName },
    { refetchInterval, handlers: { onData, ...handlers } }
  );

  React.useEffect(() => {
    if (!prevIsFocused && isFocused) {
      refetch();
    }
  }, [isFocused, prevIsFocused]);

  React.useEffect(() => {
    if (error) {
      console.error('Fetch error: ' + error.status + ' ' + error.statusText);
      console.error(error);
    }
  }, [error]);
  return children({ loading, data, error, refetchAddRyder: refetch });
};

export const assignRentalVehiclePUT = (
  Constants,
  { sku, vehicle_rental_id },
  handlers = {}
) =>
  fetch(
    `https://x5uk-6qv5-rgut.n7c.xano.io/api:Z6kR7IeV/vehicle_rental/assign/${
      typeof vehicle_rental_id === 'string'
        ? vehicle_rental_id
        : JSON.stringify(vehicle_rental_id ?? '')
    }`,
    {
      body: JSON.stringify({ sku: sku }),
      headers: {
        Accept: 'application/json',
        Authorization: Constants['ZRYD_AUTH_TOKEN'],
        'Content-Type': 'application/json',
      },
      method: 'PUT',
    }
  ).then(res => handleResponse(res, handlers));

export const useAssignRentalVehiclePUT = (
  initialArgs = {},
  { handlers = {} } = {}
) => {
  const queryClient = useQueryClient();
  const Constants = GlobalVariables.useValues();
  return useMutation(
    args =>
      assignRentalVehiclePUT(Constants, { ...initialArgs, ...args }, handlers),
    {
      onError: (err, variables, { previousValue }) => {
        if (previousValue) {
          return queryClient.setQueryData('order_items', previousValue);
        }
      },
      onSettled: () => {
        queryClient.invalidateQueries('order_item');
        queryClient.invalidateQueries('order_items');
      },
    }
  );
};

export const assignRiderPOST = (
  Constants,
  { durationHour, locaitonId, modelArr, paying_insurance },
  handlers = {}
) =>
  fetch(`https://x5uk-6qv5-rgut.n7c.xano.io/api:ic1H70PN/assign_rider`, {
    body: JSON.stringify({
      rent_duration: durationHour,
      vehiclesArr: modelArr,
      location_id: locaitonId,
      paying_insurance: paying_insurance,
    }),
    headers: {
      Accept: 'application/json',
      Authorization: Constants['ZRYD_AUTH_TOKEN'],
      'Content-Type': 'application/json',
    },
    method: 'POST',
  }).then(res => handleResponse(res, handlers));

export const useAssignRiderPOST = (
  initialArgs = {},
  { handlers = {} } = {}
) => {
  const queryClient = useQueryClient();
  const Constants = GlobalVariables.useValues();
  return useMutation(
    args => assignRiderPOST(Constants, { ...initialArgs, ...args }, handlers),
    {
      onError: (err, variables, { previousValue }) => {
        if (previousValue) {
          return queryClient.setQueryData('order', previousValue);
        }
      },
      onSettled: () => {
        queryClient.invalidateQueries('order');
        queryClient.invalidateQueries('orders');
      },
    }
  );
};

export const FetchAssignRiderPOST = ({
  children,
  onData = () => {},
  handlers = {},
  refetchInterval,
  durationHour,
  locaitonId,
  modelArr,
  paying_insurance,
}) => {
  const Constants = GlobalVariables.useValues();
  const isFocused = useIsFocused();
  const prevIsFocused = usePrevious(isFocused);

  const {
    isLoading: loading,
    data,
    error,
    mutate: refetch,
  } = useAssignRiderPOST(
    { durationHour, locaitonId, modelArr, paying_insurance },
    { refetchInterval, handlers: { onData, ...handlers } }
  );

  React.useEffect(() => {
    if (!prevIsFocused && isFocused) {
      refetch();
    }
  }, [isFocused, prevIsFocused]);

  React.useEffect(() => {
    if (error) {
      console.error('Fetch error: ' + error.status + ' ' + error.statusText);
      console.error(error);
    }
  }, [error]);
  return children({ loading, data, error, refetchAssignRider: refetch });
};

export const assignOrderToEmployeePUT = (
  Constants,
  { order_id },
  handlers = {}
) =>
  fetch(
    `https://x5uk-6qv5-rgut.n7c.xano.io/api:Z6kR7IeV/order/${
      typeof order_id === 'string' ? order_id : JSON.stringify(order_id ?? '')
    }`,
    {
      headers: {
        Accept: 'application/json',
        Authorization: Constants['ZRYD_AUTH_TOKEN'],
        'Content-Type': 'application/json',
      },
      method: 'PUT',
    }
  ).then(res => handleResponse(res, handlers));

export const useAssignOrderToEmployeePUT = (
  initialArgs = {},
  { handlers = {} } = {}
) => {
  const queryClient = useQueryClient();
  const Constants = GlobalVariables.useValues();
  return useMutation(
    args =>
      assignOrderToEmployeePUT(
        Constants,
        { ...initialArgs, ...args },
        handlers
      ),
    {
      onError: (err, variables, { previousValue }) => {
        if (previousValue) {
          return queryClient.setQueryData('order', previousValue);
        }
      },
      onSettled: () => {
        queryClient.invalidateQueries('order');
        queryClient.invalidateQueries('orders');
      },
    }
  );
};

export const authMeGET = (Constants, _args, handlers = {}) =>
  fetch(`https://x5uk-6qv5-rgut.n7c.xano.io/api:Sel4O0YE/auth/me`, {
    headers: {
      Accept: 'application/json',
      Authorization: Constants['ZRYD_AUTH_TOKEN'],
      'Content-Type': 'application/json',
    },
  }).then(res => handleResponse(res, handlers));

export const useAuthMeGET = (
  args = {},
  { refetchInterval, handlers = {} } = {}
) => {
  const Constants = GlobalVariables.useValues();
  const queryClient = useQueryClient();
  return useQuery(['user', args], () => authMeGET(Constants, args, handlers), {
    refetchInterval,
    onSuccess: () => queryClient.invalidateQueries(['users']),
  });
};

export const FetchAuthMeGET = ({
  children,
  onData = () => {},
  handlers = {},
  refetchInterval,
}) => {
  const Constants = GlobalVariables.useValues();
  const isFocused = useIsFocused();
  const prevIsFocused = usePrevious(isFocused);

  const {
    isLoading: loading,
    data,
    error,
    refetch,
  } = useAuthMeGET({}, { refetchInterval, handlers: { onData, ...handlers } });

  React.useEffect(() => {
    if (!prevIsFocused && isFocused) {
      refetch();
    }
  }, [isFocused, prevIsFocused]);

  React.useEffect(() => {
    if (error) {
      console.error('Fetch error: ' + error.status + ' ' + error.statusText);
      console.error(error);
    }
  }, [error]);
  return children({ loading, data, error, refetchAuthMe: refetch });
};

export const createOrderPOST = (
  Constants,
  { amount, customerId, locationId },
  handlers = {}
) =>
  fetch(`https://x5uk-6qv5-rgut.n7c.xano.io/api:Sel4O0YE/order`, {
    body: JSON.stringify({
      location_id: locationId,
      customer_id: customerId,
      Amount: amount,
    }),
    headers: {
      Accept: 'application/json',
      Authorization: Constants['ZRYD_AUTH_TOKEN'],
      'Content-Type': 'application/json',
    },
    method: 'POST',
  }).then(res => handleResponse(res, handlers));

export const useCreateOrderPOST = (
  initialArgs = {},
  { handlers = {} } = {}
) => {
  const queryClient = useQueryClient();
  const Constants = GlobalVariables.useValues();
  return useMutation(
    args => createOrderPOST(Constants, { ...initialArgs, ...args }, handlers),
    {
      onError: (err, variables, { previousValue }) => {
        if (previousValue) {
          return queryClient.setQueryData('order', previousValue);
        }
      },
      onSettled: () => {
        queryClient.invalidateQueries('order');
        queryClient.invalidateQueries('orders');
      },
    }
  );
};

export const FetchCreateOrderPOST = ({
  children,
  onData = () => {},
  handlers = {},
  refetchInterval,
  amount,
  customerId,
  locationId,
}) => {
  const Constants = GlobalVariables.useValues();
  const isFocused = useIsFocused();
  const prevIsFocused = usePrevious(isFocused);

  const {
    isLoading: loading,
    data,
    error,
    mutate: refetch,
  } = useCreateOrderPOST(
    { amount, customerId, locationId },
    { refetchInterval, handlers: { onData, ...handlers } }
  );

  React.useEffect(() => {
    if (!prevIsFocused && isFocused) {
      refetch();
    }
  }, [isFocused, prevIsFocused]);

  React.useEffect(() => {
    if (error) {
      console.error('Fetch error: ' + error.status + ' ' + error.statusText);
      console.error(error);
    }
  }, [error]);
  return children({ loading, data, error, refetchCreateOrder: refetch });
};

export const deactivateAccountDELETE = (
  Constants,
  { user_id },
  handlers = {}
) =>
  fetch(
    `https://x5uk-6qv5-rgut.n7c.xano.io/api:Sel4O0YE/user/${
      typeof user_id === 'string' ? user_id : JSON.stringify(user_id ?? '')
    }`,
    {
      headers: {
        Accept: 'application/json',
        Authorization: Constants['ZRYD_AUTH_TOKEN'],
        'Content-Type': 'application/json',
      },
      method: 'DELETE',
    }
  ).then(res => handleResponse(res, handlers));

export const useDeactivateAccountDELETE = (
  initialArgs = {},
  { handlers = {} } = {}
) => {
  const queryClient = useQueryClient();
  const Constants = GlobalVariables.useValues();
  return useMutation(
    args =>
      deactivateAccountDELETE(Constants, { ...initialArgs, ...args }, handlers),
    {
      onError: (err, variables, { previousValue }) => {
        if (previousValue) {
          return queryClient.setQueryData('user', previousValue);
        }
      },
      onSettled: () => {
        queryClient.invalidateQueries('user');
        queryClient.invalidateQueries('users');
      },
    }
  );
};

export const employeeStoreLoginPOST = (
  Constants,
  { location_id },
  handlers = {}
) =>
  fetch(`https://x5uk-6qv5-rgut.n7c.xano.io/api:Z6kR7IeV/store_login`, {
    body: JSON.stringify({ store_id: location_id }),
    headers: {
      Accept: 'application/json',
      Authorization: Constants['ZRYD_AUTH_TOKEN'],
      'Content-Type': 'application/json',
    },
    method: 'POST',
  }).then(res => handleResponse(res, handlers));

export const useEmployeeStoreLoginPOST = (
  args = {},
  { refetchInterval, handlers = {} } = {}
) => {
  const Constants = GlobalVariables.useValues();
  const queryClient = useQueryClient();
  return useQuery(
    ['eRYDXanoUpgradedEmployeeStoreLoginPOST', args],
    () => employeeStoreLoginPOST(Constants, args, handlers),
    {
      refetchInterval,
      onSuccess: () =>
        queryClient.invalidateQueries([
          'eRYDXanoUpgradedEmployeeStoreLoginPOSTS',
        ]),
    }
  );
};

export const FetchEmployeeStoreLoginPOST = ({
  children,
  onData = () => {},
  handlers = {},
  refetchInterval,
  location_id,
}) => {
  const Constants = GlobalVariables.useValues();
  const isFocused = useIsFocused();
  const prevIsFocused = usePrevious(isFocused);

  const {
    isLoading: loading,
    data,
    error,
    mutate: refetch,
  } = useEmployeeStoreLoginPOST(
    { location_id },
    { refetchInterval, handlers: { onData, ...handlers } }
  );

  React.useEffect(() => {
    if (!prevIsFocused && isFocused) {
      refetch();
    }
  }, [isFocused, prevIsFocused]);

  React.useEffect(() => {
    if (error) {
      console.error('Fetch error: ' + error.status + ' ' + error.statusText);
      console.error(error);
    }
  }, [error]);
  return children({ loading, data, error, refetchEmployeeStoreLogin: refetch });
};

export const getCustomerVeriffStatusGET = (Constants, _args, handlers = {}) =>
  fetch(`https://x5uk-6qv5-rgut.n7c.xano.io/api:ic1H70PN/get_veriff_status`, {
    headers: {
      Accept: 'application/json',
      Authorization: Constants['ZRYD_AUTH_TOKEN'],
      'Content-Type': 'application/json',
    },
  }).then(res => handleResponse(res, handlers));

export const useGetCustomerVeriffStatusGET = (
  args = {},
  { refetchInterval, handlers = {} } = {}
) => {
  const Constants = GlobalVariables.useValues();
  const queryClient = useQueryClient();
  return useQuery(
    ['user', args],
    () => getCustomerVeriffStatusGET(Constants, args, handlers),
    {
      refetchInterval,
      onSuccess: () => queryClient.invalidateQueries(['users']),
    }
  );
};

export const FetchGetCustomerVeriffStatusGET = ({
  children,
  onData = () => {},
  handlers = {},
  refetchInterval,
}) => {
  const Constants = GlobalVariables.useValues();
  const isFocused = useIsFocused();
  const prevIsFocused = usePrevious(isFocused);

  const {
    isLoading: loading,
    data,
    error,
    refetch,
  } = useGetCustomerVeriffStatusGET(
    {},
    { refetchInterval, handlers: { onData, ...handlers } }
  );

  React.useEffect(() => {
    if (!prevIsFocused && isFocused) {
      refetch();
    }
  }, [isFocused, prevIsFocused]);

  React.useEffect(() => {
    if (error) {
      console.error('Fetch error: ' + error.status + ' ' + error.statusText);
      console.error(error);
    }
  }, [error]);
  return children({
    loading,
    data,
    error,
    refetchGetCustomerVeriffStatus: refetch,
  });
};

export const getFAQsGET = (Constants, _args, handlers = {}) =>
  fetch(`https://x5uk-6qv5-rgut.n7c.xano.io/api:Sel4O0YE/apphelp`, {
    headers: { Accept: 'application/json', 'Content-Type': 'application/json' },
  }).then(res => handleResponse(res, handlers));

export const useGetFAQsGET = (
  args = {},
  { refetchInterval, handlers = {} } = {}
) => {
  const Constants = GlobalVariables.useValues();
  return useQuery(['faqs', args], () => getFAQsGET(Constants, args, handlers), {
    refetchInterval,
  });
};

export const FetchGetFAQsGET = ({
  children,
  onData = () => {},
  handlers = {},
  refetchInterval,
}) => {
  const Constants = GlobalVariables.useValues();
  const isFocused = useIsFocused();
  const prevIsFocused = usePrevious(isFocused);

  const {
    isLoading: loading,
    data,
    error,
    refetch,
  } = useGetFAQsGET({}, { refetchInterval, handlers: { onData, ...handlers } });

  React.useEffect(() => {
    if (!prevIsFocused && isFocused) {
      refetch();
    }
  }, [isFocused, prevIsFocused]);

  React.useEffect(() => {
    if (error) {
      console.error('Fetch error: ' + error.status + ' ' + error.statusText);
      console.error(error);
    }
  }, [error]);
  return children({ loading, data, error, refetchGetFAQs: refetch });
};

export const getLocationsGET = (Constants, _args, handlers = {}) =>
  fetch(`https://x5uk-6qv5-rgut.n7c.xano.io/api:Sel4O0YE/location`, {
    headers: { Accept: 'application/json', 'Content-Type': 'application/json' },
  }).then(res => handleResponse(res, handlers));

export const useGetLocationsGET = (
  args = {},
  { refetchInterval, handlers = {} } = {}
) => {
  const Constants = GlobalVariables.useValues();
  return useQuery(
    ['locations', args],
    () => getLocationsGET(Constants, args, handlers),
    {
      refetchInterval,
    }
  );
};

export const FetchGetLocationsGET = ({
  children,
  onData = () => {},
  handlers = {},
  refetchInterval,
}) => {
  const Constants = GlobalVariables.useValues();
  const isFocused = useIsFocused();
  const prevIsFocused = usePrevious(isFocused);

  const {
    isLoading: loading,
    data,
    error,
    refetch,
  } = useGetLocationsGET(
    {},
    { refetchInterval, handlers: { onData, ...handlers } }
  );

  React.useEffect(() => {
    if (!prevIsFocused && isFocused) {
      refetch();
    }
  }, [isFocused, prevIsFocused]);

  React.useEffect(() => {
    if (error) {
      console.error('Fetch error: ' + error.status + ' ' + error.statusText);
      console.error(error);
    }
  }, [error]);
  return children({ loading, data, error, refetchGetLocations: refetch });
};

export const getOrderItemsGET = (Constants, { order_id }, handlers = {}) =>
  fetch(
    `https://x5uk-6qv5-rgut.n7c.xano.io/api:Z6kR7IeV/vehicle_rental/${
      typeof order_id === 'string' ? order_id : JSON.stringify(order_id ?? '')
    }`,
    {
      headers: {
        Accept: 'application/json',
        Authorization: Constants['ZRYD_AUTH_TOKEN'],
        'Content-Type': 'application/json',
      },
    }
  ).then(res => handleResponse(res, handlers));

export const useGetOrderItemsGET = (
  args = {},
  { refetchInterval, handlers = {} } = {}
) => {
  const Constants = GlobalVariables.useValues();
  return useQuery(
    ['order_items', args],
    () => getOrderItemsGET(Constants, args, handlers),
    {
      refetchInterval,
    }
  );
};

export const FetchGetOrderItemsGET = ({
  children,
  onData = () => {},
  handlers = {},
  refetchInterval,
  order_id,
}) => {
  const Constants = GlobalVariables.useValues();
  const isFocused = useIsFocused();
  const prevIsFocused = usePrevious(isFocused);

  const {
    isLoading: loading,
    data,
    error,
    refetch,
  } = useGetOrderItemsGET(
    { order_id },
    { refetchInterval, handlers: { onData, ...handlers } }
  );

  React.useEffect(() => {
    if (!prevIsFocused && isFocused) {
      refetch();
    }
  }, [isFocused, prevIsFocused]);

  React.useEffect(() => {
    if (error) {
      console.error('Fetch error: ' + error.status + ' ' + error.statusText);
      console.error(error);
    }
  }, [error]);
  return children({ loading, data, error, refetchGetOrderItems: refetch });
};

export const getTutorialInstructionGET = (Constants, _args, handlers = {}) =>
  fetch(`https://x5uk-6qv5-rgut.n7c.xano.io/api:Sel4O0YE/apptutorial`, {
    headers: { Accept: 'application/json', 'Content-Type': 'application/json' },
  }).then(res => handleResponse(res, handlers));

export const useGetTutorialInstructionGET = (
  args = {},
  { refetchInterval, handlers = {} } = {}
) => {
  const Constants = GlobalVariables.useValues();
  return useQuery(
    ['tutorials', args],
    () => getTutorialInstructionGET(Constants, args, handlers),
    {
      refetchInterval,
    }
  );
};

export const FetchGetTutorialInstructionGET = ({
  children,
  onData = () => {},
  handlers = {},
  refetchInterval,
}) => {
  const Constants = GlobalVariables.useValues();
  const isFocused = useIsFocused();
  const prevIsFocused = usePrevious(isFocused);

  const {
    isLoading: loading,
    data,
    error,
    refetch,
  } = useGetTutorialInstructionGET(
    {},
    { refetchInterval, handlers: { onData, ...handlers } }
  );

  React.useEffect(() => {
    if (!prevIsFocused && isFocused) {
      refetch();
    }
  }, [isFocused, prevIsFocused]);

  React.useEffect(() => {
    if (error) {
      console.error('Fetch error: ' + error.status + ' ' + error.statusText);
      console.error(error);
    }
  }, [error]);
  return children({
    loading,
    data,
    error,
    refetchGetTutorialInstruction: refetch,
  });
};

export const getAvailableVehiclesForALocationGET = (
  Constants,
  { location_id },
  handlers = {}
) =>
  fetch(
    `https://x5uk-6qv5-rgut.n7c.xano.io/api:ic1H70PN/vehicle_types_for_rent/${
      typeof location_id === 'string'
        ? location_id
        : JSON.stringify(location_id ?? '')
    }`,
    {
      headers: {
        Accept: 'application/json',
        'Content-Type': 'application/json',
      },
    }
  ).then(res => handleResponse(res, handlers));

export const useGetAvailableVehiclesForALocationGET = (
  args = {},
  { refetchInterval, handlers = {} } = {}
) => {
  const Constants = GlobalVariables.useValues();
  return useQuery(
    ['vehicle_types', args],
    () => getAvailableVehiclesForALocationGET(Constants, args, handlers),
    {
      refetchInterval,
    }
  );
};

export const FetchGetAvailableVehiclesForALocationGET = ({
  children,
  onData = () => {},
  handlers = {},
  refetchInterval,
  location_id,
}) => {
  const Constants = GlobalVariables.useValues();
  const isFocused = useIsFocused();
  const prevIsFocused = usePrevious(isFocused);

  const {
    isLoading: loading,
    data,
    error,
    refetch,
  } = useGetAvailableVehiclesForALocationGET(
    { location_id },
    { refetchInterval, handlers: { onData, ...handlers } }
  );

  React.useEffect(() => {
    if (!prevIsFocused && isFocused) {
      refetch();
    }
  }, [isFocused, prevIsFocused]);

  React.useEffect(() => {
    if (error) {
      console.error('Fetch error: ' + error.status + ' ' + error.statusText);
      console.error(error);
    }
  }, [error]);
  return children({
    loading,
    data,
    error,
    refetchGetAvailableVehiclesForALocation: refetch,
  });
};

export const getCustomerDetailsGET = (
  Constants,
  { customer_id },
  handlers = {}
) =>
  fetch(
    `https://x5uk-6qv5-rgut.n7c.xano.io/api:ic1H70PN/customer/${
      typeof customer_id === 'string'
        ? customer_id
        : JSON.stringify(customer_id ?? '')
    }`,
    {
      headers: {
        Accept: 'application/json',
        Authorization: Constants['ZRYD_AUTH_TOKEN'],
        'Content-Type': 'application/json',
      },
    }
  ).then(res => handleResponse(res, handlers));

export const useGetCustomerDetailsGET = (
  args = {},
  { refetchInterval, handlers = {} } = {}
) => {
  const Constants = GlobalVariables.useValues();
  const queryClient = useQueryClient();
  return useQuery(
    ['user', args],
    () => getCustomerDetailsGET(Constants, args, handlers),
    {
      refetchInterval,
      onSuccess: () => queryClient.invalidateQueries(['users']),
    }
  );
};

export const FetchGetCustomerDetailsGET = ({
  children,
  onData = () => {},
  handlers = {},
  refetchInterval,
  customer_id,
}) => {
  const Constants = GlobalVariables.useValues();
  const isFocused = useIsFocused();
  const prevIsFocused = usePrevious(isFocused);

  const {
    isLoading: loading,
    data,
    error,
    refetch,
  } = useGetCustomerDetailsGET(
    { customer_id },
    { refetchInterval, handlers: { onData, ...handlers } }
  );

  React.useEffect(() => {
    if (!prevIsFocused && isFocused) {
      refetch();
    }
  }, [isFocused, prevIsFocused]);

  React.useEffect(() => {
    if (error) {
      console.error('Fetch error: ' + error.status + ' ' + error.statusText);
      console.error(error);
    }
  }, [error]);
  return children({ loading, data, error, refetchGetCustomerDetails: refetch });
};

export const getOngoingOrderGET = (Constants, _args, handlers = {}) =>
  fetch(`https://x5uk-6qv5-rgut.n7c.xano.io/api:ic1H70PN/order/ongoing`, {
    headers: {
      Accept: 'application/json',
      Authorization: Constants['ZRYD_AUTH_TOKEN'],
      'Content-Type': 'application/json',
    },
  }).then(res => handleResponse(res, handlers));

export const useGetOngoingOrderGET = (
  args = {},
  { refetchInterval, handlers = {} } = {}
) => {
  const Constants = GlobalVariables.useValues();
  const queryClient = useQueryClient();
  return useQuery(
    ['order', args],
    () => getOngoingOrderGET(Constants, args, handlers),
    {
      refetchInterval,
      onSuccess: () => queryClient.invalidateQueries(['orders']),
    }
  );
};

export const FetchGetOngoingOrderGET = ({
  children,
  onData = () => {},
  handlers = {},
  refetchInterval,
}) => {
  const Constants = GlobalVariables.useValues();
  const isFocused = useIsFocused();
  const prevIsFocused = usePrevious(isFocused);

  const {
    isLoading: loading,
    data,
    error,
    refetch,
  } = useGetOngoingOrderGET(
    {},
    { refetchInterval, handlers: { onData, ...handlers } }
  );

  React.useEffect(() => {
    if (!prevIsFocused && isFocused) {
      refetch();
    }
  }, [isFocused, prevIsFocused]);

  React.useEffect(() => {
    if (error) {
      console.error('Fetch error: ' + error.status + ' ' + error.statusText);
      console.error(error);
    }
  }, [error]);
  return children({ loading, data, error, refetchGetOngoingOrder: refetch });
};

export const getOverdueChargePaymentLinkGET = (
  Constants,
  { order_id },
  handlers = {}
) =>
  fetch(
    `https://x5uk-6qv5-rgut.n7c.xano.io/api:ic1H70PN/order/overdue/${
      typeof order_id === 'string' ? order_id : JSON.stringify(order_id ?? '')
    }`,
    {
      headers: {
        Accept: 'application/json',
        Authorization: Constants['ZRYD_AUTH_TOKEN'],
        'Content-Type': 'application/json',
      },
    }
  ).then(res => handleResponse(res, handlers));

export const useGetOverdueChargePaymentLinkGET = (
  args = {},
  { refetchInterval, handlers = {} } = {}
) => {
  const Constants = GlobalVariables.useValues();
  const queryClient = useQueryClient();
  return useQuery(
    ['payment_link', args],
    () => getOverdueChargePaymentLinkGET(Constants, args, handlers),
    {
      refetchInterval,
      onSuccess: () => queryClient.invalidateQueries(['payment_links']),
    }
  );
};

export const FetchGetOverdueChargePaymentLinkGET = ({
  children,
  onData = () => {},
  handlers = {},
  refetchInterval,
  order_id,
}) => {
  const Constants = GlobalVariables.useValues();
  const isFocused = useIsFocused();
  const prevIsFocused = usePrevious(isFocused);

  const {
    isLoading: loading,
    data,
    error,
    refetch,
  } = useGetOverdueChargePaymentLinkGET(
    { order_id },
    { refetchInterval, handlers: { onData, ...handlers } }
  );

  React.useEffect(() => {
    if (!prevIsFocused && isFocused) {
      refetch();
    }
  }, [isFocused, prevIsFocused]);

  React.useEffect(() => {
    if (error) {
      console.error('Fetch error: ' + error.status + ' ' + error.statusText);
      console.error(error);
    }
  }, [error]);
  return children({
    loading,
    data,
    error,
    refetchGetOverdueChargePaymentLink: refetch,
  });
};

export const getRidersForCustomerGET = (Constants, _args, handlers = {}) =>
  fetch(`https://x5uk-6qv5-rgut.n7c.xano.io/api:ic1H70PN/riders_for_customer`, {
    headers: {
      Accept: 'application/json',
      Authorization: Constants['ZRYD_AUTH_TOKEN'],
      'Content-Type': 'application/json',
    },
  }).then(res => handleResponse(res, handlers));

export const useGetRidersForCustomerGET = (
  args = {},
  { refetchInterval, handlers = {} } = {}
) => {
  const Constants = GlobalVariables.useValues();
  return useQuery(
    ['riders', args],
    () => getRidersForCustomerGET(Constants, args, handlers),
    {
      refetchInterval,
    }
  );
};

export const FetchGetRidersForCustomerGET = ({
  children,
  onData = () => {},
  handlers = {},
  refetchInterval,
}) => {
  const Constants = GlobalVariables.useValues();
  const isFocused = useIsFocused();
  const prevIsFocused = usePrevious(isFocused);

  const {
    isLoading: loading,
    data,
    error,
    refetch,
  } = useGetRidersForCustomerGET(
    {},
    { refetchInterval, handlers: { onData, ...handlers } }
  );

  React.useEffect(() => {
    if (!prevIsFocused && isFocused) {
      refetch();
    }
  }, [isFocused, prevIsFocused]);

  React.useEffect(() => {
    if (error) {
      console.error('Fetch error: ' + error.status + ' ' + error.statusText);
      console.error(error);
    }
  }, [error]);
  return children({
    loading,
    data,
    error,
    refetchGetRidersForCustomer: refetch,
  });
};

export const loginPOST = (Constants, { email, password }, handlers = {}) =>
  fetch(`https://x5uk-6qv5-rgut.n7c.xano.io/api:Sel4O0YE/auth/login`, {
    body: JSON.stringify({ email: email, password: password }),
    headers: { Accept: 'application/json', 'Content-Type': 'application/json' },
    method: 'POST',
  }).then(res => handleResponse(res, handlers));

export const useLoginPOST = (
  args = {},
  { refetchInterval, handlers = {} } = {}
) => {
  const Constants = GlobalVariables.useValues();
  const queryClient = useQueryClient();
  return useQuery(
    ['eRYDXanoUpgradedLoginPOST', args],
    () => loginPOST(Constants, args, handlers),
    {
      refetchInterval,
      onSuccess: () =>
        queryClient.invalidateQueries(['eRYDXanoUpgradedLoginPOSTS']),
    }
  );
};

export const FetchLoginPOST = ({
  children,
  onData = () => {},
  handlers = {},
  refetchInterval,
  email,
  password,
}) => {
  const Constants = GlobalVariables.useValues();
  const isFocused = useIsFocused();
  const prevIsFocused = usePrevious(isFocused);

  const {
    isLoading: loading,
    data,
    error,
    mutate: refetch,
  } = useLoginPOST(
    { email, password },
    { refetchInterval, handlers: { onData, ...handlers } }
  );

  React.useEffect(() => {
    if (!prevIsFocused && isFocused) {
      refetch();
    }
  }, [isFocused, prevIsFocused]);

  React.useEffect(() => {
    if (error) {
      console.error('Fetch error: ' + error.status + ' ' + error.statusText);
      console.error(error);
    }
  }, [error]);
  return children({ loading, data, error, refetchLogin: refetch });
};

export const onboardCustomerPUT = (
  Constants,
  { addr, customer_id, dob, gender, phone },
  handlers = {}
) =>
  fetch(
    `https://x5uk-6qv5-rgut.n7c.xano.io/api:ic1H70PN/onboard/${
      typeof customer_id === 'string'
        ? customer_id
        : JSON.stringify(customer_id ?? '')
    }`,
    {
      body: JSON.stringify({
        customer_id: customer_id,
        address: addr,
        phone_number: phone,
        dob: dob,
        gender: gender,
      }),
      headers: {
        Accept: 'application/json',
        Authorization: Constants['ZRYD_AUTH_TOKEN'],
        'Content-Type': 'application/json',
      },
      method: 'PUT',
    }
  ).then(res => handleResponse(res, handlers));

export const useOnboardCustomerPUT = (
  initialArgs = {},
  { handlers = {} } = {}
) => {
  const queryClient = useQueryClient();
  const Constants = GlobalVariables.useValues();
  return useMutation(
    args =>
      onboardCustomerPUT(Constants, { ...initialArgs, ...args }, handlers),
    {
      onError: (err, variables, { previousValue }) => {
        if (previousValue) {
          return queryClient.setQueryData('user', previousValue);
        }
      },
      onSettled: () => {
        queryClient.invalidateQueries('user');
        queryClient.invalidateQueries('users');
      },
    }
  );
};

export const resetPasswordPOST = (
  Constants,
  { email, password },
  handlers = {}
) =>
  fetch(`https://x5uk-6qv5-rgut.n7c.xano.io/reset_password`, {
    body: JSON.stringify({ email: email, password: password }),
    headers: { Accept: 'application/json', 'Content-Type': 'application/json' },
    method: 'POST',
  }).then(res => handleResponse(res, handlers));

export const useResetPasswordPOST = (
  args = {},
  { refetchInterval, handlers = {} } = {}
) => {
  const Constants = GlobalVariables.useValues();
  const queryClient = useQueryClient();
  return useQuery(
    ['eRYDXanoUpgradedResetPasswordPOST', args],
    () => resetPasswordPOST(Constants, args, handlers),
    {
      refetchInterval,
      onSuccess: () =>
        queryClient.invalidateQueries(['eRYDXanoUpgradedResetPasswordPOSTS']),
    }
  );
};

export const FetchResetPasswordPOST = ({
  children,
  onData = () => {},
  handlers = {},
  refetchInterval,
  email,
  password,
}) => {
  const Constants = GlobalVariables.useValues();
  const isFocused = useIsFocused();
  const prevIsFocused = usePrevious(isFocused);

  const {
    isLoading: loading,
    data,
    error,
    refetch,
  } = useResetPasswordPOST(
    { email, password },
    { refetchInterval, handlers: { onData, ...handlers } }
  );

  React.useEffect(() => {
    if (!prevIsFocused && isFocused) {
      refetch();
    }
  }, [isFocused, prevIsFocused]);

  React.useEffect(() => {
    if (error) {
      console.error('Fetch error: ' + error.status + ' ' + error.statusText);
      console.error(error);
    }
  }, [error]);
  return children({ loading, data, error, refetchResetPassword: refetch });
};

export const returnVehiclePUT = (Constants, { sku, status }, handlers = {}) =>
  fetch(
    `https://x5uk-6qv5-rgut.n7c.xano.io/api:Z6kR7IeV/vehicle_rental/dissociate`,
    {
      body: JSON.stringify({ sku: sku, unit_status: status }),
      headers: {
        Accept: 'application/json',
        Authorization: Constants['ZRYD_AUTH_TOKEN'],
        'Content-Type': 'application/json',
      },
      method: 'PUT',
    }
  ).then(res => handleResponse(res, handlers));

export const useReturnVehiclePUT = (
  initialArgs = {},
  { handlers = {} } = {}
) => {
  const queryClient = useQueryClient();
  const Constants = GlobalVariables.useValues();
  return useMutation(
    args => returnVehiclePUT(Constants, { ...initialArgs, ...args }, handlers),
    {
      onError: (err, variables, { previousValue }) => {
        if (previousValue) {
          return queryClient.setQueryData('order_items', previousValue);
        }
      },
      onSettled: () => {
        queryClient.invalidateQueries('order_item');
        queryClient.invalidateQueries('order_items');
      },
    }
  );
};

export const signUpPOST = (
  Constants,
  { email, firstName, lastName, password, role },
  handlers = {}
) =>
  fetch(`https://x5uk-6qv5-rgut.n7c.xano.io/api:Sel4O0YE/auth/signup`, {
    body: JSON.stringify({
      First_Name: firstName,
      email: email,
      password: password,
      Last_Name: lastName,
      role: role,
    }),
    headers: { Accept: 'application/json', 'Content-Type': 'application/json' },
    method: 'POST',
  }).then(res => handleResponse(res, handlers));

export const useSignUpPOST = (
  args = {},
  { refetchInterval, handlers = {} } = {}
) => {
  const Constants = GlobalVariables.useValues();
  const queryClient = useQueryClient();
  return useQuery(
    ['eRYDXanoUpgradedSignUpPOST', args],
    () => signUpPOST(Constants, args, handlers),
    {
      refetchInterval,
      onSuccess: () =>
        queryClient.invalidateQueries(['eRYDXanoUpgradedSignUpPOSTS']),
    }
  );
};

export const FetchSignUpPOST = ({
  children,
  onData = () => {},
  handlers = {},
  refetchInterval,
  email,
  firstName,
  lastName,
  password,
  role,
}) => {
  const Constants = GlobalVariables.useValues();
  const isFocused = useIsFocused();
  const prevIsFocused = usePrevious(isFocused);

  const {
    isLoading: loading,
    data,
    error,
    mutate: refetch,
  } = useSignUpPOST(
    { email, firstName, lastName, password, role },
    { refetchInterval, handlers: { onData, ...handlers } }
  );

  React.useEffect(() => {
    if (!prevIsFocused && isFocused) {
      refetch();
    }
  }, [isFocused, prevIsFocused]);

  React.useEffect(() => {
    if (error) {
      console.error('Fetch error: ' + error.status + ' ' + error.statusText);
      console.error(error);
    }
  }, [error]);
  return children({ loading, data, error, refetchSignUp: refetch });
};

export const updateVehicleLocationPUT = (Constants, { sku }, handlers = {}) =>
  fetch(
    `https://x5uk-6qv5-rgut.n7c.xano.io/api:Z6kR7IeV/vehicle/assign/${
      typeof sku === 'string' ? sku : JSON.stringify(sku ?? '')
    }`,
    {
      headers: {
        Accept: 'application/json',
        Authorization: Constants['ZRYD_AUTH_TOKEN'],
        'Content-Type': 'application/json',
      },
      method: 'PUT',
    }
  ).then(res => handleResponse(res, handlers));

export const useUpdateVehicleLocationPUT = (
  initialArgs = {},
  { handlers = {} } = {}
) => {
  const queryClient = useQueryClient();
  const Constants = GlobalVariables.useValues();
  return useMutation(
    args =>
      updateVehicleLocationPUT(
        Constants,
        { ...initialArgs, ...args },
        handlers
      ),
    {
      onError: (err, variables, { previousValue }) => {
        if (previousValue) {
          return queryClient.setQueryData('vehicle', previousValue);
        }
      },
      onSettled: () => {
        queryClient.invalidateQueries('vehicle');
        queryClient.invalidateQueries('vehicles');
      },
    }
  );
};

export const updateCustomerProfilePUT = (
  Constants,
  { addr, customer_id, dob, firstName, gender, lastName, phoneNumber },
  handlers = {}
) =>
  fetch(
    `https://x5uk-6qv5-rgut.n7c.xano.io/api:ic1H70PN/customer/${
      typeof customer_id === 'string'
        ? customer_id
        : JSON.stringify(customer_id ?? '')
    }`,
    {
      body: JSON.stringify({
        dob: dob,
        first_name: firstName,
        last_name: lastName,
        gender: gender,
        address: addr,
        phone_number: phoneNumber,
      }),
      headers: {
        Accept: 'application/json',
        Authorization: Constants['ZRYD_AUTH_TOKEN'],
        'Content-Type': 'application/json',
      },
      method: 'PUT',
    }
  ).then(res => handleResponse(res, handlers));

export const useUpdateCustomerProfilePUT = (
  initialArgs = {},
  { handlers = {} } = {}
) => {
  const queryClient = useQueryClient();
  const Constants = GlobalVariables.useValues();
  return useMutation(
    args =>
      updateCustomerProfilePUT(
        Constants,
        { ...initialArgs, ...args },
        handlers
      ),
    {
      onError: (err, variables, { previousValue }) => {
        if (previousValue) {
          return queryClient.setQueryData('user', previousValue);
        }
      },
      onSettled: () => {
        queryClient.invalidateQueries('user');
        queryClient.invalidateQueries('users');
      },
    }
  );
};

export const uploadRiderSignaturePOST = (
  Constants,
  { image, rider_id },
  handlers = {}
) =>
  fetch(
    `https://x5uk-6qv5-rgut.n7c.xano.io/api:ic1H70PN/upload/rider_signature`,
    {
      body: JSON.stringify({ content: image, rider_id: rider_id }),
      headers: {
        Accept: 'application/json',
        Authorization: Constants['ZRYD_AUTH_TOKEN'],
        'Content-Type': 'application/json',
      },
      method: 'POST',
    }
  ).then(res => handleResponse(res, handlers));

export const useUploadRiderSignaturePOST = (
  initialArgs = {},
  { handlers = {} } = {}
) => {
  const queryClient = useQueryClient();
  const Constants = GlobalVariables.useValues();
  return useMutation(
    args =>
      uploadRiderSignaturePOST(
        Constants,
        { ...initialArgs, ...args },
        handlers
      ),
    {
      onError: (err, variables, { previousValue }) => {
        if (previousValue) {
          return queryClient.setQueryData('rider', previousValue);
        }
      },
      onSettled: () => {
        queryClient.invalidateQueries('rider');
        queryClient.invalidateQueries('riders');
      },
    }
  );
};

export const FetchUploadRiderSignaturePOST = ({
  children,
  onData = () => {},
  handlers = {},
  refetchInterval,
  image,
  rider_id,
}) => {
  const Constants = GlobalVariables.useValues();
  const isFocused = useIsFocused();
  const prevIsFocused = usePrevious(isFocused);

  const {
    isLoading: loading,
    data,
    error,
    mutate: refetch,
  } = useUploadRiderSignaturePOST(
    { image, rider_id },
    { refetchInterval, handlers: { onData, ...handlers } }
  );

  React.useEffect(() => {
    if (!prevIsFocused && isFocused) {
      refetch();
    }
  }, [isFocused, prevIsFocused]);

  React.useEffect(() => {
    if (error) {
      console.error('Fetch error: ' + error.status + ' ' + error.statusText);
      console.error(error);
    }
  }, [error]);
  return children({
    loading,
    data,
    error,
    refetchUploadRiderSignature: refetch,
  });
};

export const uploadSignaturePOST = (Constants, { image }, handlers = {}) =>
  fetch(`https://x5uk-6qv5-rgut.n7c.xano.io/api:ic1H70PN/upload/signature`, {
    body: JSON.stringify({ content: image }),
    headers: {
      Accept: 'application/json',
      Authorization: Constants['ZRYD_AUTH_TOKEN'],
      'Content-Type': 'application/json',
    },
    method: 'POST',
  }).then(res => handleResponse(res, handlers));

export const useUploadSignaturePOST = (
  initialArgs = {},
  { handlers = {} } = {}
) => {
  const queryClient = useQueryClient();
  const Constants = GlobalVariables.useValues();
  return useMutation(
    args =>
      uploadSignaturePOST(Constants, { ...initialArgs, ...args }, handlers),
    {
      onError: (err, variables, { previousValue }) => {
        if (previousValue) {
          return queryClient.setQueryData('user', previousValue);
        }
      },
      onSettled: () => {
        queryClient.invalidateQueries('user');
        queryClient.invalidateQueries('users');
      },
    }
  );
};

export const FetchUploadSignaturePOST = ({
  children,
  onData = () => {},
  handlers = {},
  refetchInterval,
  image,
}) => {
  const Constants = GlobalVariables.useValues();
  const isFocused = useIsFocused();
  const prevIsFocused = usePrevious(isFocused);

  const {
    isLoading: loading,
    data,
    error,
    mutate: refetch,
  } = useUploadSignaturePOST(
    { image },
    { refetchInterval, handlers: { onData, ...handlers } }
  );

  React.useEffect(() => {
    if (!prevIsFocused && isFocused) {
      refetch();
    }
  }, [isFocused, prevIsFocused]);

  React.useEffect(() => {
    if (error) {
      console.error('Fetch error: ' + error.status + ' ' + error.statusText);
      console.error(error);
    }
  }, [error]);
  return children({ loading, data, error, refetchUploadSignature: refetch });
};

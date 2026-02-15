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
import {
  encodeQueryParam,
  renderParam,
  renderQueryString,
} from '../utils/encodeQueryParam';
import * as GlobalVariables from '../config/GlobalVariableContext';

const cleanHeaders = headers =>
  Object.fromEntries(Object.entries(headers).filter(kv => kv[1] != null));

export const addPassengerPOST = async (
  Constants,
  { bs64, fName, lName },
  handlers = {}
) => {
  const url = `https://x5uk-6qv5-rgut.n7c.xano.io/api:Sel4O0YE/passenger`;
  const options = {
    body: JSON.stringify({
      first_name: fName,
      last_name: lName,
      signatureBS64: bs64,
    }),
    headers: cleanHeaders({
      Accept: 'application/json',
      Authorization: Constants['ZRYD_AUTH_TOKEN'],
      'Content-Type': 'application/json',
      'X-Data-Source': Constants['ENV'],
    }),
    method: 'POST',
  };
  const res = await fetch(url, options);
  return handleResponse(res, handlers);
};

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
  refetchOnWindowFocus,
  refetchOnMount,
  refetchOnReconnect,
  retry,
  staleTime,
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
    {
      refetchInterval,
      refetchOnWindowFocus,
      refetchOnMount,
      refetchOnReconnect,
      retry,
      staleTime,
      handlers: { onData, ...handlers },
    }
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

export const addRyderPOST = async (
  Constants,
  {
    bs64,
    dlNum,
    email,
    isAdult,
    pFName,
    pLName,
    parent_id,
    phone,
    rFName,
    rLName,
  },
  handlers = {}
) => {
  const url = `https://x5uk-6qv5-rgut.n7c.xano.io/api:Sel4O0YE/rider`;
  const options = {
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
      parent_id: parent_id,
    }),
    headers: cleanHeaders({
      Accept: 'application/json',
      Authorization: Constants['ZRYD_AUTH_TOKEN'],
      'Content-Type': 'application/json',
      'X-Data-Source': Constants['ENV'],
    }),
    method: 'POST',
  };
  const res = await fetch(url, options);
  return handleResponse(res, handlers);
};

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
  refetchOnWindowFocus,
  refetchOnMount,
  refetchOnReconnect,
  retry,
  staleTime,
  bs64,
  dlNum,
  email,
  isAdult,
  pFName,
  pLName,
  parent_id,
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
    {
      bs64,
      dlNum,
      email,
      isAdult,
      pFName,
      pLName,
      parent_id,
      phone,
      rFName,
      rLName,
    },
    {
      refetchInterval,
      refetchOnWindowFocus,
      refetchOnMount,
      refetchOnReconnect,
      retry,
      staleTime,
      handlers: { onData, ...handlers },
    }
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

export const addNewRyderWaverGET = async (
  Constants,
  { fname, isMinor, lname, minorFname, minorLname, myMinor },
  handlers = {}
) => {
  const paramsDict = {};
  if (lname !== undefined) {
    paramsDict['lname'] = renderParam(lname);
  }
  if (fname !== undefined) {
    paramsDict['fname'] = renderParam(fname);
  }
  if (myMinor !== undefined) {
    paramsDict['my_minor'] = renderParam(myMinor);
  }
  if (isMinor !== undefined) {
    paramsDict['is_minor'] = renderParam(isMinor);
  }
  if (minorFname !== undefined) {
    paramsDict['minor_fname'] = renderParam(minorFname);
  }
  if (minorLname !== undefined) {
    paramsDict['minor_lname'] = renderParam(minorLname);
  }
  const url = `https://x5uk-6qv5-rgut.n7c.xano.io/api:ic1H70PN/add_ryder_waver${renderQueryString(
    paramsDict
  )}`;
  const options = {
    headers: cleanHeaders({
      Accept: 'application/json',
      Authorization: Constants['ZRYD_AUTH_TOKEN'],
      'Content-Type': 'application/json',
      'X-Data-Source': Constants['ENV'],
    }),
  };
  const res = await fetch(url, options);
  return handleResponse(res, handlers);
};

export const useAddNewRyderWaverGET = (
  args = {},
  {
    refetchInterval,
    refetchOnWindowFocus,
    refetchOnMount,
    refetchOnReconnect,
    retry,
    staleTime,
    handlers = {},
  } = {}
) => {
  const Constants = GlobalVariables.useValues();
  const queryClient = useQueryClient();
  return useQuery(
    ['waiver', args],
    () => addNewRyderWaverGET(Constants, args, handlers),
    {
      refetchInterval,
      refetchOnWindowFocus,
      refetchOnMount,
      refetchOnReconnect,
      retry,
      staleTime,
      onSuccess: () => queryClient.invalidateQueries(['waivers']),
    }
  );
};

export const FetchAddNewRyderWaverGET = ({
  children,
  onData = () => {},
  handlers = {},
  refetchInterval,
  refetchOnWindowFocus,
  refetchOnMount,
  refetchOnReconnect,
  retry,
  staleTime,
  fname,
  isMinor,
  lname,
  minorFname,
  minorLname,
  myMinor,
}) => {
  const Constants = GlobalVariables.useValues();
  const isFocused = useIsFocused();
  const prevIsFocused = usePrevious(isFocused);

  const {
    isLoading: loading,
    data,
    error,
    refetch,
  } = useAddNewRyderWaverGET(
    { fname, isMinor, lname, minorFname, minorLname, myMinor },
    {
      refetchInterval,
      refetchOnWindowFocus,
      refetchOnMount,
      refetchOnReconnect,
      retry,
      staleTime,
      handlers: { onData, ...handlers },
    }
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
  return children({ loading, data, error, refetchAddNewRyderWaver: refetch });
};

export const addOrEditAddressPOST = async (
  Constants,
  { address_id, city, coutnry, line_1, line_2, postal_code, state },
  handlers = {}
) => {
  const url = `https://x5uk-6qv5-rgut.n7c.xano.io/api:ic1H70PN/onboard/address`;
  const options = {
    body: JSON.stringify({
      line_1: line_1,
      line_2: line_2,
      city: city,
      state: state,
      postal_code: postal_code,
      country: coutnry,
      address_id: address_id,
    }),
    headers: cleanHeaders({
      Accept: 'application/json',
      Authorization: Constants['ZRYD_AUTH_TOKEN'],
      'Content-Type': 'application/json',
      'X-Data-Source': Constants['ENV'],
    }),
    method: 'POST',
  };
  const res = await fetch(url, options);
  return handleResponse(res, handlers);
};

export const useAddOrEditAddressPOST = (
  initialArgs = {},
  { handlers = {} } = {}
) => {
  const queryClient = useQueryClient();
  const Constants = GlobalVariables.useValues();
  return useMutation(
    args =>
      addOrEditAddressPOST(Constants, { ...initialArgs, ...args }, handlers),
    {
      onError: (err, variables, { previousValue }) => {
        if (previousValue) {
          return queryClient.setQueryData('address', previousValue);
        }
      },
      onSettled: () => {
        queryClient.invalidateQueries('address');
        queryClient.invalidateQueries('addresses');
      },
    }
  );
};

export const FetchAddOrEditAddressPOST = ({
  children,
  onData = () => {},
  handlers = {},
  refetchInterval,
  refetchOnWindowFocus,
  refetchOnMount,
  refetchOnReconnect,
  retry,
  staleTime,
  address_id,
  city,
  coutnry,
  line_1,
  line_2,
  postal_code,
  state,
}) => {
  const Constants = GlobalVariables.useValues();
  const isFocused = useIsFocused();
  const prevIsFocused = usePrevious(isFocused);

  const {
    isLoading: loading,
    data,
    error,
    mutate: refetch,
  } = useAddOrEditAddressPOST(
    { address_id, city, coutnry, line_1, line_2, postal_code, state },
    {
      refetchInterval,
      refetchOnWindowFocus,
      refetchOnMount,
      refetchOnReconnect,
      retry,
      staleTime,
      handlers: { onData, ...handlers },
    }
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
  return children({ loading, data, error, refetchAddOrEditAddress: refetch });
};

export const assignRentalVehiclePUT = async (
  Constants,
  { sku, vehicle_rental_id },
  handlers = {}
) => {
  const url = `https://x5uk-6qv5-rgut.n7c.xano.io/api:Z6kR7IeV/vehicle_rental/assign/${encodeQueryParam(
    vehicle_rental_id
  )}`;
  const options = {
    body: JSON.stringify({ sku: sku }),
    headers: cleanHeaders({
      Accept: 'application/json',
      Authorization: Constants['ZRYD_AUTH_TOKEN'],
      'Content-Type': 'application/json',
      'X-Data-Source': Constants['ENV'],
    }),
    method: 'PUT',
  };
  const res = await fetch(url, options);
  return handleResponse(res, handlers);
};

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

export const assignRiderPOST = async (
  Constants,
  { durationHour, modelArr, source_id },
  handlers = {}
) => {
  const url = `https://x5uk-6qv5-rgut.n7c.xano.io/api:ic1H70PN/assign_rider`;
  const options = {
    body: JSON.stringify({
      rent_duration: durationHour,
      vehiclesArr: modelArr,
      source_id: source_id,
    }),
    headers: cleanHeaders({
      Accept: 'application/json',
      Authorization: Constants['ZRYD_AUTH_TOKEN'],
      'Content-Type': 'application/json',
      'X-Data-Source': Constants['ENV'],
    }),
    method: 'POST',
  };
  const res = await fetch(url, options);
  return handleResponse(res, handlers);
};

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
  refetchOnWindowFocus,
  refetchOnMount,
  refetchOnReconnect,
  retry,
  staleTime,
  durationHour,
  modelArr,
  source_id,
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
    { durationHour, modelArr, source_id },
    {
      refetchInterval,
      refetchOnWindowFocus,
      refetchOnMount,
      refetchOnReconnect,
      retry,
      staleTime,
      handlers: { onData, ...handlers },
    }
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

export const assignOrderToEmployeePUT = async (
  Constants,
  { order_id },
  handlers = {}
) => {
  const url = `https://x5uk-6qv5-rgut.n7c.xano.io/api:Z6kR7IeV/order/${encodeQueryParam(
    order_id
  )}`;
  const options = {
    headers: cleanHeaders({
      Accept: 'application/json',
      Authorization: Constants['ZRYD_AUTH_TOKEN'],
      'Content-Type': 'application/json',
      'X-Data-Source': Constants['ENV'],
    }),
    method: 'PUT',
  };
  const res = await fetch(url, options);
  return handleResponse(res, handlers);
};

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

export const attemptFailedPaymentPOST = async (
  Constants,
  { order_id, pm },
  handlers = {}
) => {
  const url = `https://x5uk-6qv5-rgut.n7c.xano.io/api:Sel4O0YE/attempt_failed_payment/${encodeQueryParam(
    order_id
  )}`;
  const options = {
    body: JSON.stringify({ order_id: order_id, payment_method: pm }),
    headers: cleanHeaders({
      Accept: 'application/json',
      Authorization: Constants['ZRYD_AUTH_TOKEN'],
      'Content-Type': 'application/json',
      'X-Data-Source': Constants['ENV'],
    }),
    method: 'POST',
  };
  const res = await fetch(url, options);
  return handleResponse(res, handlers);
};

export const useAttemptFailedPaymentPOST = (
  initialArgs = {},
  { handlers = {} } = {}
) => {
  const queryClient = useQueryClient();
  const Constants = GlobalVariables.useValues();
  return useMutation(
    args =>
      attemptFailedPaymentPOST(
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

export const FetchAttemptFailedPaymentPOST = ({
  children,
  onData = () => {},
  handlers = {},
  refetchInterval,
  refetchOnWindowFocus,
  refetchOnMount,
  refetchOnReconnect,
  retry,
  staleTime,
  order_id,
  pm,
}) => {
  const Constants = GlobalVariables.useValues();
  const isFocused = useIsFocused();
  const prevIsFocused = usePrevious(isFocused);

  const {
    isLoading: loading,
    data,
    error,
    mutate: refetch,
  } = useAttemptFailedPaymentPOST(
    { order_id, pm },
    {
      refetchInterval,
      refetchOnWindowFocus,
      refetchOnMount,
      refetchOnReconnect,
      retry,
      staleTime,
      handlers: { onData, ...handlers },
    }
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
    refetchAttemptFailedPayment: refetch,
  });
};

export const authMeGET = async (Constants, _args, handlers = {}) => {
  const url = `https://x5uk-6qv5-rgut.n7c.xano.io/api:Sel4O0YE/auth/me`;
  const options = {
    headers: cleanHeaders({
      Accept: 'application/json',
      Authorization: Constants['ZRYD_AUTH_TOKEN'],
      'Content-Type': 'application/json',
      'X-Data-Source': Constants['ENV'],
    }),
  };
  const res = await fetch(url, options);
  return handleResponse(res, handlers);
};

export const useAuthMeGET = (
  args = {},
  {
    refetchInterval,
    refetchOnWindowFocus,
    refetchOnMount,
    refetchOnReconnect,
    retry,
    staleTime,
    handlers = {},
  } = {}
) => {
  const Constants = GlobalVariables.useValues();
  const queryClient = useQueryClient();
  return useQuery(['user', args], () => authMeGET(Constants, args, handlers), {
    refetchInterval,
    refetchOnWindowFocus,
    refetchOnMount,
    refetchOnReconnect,
    retry,
    staleTime,
    onSuccess: () => queryClient.invalidateQueries(['users']),
  });
};

export const FetchAuthMeGET = ({
  children,
  onData = () => {},
  handlers = {},
  refetchInterval,
  refetchOnWindowFocus,
  refetchOnMount,
  refetchOnReconnect,
  retry,
  staleTime,
}) => {
  const Constants = GlobalVariables.useValues();
  const isFocused = useIsFocused();
  const prevIsFocused = usePrevious(isFocused);

  const {
    isLoading: loading,
    data,
    error,
    refetch,
  } = useAuthMeGET(
    {},
    {
      refetchInterval,
      refetchOnWindowFocus,
      refetchOnMount,
      refetchOnReconnect,
      retry,
      staleTime,
      handlers: { onData, ...handlers },
    }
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
  return children({ loading, data, error, refetchAuthMe: refetch });
};

export const cancelAOrderFromEmployeePUT = async (
  Constants,
  { order_id },
  handlers = {}
) => {
  const url = `https://x5uk-6qv5-rgut.n7c.xano.io/api:Z6kR7IeV/cancleOrderFromEmployee`;
  const options = {
    body: JSON.stringify({ order_id: order_id }),
    headers: cleanHeaders({
      Accept: 'application/json',
      'Content-Type': 'application/json',
      'X-Data-Source': Constants['ENV'],
    }),
    method: 'PUT',
  };
  const res = await fetch(url, options);
  return handleResponse(res, handlers);
};

export const useCancelAOrderFromEmployeePUT = (
  initialArgs = {},
  { handlers = {} } = {}
) => {
  const queryClient = useQueryClient();
  const Constants = GlobalVariables.useValues();
  return useMutation(
    args =>
      cancelAOrderFromEmployeePUT(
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

export const cancelOrderPUT = async (
  Constants,
  { order_id },
  handlers = {}
) => {
  const url = `https://x5uk-6qv5-rgut.n7c.xano.io/api:ic1H70PN/cancel_order/${encodeQueryParam(
    order_id
  )}`;
  const options = {
    headers: cleanHeaders({
      Accept: 'application/json',
      Authorization: Constants['ZRYD_AUTH_TOKEN'],
      'Content-Type': 'application/json',
      'X-Data-Source': Constants['ENV'],
    }),
    method: 'PUT',
  };
  const res = await fetch(url, options);
  return handleResponse(res, handlers);
};

export const useCancelOrderPUT = (initialArgs = {}, { handlers = {} } = {}) => {
  const queryClient = useQueryClient();
  const Constants = GlobalVariables.useValues();
  return useMutation(
    args => cancelOrderPUT(Constants, { ...initialArgs, ...args }, handlers),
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

export const changeDurationOfAndOrderPUT = async (
  Constants,
  { newTime, order_id },
  handlers = {}
) => {
  const url = `https://x5uk-6qv5-rgut.n7c.xano.io/api:Z6kR7IeV/changeTimeForOrders`;
  const options = {
    body: JSON.stringify({ order_id: order_id, newTime: newTime }),
    headers: cleanHeaders({
      Accept: 'application/json',
      Authorization: Constants['ZRYD_AUTH_TOKEN'],
      'Content-Type': 'application/json',
      'X-Data-Source': Constants['ENV'],
    }),
    method: 'PUT',
  };
  const res = await fetch(url, options);
  return handleResponse(res, handlers);
};

export const useChangeDurationOfAndOrderPUT = (
  initialArgs = {},
  { handlers = {} } = {}
) => {
  const queryClient = useQueryClient();
  const Constants = GlobalVariables.useValues();
  return useMutation(
    args =>
      changeDurationOfAndOrderPUT(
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

export const checkVeriffStatusGET = async (
  Constants,
  { session_id },
  handlers = {}
) => {
  const url = `https://x5uk-6qv5-rgut.n7c.xano.io/api:ic1H70PN/verification_status/${encodeQueryParam(
    session_id
  )}`;
  const options = {
    headers: cleanHeaders({
      Accept: 'application/json',
      'Content-Type': 'application/json',
      'X-Data-Source': Constants['ENV'],
    }),
  };
  const res = await fetch(url, options);
  return handleResponse(res, handlers);
};

export const useCheckVeriffStatusGET = (
  args = {},
  {
    refetchInterval,
    refetchOnWindowFocus,
    refetchOnMount,
    refetchOnReconnect,
    retry,
    staleTime,
    handlers = {},
  } = {}
) => {
  const Constants = GlobalVariables.useValues();
  const queryClient = useQueryClient();
  return useQuery(
    ['verification', args],
    () => checkVeriffStatusGET(Constants, args, handlers),
    {
      refetchInterval,
      refetchOnWindowFocus,
      refetchOnMount,
      refetchOnReconnect,
      retry,
      staleTime,
      onSuccess: () => queryClient.invalidateQueries(['verifications']),
    }
  );
};

export const FetchCheckVeriffStatusGET = ({
  children,
  onData = () => {},
  handlers = {},
  refetchInterval,
  refetchOnWindowFocus,
  refetchOnMount,
  refetchOnReconnect,
  retry,
  staleTime,
  session_id,
}) => {
  const Constants = GlobalVariables.useValues();
  const isFocused = useIsFocused();
  const prevIsFocused = usePrevious(isFocused);

  const {
    isLoading: loading,
    data,
    error,
    refetch,
  } = useCheckVeriffStatusGET(
    { session_id },
    {
      refetchInterval,
      refetchOnWindowFocus,
      refetchOnMount,
      refetchOnReconnect,
      retry,
      staleTime,
      handlers: { onData, ...handlers },
    }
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
  return children({ loading, data, error, refetchCheckVeriffStatus: refetch });
};

export const createOrderPOST = async (
  Constants,
  { amount, customerId, locationId },
  handlers = {}
) => {
  const url = `https://x5uk-6qv5-rgut.n7c.xano.io/api:Sel4O0YE/order`;
  const options = {
    body: JSON.stringify({
      location_id: locationId,
      customer_id: customerId,
      Amount: amount,
    }),
    headers: cleanHeaders({
      Accept: 'application/json',
      Authorization: Constants['ZRYD_AUTH_TOKEN'],
      'Content-Type': 'application/json',
      'X-Data-Source': Constants['ENV'],
    }),
    method: 'POST',
  };
  const res = await fetch(url, options);
  return handleResponse(res, handlers);
};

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
  refetchOnWindowFocus,
  refetchOnMount,
  refetchOnReconnect,
  retry,
  staleTime,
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
    {
      refetchInterval,
      refetchOnWindowFocus,
      refetchOnMount,
      refetchOnReconnect,
      retry,
      staleTime,
      handlers: { onData, ...handlers },
    }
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

export const createCardPOST = async (
  Constants,
  { month, source_id, year },
  handlers = {}
) => {
  const url = `https://x5uk-6qv5-rgut.n7c.xano.io/api:BZFYZVLj/cards`;
  const options = {
    body: JSON.stringify({
      exp_year: year,
      exp_month: month,
      source_id: source_id,
    }),
    headers: cleanHeaders({
      Accept: 'application/json',
      Authorization: Constants['ZRYD_AUTH_TOKEN'],
      'Content-Type': 'application/json',
      'X-Data-Source': Constants['ENV'],
    }),
    method: 'POST',
  };
  const res = await fetch(url, options);
  return handleResponse(res, handlers);
};

export const useCreateCardPOST = (initialArgs = {}, { handlers = {} } = {}) => {
  const queryClient = useQueryClient();
  const Constants = GlobalVariables.useValues();
  return useMutation(
    args => createCardPOST(Constants, { ...initialArgs, ...args }, handlers),
    {
      onError: (err, variables, { previousValue }) => {
        if (previousValue) {
          return queryClient.setQueryData('card', previousValue);
        }
      },
      onSettled: () => {
        queryClient.invalidateQueries('card');
        queryClient.invalidateQueries('cards');
      },
    }
  );
};

export const FetchCreateCardPOST = ({
  children,
  onData = () => {},
  handlers = {},
  refetchInterval,
  refetchOnWindowFocus,
  refetchOnMount,
  refetchOnReconnect,
  retry,
  staleTime,
  month,
  source_id,
  year,
}) => {
  const Constants = GlobalVariables.useValues();
  const isFocused = useIsFocused();
  const prevIsFocused = usePrevious(isFocused);

  const {
    isLoading: loading,
    data,
    error,
    mutate: refetch,
  } = useCreateCardPOST(
    { month, source_id, year },
    {
      refetchInterval,
      refetchOnWindowFocus,
      refetchOnMount,
      refetchOnReconnect,
      retry,
      staleTime,
      handlers: { onData, ...handlers },
    }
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
  return children({ loading, data, error, refetchCreateCard: refetch });
};

export const deactivateAccountDELETE = async (
  Constants,
  { user_id },
  handlers = {}
) => {
  const url = `https://x5uk-6qv5-rgut.n7c.xano.io/api:Sel4O0YE/user/${encodeQueryParam(
    user_id
  )}`;
  const options = {
    headers: cleanHeaders({
      Accept: 'application/json',
      Authorization: Constants['ZRYD_AUTH_TOKEN'],
      'Content-Type': 'application/json',
      'X-Data-Source': Constants['ENV'],
    }),
    method: 'DELETE',
  };
  const res = await fetch(url, options);
  return handleResponse(res, handlers);
};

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

export const deleteRiderDELETE = async (
  Constants,
  { rider_id },
  handlers = {}
) => {
  const url = `https://x5uk-6qv5-rgut.n7c.xano.io/api:Sel4O0YE/rider/${encodeQueryParam(
    rider_id
  )}`;
  const options = {
    headers: cleanHeaders({
      Accept: 'application/json',
      Authorization: Constants['ZRYD_AUTH_TOKEN'],
      'Content-Type': 'application/json',
      'X-Data-Source': Constants['ENV'],
    }),
    method: 'DELETE',
  };
  const res = await fetch(url, options);
  return handleResponse(res, handlers);
};

export const useDeleteRiderDELETE = (
  initialArgs = {},
  { handlers = {} } = {}
) => {
  const queryClient = useQueryClient();
  const Constants = GlobalVariables.useValues();
  return useMutation(
    args => deleteRiderDELETE(Constants, { ...initialArgs, ...args }, handlers),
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

export const dissociateFinalePOST = async (
  Constants,
  {
    damage_fee_cent,
    miantanance_note,
    overuse_cost_cents,
    overuse_note,
    rental_id,
    sku,
    unit_status,
  },
  handlers = {}
) => {
  const url = `https://x5uk-6qv5-rgut.n7c.xano.io/api:Z6kR7IeV/vehicle_rental/dissociate_final`;
  const options = {
    body: JSON.stringify({
      sku: sku,
      unit_status: unit_status,
      damage_fee_cent: damage_fee_cent,
      overuse_cost_cents: overuse_cost_cents,
      rental_id: rental_id,
      overuse_note: overuse_note,
      miantanance_note: miantanance_note,
    }),
    headers: cleanHeaders({
      Accept: 'application/json',
      Authorization: Constants['ZRYD_AUTH_TOKEN'],
      'Content-Type': 'application/json',
      'X-Data-Source': Constants['ENV'],
    }),
    method: 'POST',
  };
  const res = await fetch(url, options);
  return handleResponse(res, handlers);
};

export const useDissociateFinalePOST = (
  initialArgs = {},
  { handlers = {} } = {}
) => {
  const queryClient = useQueryClient();
  const Constants = GlobalVariables.useValues();
  return useMutation(
    args =>
      dissociateFinalePOST(Constants, { ...initialArgs, ...args }, handlers),
    {
      onError: (err, variables, { previousValue }) => {
        if (previousValue) {
          return queryClient.setQueryData('vehicle Rental', previousValue);
        }
      },
      onSettled: () => {
        queryClient.invalidateQueries('vehicle Rental');
        queryClient.invalidateQueries('vehicle Rentals');
      },
    }
  );
};

export const FetchDissociateFinalePOST = ({
  children,
  onData = () => {},
  handlers = {},
  refetchInterval,
  refetchOnWindowFocus,
  refetchOnMount,
  refetchOnReconnect,
  retry,
  staleTime,
  damage_fee_cent,
  miantanance_note,
  overuse_cost_cents,
  overuse_note,
  rental_id,
  sku,
  unit_status,
}) => {
  const Constants = GlobalVariables.useValues();
  const isFocused = useIsFocused();
  const prevIsFocused = usePrevious(isFocused);

  const {
    isLoading: loading,
    data,
    error,
    mutate: refetch,
  } = useDissociateFinalePOST(
    {
      damage_fee_cent,
      miantanance_note,
      overuse_cost_cents,
      overuse_note,
      rental_id,
      sku,
      unit_status,
    },
    {
      refetchInterval,
      refetchOnWindowFocus,
      refetchOnMount,
      refetchOnReconnect,
      retry,
      staleTime,
      handlers: { onData, ...handlers },
    }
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
  return children({ loading, data, error, refetchDissociateFinale: refetch });
};

export const editCustomerProfilePUT = async (
  Constants,
  { address, dob, first_name, gender, last_name, phone_number },
  handlers = {}
) => {
  const url = `https://x5uk-6qv5-rgut.n7c.xano.io/api:ic1H70PN/edit_customer_profile`;
  const options = {
    body: JSON.stringify({
      dob: dob,
      first_name: first_name,
      last_name: last_name,
      gender: gender,
      address: address,
      phone_number: phone_number,
    }),
    headers: cleanHeaders({
      Accept: 'application/json',
      Authorization: Constants['ZRYD_AUTH_TOKEN'],
      'Content-Type': 'application/json',
      'X-Data-Source': Constants['ENV'],
    }),
    method: 'PUT',
  };
  const res = await fetch(url, options);
  return handleResponse(res, handlers);
};

export const useEditCustomerProfilePUT = (
  initialArgs = {},
  { handlers = {} } = {}
) => {
  const queryClient = useQueryClient();
  const Constants = GlobalVariables.useValues();
  return useMutation(
    args =>
      editCustomerProfilePUT(Constants, { ...initialArgs, ...args }, handlers),
    {
      onError: (err, variables, { previousValue }) => {
        if (previousValue) {
          return queryClient.setQueryData('customer', previousValue);
        }
      },
      onSettled: () => {
        queryClient.invalidateQueries('customer');
        queryClient.invalidateQueries('customers');
      },
    }
  );
};

export const editEmployeeProfilePOST = async (
  Constants,
  { address, dob, first_name, last_name, phone },
  handlers = {}
) => {
  const url = `https://x5uk-6qv5-rgut.n7c.xano.io/api:Z6kR7IeV/edit_employee_profile`;
  const options = {
    body: JSON.stringify({
      address: address,
      phone_number: phone,
      dob: dob,
      first_name: first_name,
      last_name: last_name,
    }),
    headers: cleanHeaders({
      Accept: 'application/json',
      Authorization: Constants['ZRYD_AUTH_TOKEN'],
      'Content-Type': 'application/json',
      'X-Data-Source': Constants['ENV'],
    }),
    method: 'POST',
  };
  const res = await fetch(url, options);
  return handleResponse(res, handlers);
};

export const useEditEmployeeProfilePOST = (
  initialArgs = {},
  { handlers = {} } = {}
) => {
  const queryClient = useQueryClient();
  const Constants = GlobalVariables.useValues();
  return useMutation(
    args =>
      editEmployeeProfilePOST(Constants, { ...initialArgs, ...args }, handlers),
    {
      onError: (err, variables, { previousValue }) => {
        if (previousValue) {
          return queryClient.setQueryData('Employee', previousValue);
        }
      },
      onSettled: () => {
        queryClient.invalidateQueries('Employee');
        queryClient.invalidateQueries('Employees');
      },
    }
  );
};

export const FetchEditEmployeeProfilePOST = ({
  children,
  onData = () => {},
  handlers = {},
  refetchInterval,
  refetchOnWindowFocus,
  refetchOnMount,
  refetchOnReconnect,
  retry,
  staleTime,
  address,
  dob,
  first_name,
  last_name,
  phone,
}) => {
  const Constants = GlobalVariables.useValues();
  const isFocused = useIsFocused();
  const prevIsFocused = usePrevious(isFocused);

  const {
    isLoading: loading,
    data,
    error,
    mutate: refetch,
  } = useEditEmployeeProfilePOST(
    { address, dob, first_name, last_name, phone },
    {
      refetchInterval,
      refetchOnWindowFocus,
      refetchOnMount,
      refetchOnReconnect,
      retry,
      staleTime,
      handlers: { onData, ...handlers },
    }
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
    refetchEditEmployeeProfile: refetch,
  });
};

export const employeeAssignFinalGET = async (
  Constants,
  { order_id },
  handlers = {}
) => {
  const url = `https://x5uk-6qv5-rgut.n7c.xano.io/api:Z6kR7IeV/assign_final/${encodeQueryParam(
    order_id
  )}`;
  const options = {
    headers: cleanHeaders({
      Accept: 'application/json',
      Authorization: Constants['ZRYD_AUTH_TOKEN'],
      'Content-Type': 'application/json',
      'X-Data-Source': Constants['ENV'],
    }),
  };
  const res = await fetch(url, options);
  return handleResponse(res, handlers);
};

export const useEmployeeAssignFinalGET = (
  args = {},
  {
    refetchInterval,
    refetchOnWindowFocus,
    refetchOnMount,
    refetchOnReconnect,
    retry,
    staleTime,
    handlers = {},
  } = {}
) => {
  const Constants = GlobalVariables.useValues();
  const queryClient = useQueryClient();
  return useQuery(
    ['eRYDXanoEmployeeAssignFinalGET', args],
    () => employeeAssignFinalGET(Constants, args, handlers),
    {
      refetchInterval,
      refetchOnWindowFocus,
      refetchOnMount,
      refetchOnReconnect,
      retry,
      staleTime,
      onSuccess: () =>
        queryClient.invalidateQueries(['eRYDXanoEmployeeAssignFinalGETS']),
    }
  );
};

export const FetchEmployeeAssignFinalGET = ({
  children,
  onData = () => {},
  handlers = {},
  refetchInterval,
  refetchOnWindowFocus,
  refetchOnMount,
  refetchOnReconnect,
  retry,
  staleTime,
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
  } = useEmployeeAssignFinalGET(
    { order_id },
    {
      refetchInterval,
      refetchOnWindowFocus,
      refetchOnMount,
      refetchOnReconnect,
      retry,
      staleTime,
      handlers: { onData, ...handlers },
    }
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
    refetchEmployeeAssignFinal: refetch,
  });
};

export const employeeCancelAOrderPOST = async (
  Constants,
  { order_id },
  handlers = {}
) => {
  const url = `https://x5uk-6qv5-rgut.n7c.xano.io/api:Z6kR7IeV/cancel_order/${encodeQueryParam(
    order_id
  )}`;
  const options = {
    body: JSON.stringify({ key: 'value' }),
    headers: cleanHeaders({
      Accept: 'application/json',
      Authorization: Constants['ZRYD_AUTH_TOKEN'],
      'Content-Type': 'application/json',
      'X-Data-Source': Constants['ENV'],
    }),
    method: 'POST',
  };
  const res = await fetch(url, options);
  return handleResponse(res, handlers);
};

export const useEmployeeCancelAOrderPOST = (
  initialArgs = {},
  { handlers = {} } = {}
) => {
  const queryClient = useQueryClient();
  const Constants = GlobalVariables.useValues();
  return useMutation(
    args =>
      employeeCancelAOrderPOST(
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

export const FetchEmployeeCancelAOrderPOST = ({
  children,
  onData = () => {},
  handlers = {},
  refetchInterval,
  refetchOnWindowFocus,
  refetchOnMount,
  refetchOnReconnect,
  retry,
  staleTime,
  order_id,
}) => {
  const Constants = GlobalVariables.useValues();
  const isFocused = useIsFocused();
  const prevIsFocused = usePrevious(isFocused);

  const {
    isLoading: loading,
    data,
    error,
    mutate: refetch,
  } = useEmployeeCancelAOrderPOST(
    { order_id },
    {
      refetchInterval,
      refetchOnWindowFocus,
      refetchOnMount,
      refetchOnReconnect,
      retry,
      staleTime,
      handlers: { onData, ...handlers },
    }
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
    refetchEmployeeCancelAOrder: refetch,
  });
};

export const employeeRequestRefundPOST = async (
  Constants,
  { order_id, refund_reason, reund_amoount },
  handlers = {}
) => {
  const url = `https://x5uk-6qv5-rgut.n7c.xano.io/api:Z6kR7IeV/request_refund/${encodeQueryParam(
    order_id
  )}`;
  const options = {
    body: JSON.stringify({
      refund_reason: refund_reason,
      refund_amount_cents: reund_amoount,
      order_id: order_id,
    }),
    headers: cleanHeaders({
      Accept: 'application/json',
      Authorization: Constants['ZRYD_AUTH_TOKEN'],
      'Content-Type': 'application/json',
      'X-Data-Source': Constants['ENV'],
    }),
    method: 'POST',
  };
  const res = await fetch(url, options);
  return handleResponse(res, handlers);
};

export const useEmployeeRequestRefundPOST = (
  initialArgs = {},
  { handlers = {} } = {}
) => {
  const queryClient = useQueryClient();
  const Constants = GlobalVariables.useValues();
  return useMutation(
    args =>
      employeeRequestRefundPOST(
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

export const FetchEmployeeRequestRefundPOST = ({
  children,
  onData = () => {},
  handlers = {},
  refetchInterval,
  refetchOnWindowFocus,
  refetchOnMount,
  refetchOnReconnect,
  retry,
  staleTime,
  order_id,
  refund_reason,
  reund_amoount,
}) => {
  const Constants = GlobalVariables.useValues();
  const isFocused = useIsFocused();
  const prevIsFocused = usePrevious(isFocused);

  const {
    isLoading: loading,
    data,
    error,
    mutate: refetch,
  } = useEmployeeRequestRefundPOST(
    { order_id, refund_reason, reund_amoount },
    {
      refetchInterval,
      refetchOnWindowFocus,
      refetchOnMount,
      refetchOnReconnect,
      retry,
      staleTime,
      handlers: { onData, ...handlers },
    }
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
    refetchEmployeeRequestRefund: refetch,
  });
};

export const employeeStoreLoginPOST = async (
  Constants,
  { location_id },
  handlers = {}
) => {
  const url = `https://x5uk-6qv5-rgut.n7c.xano.io/api:Z6kR7IeV/store_login`;
  const options = {
    body: JSON.stringify({ store_id: location_id }),
    headers: cleanHeaders({
      Accept: 'application/json',
      Authorization: Constants['ZRYD_AUTH_TOKEN'],
      'Content-Type': 'application/json',
      'X-Data-Source': Constants['ENV'],
    }),
    method: 'POST',
  };
  const res = await fetch(url, options);
  return handleResponse(res, handlers);
};

export const useEmployeeStoreLoginPOST = (
  args = {},
  {
    refetchInterval,
    refetchOnWindowFocus,
    refetchOnMount,
    refetchOnReconnect,
    retry,
    staleTime,
    handlers = {},
  } = {}
) => {
  const Constants = GlobalVariables.useValues();
  const queryClient = useQueryClient();
  return useQuery(
    ['eRYDXanoEmployeeStoreLoginPOST', args],
    () => employeeStoreLoginPOST(Constants, args, handlers),
    {
      refetchInterval,
      refetchOnWindowFocus,
      refetchOnMount,
      refetchOnReconnect,
      retry,
      staleTime,
      onSuccess: () =>
        queryClient.invalidateQueries(['eRYDXanoEmployeeStoreLoginPOSTS']),
    }
  );
};

export const FetchEmployeeStoreLoginPOST = ({
  children,
  onData = () => {},
  handlers = {},
  refetchInterval,
  refetchOnWindowFocus,
  refetchOnMount,
  refetchOnReconnect,
  retry,
  staleTime,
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
    {
      refetchInterval,
      refetchOnWindowFocus,
      refetchOnMount,
      refetchOnReconnect,
      retry,
      staleTime,
      handlers: { onData, ...handlers },
    }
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

export const existingRYDerWaveerGET = async (
  Constants,
  { ryderId },
  handlers = {}
) => {
  const paramsDict = {};
  if (ryderId !== undefined) {
    paramsDict['ryder_id'] = renderParam(ryderId);
  }
  const url = `https://x5uk-6qv5-rgut.n7c.xano.io/api:ic1H70PN/ryder_waver${renderQueryString(
    paramsDict
  )}`;
  const options = {
    headers: cleanHeaders({
      Accept: 'application/json',
      Authorization: Constants['ZRYD_AUTH_TOKEN'],
      'Content-Type': 'application/json',
      'X-Data-Source': Constants['ENV'],
    }),
  };
  const res = await fetch(url, options);
  return handleResponse(res, handlers);
};

export const useExistingRYDerWaveerGET = (
  args = {},
  {
    refetchInterval,
    refetchOnWindowFocus,
    refetchOnMount,
    refetchOnReconnect,
    retry,
    staleTime,
    handlers = {},
  } = {}
) => {
  const Constants = GlobalVariables.useValues();
  const queryClient = useQueryClient();
  return useQuery(
    ['waiver', args],
    () => existingRYDerWaveerGET(Constants, args, handlers),
    {
      refetchInterval,
      refetchOnWindowFocus,
      refetchOnMount,
      refetchOnReconnect,
      retry,
      staleTime,
      onSuccess: () => queryClient.invalidateQueries(['waivers']),
    }
  );
};

export const FetchExistingRYDerWaveerGET = ({
  children,
  onData = () => {},
  handlers = {},
  refetchInterval,
  refetchOnWindowFocus,
  refetchOnMount,
  refetchOnReconnect,
  retry,
  staleTime,
  ryderId,
}) => {
  const Constants = GlobalVariables.useValues();
  const isFocused = useIsFocused();
  const prevIsFocused = usePrevious(isFocused);

  const {
    isLoading: loading,
    data,
    error,
    refetch,
  } = useExistingRYDerWaveerGET(
    { ryderId },
    {
      refetchInterval,
      refetchOnWindowFocus,
      refetchOnMount,
      refetchOnReconnect,
      retry,
      staleTime,
      handlers: { onData, ...handlers },
    }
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
    refetchExistingRYDerWaveer: refetch,
  });
};

export const getAOrderDetailsGET = async (
  Constants,
  { order_id },
  handlers = {}
) => {
  const url = `https://x5uk-6qv5-rgut.n7c.xano.io/api:Z6kR7IeV/order/${encodeQueryParam(
    order_id
  )}`;
  const options = {
    headers: cleanHeaders({
      Accept: 'application/json',
      Authorization: Constants['ZRYD_AUTH_TOKEN'],
      'Content-Type': 'application/json',
      'X-Data-Source': Constants['ENV'],
    }),
  };
  const res = await fetch(url, options);
  return handleResponse(res, handlers);
};

export const useGetAOrderDetailsGET = (
  args = {},
  {
    refetchInterval,
    refetchOnWindowFocus,
    refetchOnMount,
    refetchOnReconnect,
    retry,
    staleTime,
    handlers = {},
  } = {}
) => {
  const Constants = GlobalVariables.useValues();
  const queryClient = useQueryClient();
  return useQuery(
    ['order', args],
    () => getAOrderDetailsGET(Constants, args, handlers),
    {
      refetchInterval,
      refetchOnWindowFocus,
      refetchOnMount,
      refetchOnReconnect,
      retry,
      staleTime,
      onSuccess: () => queryClient.invalidateQueries(['orders']),
    }
  );
};

export const FetchGetAOrderDetailsGET = ({
  children,
  onData = () => {},
  handlers = {},
  refetchInterval,
  refetchOnWindowFocus,
  refetchOnMount,
  refetchOnReconnect,
  retry,
  staleTime,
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
  } = useGetAOrderDetailsGET(
    { order_id },
    {
      refetchInterval,
      refetchOnWindowFocus,
      refetchOnMount,
      refetchOnReconnect,
      retry,
      staleTime,
      handlers: { onData, ...handlers },
    }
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
  return children({ loading, data, error, refetchGetAOrderDetails: refetch });
};

export const getASpecificOrderDetailsGET = async (
  Constants,
  { order_id },
  handlers = {}
) => {
  const url = `https://x5uk-6qv5-rgut.n7c.xano.io/api:Sel4O0YE/order/${encodeQueryParam(
    order_id
  )}`;
  const options = {
    headers: cleanHeaders({
      Accept: 'application/json',
      Authorization: Constants['ZRYD_AUTH_TOKEN'],
      'Content-Type': 'application/json',
      'X-Data-Source': Constants['ENV'],
    }),
  };
  const res = await fetch(url, options);
  return handleResponse(res, handlers);
};

export const useGetASpecificOrderDetailsGET = (
  args = {},
  {
    refetchInterval,
    refetchOnWindowFocus,
    refetchOnMount,
    refetchOnReconnect,
    retry,
    staleTime,
    handlers = {},
  } = {}
) => {
  const Constants = GlobalVariables.useValues();
  const queryClient = useQueryClient();
  return useQuery(
    ['order', args],
    () => getASpecificOrderDetailsGET(Constants, args, handlers),
    {
      refetchInterval,
      refetchOnWindowFocus,
      refetchOnMount,
      refetchOnReconnect,
      retry,
      staleTime,
      onSuccess: () => queryClient.invalidateQueries(['orders']),
    }
  );
};

export const FetchGetASpecificOrderDetailsGET = ({
  children,
  onData = () => {},
  handlers = {},
  refetchInterval,
  refetchOnWindowFocus,
  refetchOnMount,
  refetchOnReconnect,
  retry,
  staleTime,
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
  } = useGetASpecificOrderDetailsGET(
    { order_id },
    {
      refetchInterval,
      refetchOnWindowFocus,
      refetchOnMount,
      refetchOnReconnect,
      retry,
      staleTime,
      handlers: { onData, ...handlers },
    }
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
    refetchGetASpecificOrderDetails: refetch,
  });
};

export const getAllInventoryForALocationGET = async (
  Constants,
  { location_id, searchQuery },
  handlers = {}
) => {
  const paramsDict = {};
  if (location_id !== undefined) {
    paramsDict['location_id'] = renderParam(location_id);
  }
  if (searchQuery !== undefined) {
    paramsDict['searchQuery'] = renderParam(searchQuery);
  }
  const url = `https://x5uk-6qv5-rgut.n7c.xano.io/api:Z6kR7IeV/location_inventory${renderQueryString(
    paramsDict
  )}`;
  const options = {
    headers: cleanHeaders({
      Accept: 'application/json',
      Authorization: Constants['ZRYD_AUTH_TOKEN'],
      'Content-Type': 'application/json',
      'X-Data-Source': Constants['ENV'],
    }),
  };
  const res = await fetch(url, options);
  return handleResponse(res, handlers);
};

export const useGetAllInventoryForALocationGET = (
  args = {},
  {
    refetchInterval,
    refetchOnWindowFocus,
    refetchOnMount,
    refetchOnReconnect,
    retry,
    staleTime,
    handlers = {},
  } = {}
) => {
  const Constants = GlobalVariables.useValues();
  return useQuery(
    ['vehicles', args],
    () => getAllInventoryForALocationGET(Constants, args, handlers),
    {
      refetchInterval,
      refetchOnWindowFocus,
      refetchOnMount,
      refetchOnReconnect,
      retry,
      staleTime,
    }
  );
};

export const FetchGetAllInventoryForALocationGET = ({
  children,
  onData = () => {},
  handlers = {},
  refetchInterval,
  refetchOnWindowFocus,
  refetchOnMount,
  refetchOnReconnect,
  retry,
  staleTime,
  location_id,
  searchQuery,
}) => {
  const Constants = GlobalVariables.useValues();
  const isFocused = useIsFocused();
  const prevIsFocused = usePrevious(isFocused);

  const {
    isLoading: loading,
    data,
    error,
    refetch,
  } = useGetAllInventoryForALocationGET(
    { location_id, searchQuery },
    {
      refetchInterval,
      refetchOnWindowFocus,
      refetchOnMount,
      refetchOnReconnect,
      retry,
      staleTime,
      handlers: { onData, ...handlers },
    }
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
    refetchGetAllInventoryForALocation: refetch,
  });
};

export const getAppConfigGET = async (Constants, _args, handlers = {}) => {
  const url = `https://x5uk-6qv5-rgut.n7c.xano.io/api:Sel4O0YE/confi`;
  const options = {
    headers: cleanHeaders({
      Accept: 'application/json',
      'Content-Type': 'application/json',
      'X-Data-Source': Constants['ENV'],
    }),
  };
  const res = await fetch(url, options);
  return handleResponse(res, handlers);
};

export const useGetAppConfigGET = (
  args = {},
  {
    refetchInterval,
    refetchOnWindowFocus,
    refetchOnMount,
    refetchOnReconnect,
    retry,
    staleTime,
    handlers = {},
  } = {}
) => {
  const Constants = GlobalVariables.useValues();
  const queryClient = useQueryClient();
  return useQuery(
    ['config', args],
    () => getAppConfigGET(Constants, args, handlers),
    {
      refetchInterval,
      refetchOnWindowFocus,
      refetchOnMount,
      refetchOnReconnect,
      retry,
      staleTime,
      onSuccess: () => queryClient.invalidateQueries(['configs']),
    }
  );
};

export const FetchGetAppConfigGET = ({
  children,
  onData = () => {},
  handlers = {},
  refetchInterval,
  refetchOnWindowFocus,
  refetchOnMount,
  refetchOnReconnect,
  retry,
  staleTime,
}) => {
  const Constants = GlobalVariables.useValues();
  const isFocused = useIsFocused();
  const prevIsFocused = usePrevious(isFocused);

  const {
    isLoading: loading,
    data,
    error,
    refetch,
  } = useGetAppConfigGET(
    {},
    {
      refetchInterval,
      refetchOnWindowFocus,
      refetchOnMount,
      refetchOnReconnect,
      retry,
      staleTime,
      handlers: { onData, ...handlers },
    }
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
  return children({ loading, data, error, refetchGetAppConfig: refetch });
};

export const getCustomerOrdersGET = async (
  Constants,
  { customer_id, page_no, total_items },
  handlers = {}
) => {
  const paramsDict = {};
  if (page_no !== undefined) {
    paramsDict['page_no'] = renderParam(page_no);
  }
  if (customer_id !== undefined) {
    paramsDict['customer_id'] = renderParam(customer_id);
  }
  if (total_items !== undefined) {
    paramsDict['total_items'] = renderParam(total_items);
  }
  const url = `https://x5uk-6qv5-rgut.n7c.xano.io/api:Z6kR7IeV/orders_for_customer${renderQueryString(
    paramsDict
  )}`;
  const options = {
    headers: cleanHeaders({
      Accept: 'application/json',
      Authorization: Constants['ZRYD_AUTH_TOKEN'],
      'Content-Type': 'application/json',
      'X-Data-Source': Constants['ENV'],
    }),
  };
  const res = await fetch(url, options);
  return handleResponse(res, handlers);
};

export const useGetCustomerOrdersGET = (
  args = {},
  {
    refetchInterval,
    refetchOnWindowFocus,
    refetchOnMount,
    refetchOnReconnect,
    retry,
    staleTime,
    handlers = {},
  } = {}
) => {
  const Constants = GlobalVariables.useValues();
  return useQuery(
    ['orders', args],
    () => getCustomerOrdersGET(Constants, args, handlers),
    {
      refetchInterval,
      refetchOnWindowFocus,
      refetchOnMount,
      refetchOnReconnect,
      retry,
      staleTime,
    }
  );
};

export const FetchGetCustomerOrdersGET = ({
  children,
  onData = () => {},
  handlers = {},
  refetchInterval,
  refetchOnWindowFocus,
  refetchOnMount,
  refetchOnReconnect,
  retry,
  staleTime,
  customer_id,
  page_no,
  total_items,
}) => {
  const Constants = GlobalVariables.useValues();
  const isFocused = useIsFocused();
  const prevIsFocused = usePrevious(isFocused);

  const {
    isLoading: loading,
    data,
    error,
    refetch,
  } = useGetCustomerOrdersGET(
    { customer_id, page_no, total_items },
    {
      refetchInterval,
      refetchOnWindowFocus,
      refetchOnMount,
      refetchOnReconnect,
      retry,
      staleTime,
      handlers: { onData, ...handlers },
    }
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
  return children({ loading, data, error, refetchGetCustomerOrders: refetch });
};

export const getCustomerVeriffStatusGET = async (
  Constants,
  _args,
  handlers = {}
) => {
  const url = `https://x5uk-6qv5-rgut.n7c.xano.io/api:ic1H70PN/get_veriff_status`;
  const options = {
    headers: cleanHeaders({
      Accept: 'application/json',
      Authorization: Constants['ZRYD_AUTH_TOKEN'],
      'Content-Type': 'application/json',
      'X-Data-Source': Constants['ENV'],
    }),
  };
  const res = await fetch(url, options);
  return handleResponse(res, handlers);
};

export const useGetCustomerVeriffStatusGET = (
  args = {},
  {
    refetchInterval,
    refetchOnWindowFocus,
    refetchOnMount,
    refetchOnReconnect,
    retry,
    staleTime,
    handlers = {},
  } = {}
) => {
  const Constants = GlobalVariables.useValues();
  const queryClient = useQueryClient();
  return useQuery(
    ['user', args],
    () => getCustomerVeriffStatusGET(Constants, args, handlers),
    {
      refetchInterval,
      refetchOnWindowFocus,
      refetchOnMount,
      refetchOnReconnect,
      retry,
      staleTime,
      onSuccess: () => queryClient.invalidateQueries(['users']),
    }
  );
};

export const FetchGetCustomerVeriffStatusGET = ({
  children,
  onData = () => {},
  handlers = {},
  refetchInterval,
  refetchOnWindowFocus,
  refetchOnMount,
  refetchOnReconnect,
  retry,
  staleTime,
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
    {
      refetchInterval,
      refetchOnWindowFocus,
      refetchOnMount,
      refetchOnReconnect,
      retry,
      staleTime,
      handlers: { onData, ...handlers },
    }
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

export const getCustomersGET = async (
  Constants,
  { offset, page, perPage, searchQuery },
  handlers = {}
) => {
  const paramsDict = {};
  if (page !== undefined) {
    paramsDict['pageNum'] = renderParam(page);
  }
  if (perPage !== undefined) {
    paramsDict['perPage'] = renderParam(perPage);
  }
  if (offset !== undefined) {
    paramsDict['offset'] = renderParam(offset);
  }
  if (searchQuery !== undefined) {
    paramsDict['searchQuery'] = renderParam(searchQuery);
  }
  const url = `https://x5uk-6qv5-rgut.n7c.xano.io/api:vUTwG_ck/customer${renderQueryString(
    paramsDict
  )}`;
  const options = {
    headers: cleanHeaders({
      Accept: 'application/json',
      Authorization: Constants['ZRYD_AUTH_TOKEN'],
      'Content-Type': 'application/json',
      'X-Data-Source': Constants['ENV'],
    }),
  };
  const res = await fetch(url, options);
  return handleResponse(res, handlers);
};

export const useGetCustomersGET = (
  args = {},
  {
    refetchInterval,
    refetchOnWindowFocus,
    refetchOnMount,
    refetchOnReconnect,
    retry,
    staleTime,
    handlers = {},
  } = {}
) => {
  const Constants = GlobalVariables.useValues();
  return useQuery(
    ['customers', args],
    () => getCustomersGET(Constants, args, handlers),
    {
      refetchInterval,
      refetchOnWindowFocus,
      refetchOnMount,
      refetchOnReconnect,
      retry,
      staleTime,
    }
  );
};

export const FetchGetCustomersGET = ({
  children,
  onData = () => {},
  handlers = {},
  refetchInterval,
  refetchOnWindowFocus,
  refetchOnMount,
  refetchOnReconnect,
  retry,
  staleTime,
  offset,
  page,
  perPage,
  searchQuery,
}) => {
  const Constants = GlobalVariables.useValues();
  const isFocused = useIsFocused();
  const prevIsFocused = usePrevious(isFocused);

  const {
    isLoading: loading,
    data,
    error,
    refetch,
  } = useGetCustomersGET(
    { offset, page, perPage, searchQuery },
    {
      refetchInterval,
      refetchOnWindowFocus,
      refetchOnMount,
      refetchOnReconnect,
      retry,
      staleTime,
      handlers: { onData, ...handlers },
    }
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
  return children({ loading, data, error, refetchGetCustomers: refetch });
};

export const getFAQsGET = async (Constants, _args, handlers = {}) => {
  const url = `https://x5uk-6qv5-rgut.n7c.xano.io/api:Sel4O0YE/apphelp`;
  const options = {
    headers: cleanHeaders({
      Accept: 'application/json',
      'Content-Type': 'application/json',
      'X-Data-Source': Constants['ENV'],
    }),
  };
  const res = await fetch(url, options);
  return handleResponse(res, handlers);
};

export const useGetFAQsGET = (
  args = {},
  {
    refetchInterval,
    refetchOnWindowFocus,
    refetchOnMount,
    refetchOnReconnect,
    retry,
    staleTime,
    handlers = {},
  } = {}
) => {
  const Constants = GlobalVariables.useValues();
  return useQuery(['faqs', args], () => getFAQsGET(Constants, args, handlers), {
    refetchInterval,
    refetchOnWindowFocus,
    refetchOnMount,
    refetchOnReconnect,
    retry,
    staleTime,
  });
};

export const FetchGetFAQsGET = ({
  children,
  onData = () => {},
  handlers = {},
  refetchInterval,
  refetchOnWindowFocus,
  refetchOnMount,
  refetchOnReconnect,
  retry,
  staleTime,
}) => {
  const Constants = GlobalVariables.useValues();
  const isFocused = useIsFocused();
  const prevIsFocused = usePrevious(isFocused);

  const {
    isLoading: loading,
    data,
    error,
    refetch,
  } = useGetFAQsGET(
    {},
    {
      refetchInterval,
      refetchOnWindowFocus,
      refetchOnMount,
      refetchOnReconnect,
      retry,
      staleTime,
      handlers: { onData, ...handlers },
    }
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
  return children({ loading, data, error, refetchGetFAQs: refetch });
};

export const getLocationsGET = async (Constants, _args, handlers = {}) => {
  const url = `https://x5uk-6qv5-rgut.n7c.xano.io/api:Sel4O0YE/location`;
  const options = {
    headers: cleanHeaders({
      Accept: 'application/json',
      'Content-Type': 'application/json',
      'X-Data-Source': Constants['ENV'],
    }),
  };
  const res = await fetch(url, options);
  return handleResponse(res, handlers);
};

export const useGetLocationsGET = (
  args = {},
  {
    refetchInterval,
    refetchOnWindowFocus,
    refetchOnMount,
    refetchOnReconnect,
    retry,
    staleTime,
    handlers = {},
  } = {}
) => {
  const Constants = GlobalVariables.useValues();
  return useQuery(
    ['locations', args],
    () => getLocationsGET(Constants, args, handlers),
    {
      refetchInterval,
      refetchOnWindowFocus,
      refetchOnMount,
      refetchOnReconnect,
      retry,
      staleTime,
    }
  );
};

export const FetchGetLocationsGET = ({
  children,
  onData = () => {},
  handlers = {},
  refetchInterval,
  refetchOnWindowFocus,
  refetchOnMount,
  refetchOnReconnect,
  retry,
  staleTime,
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
    {
      refetchInterval,
      refetchOnWindowFocus,
      refetchOnMount,
      refetchOnReconnect,
      retry,
      staleTime,
      handlers: { onData, ...handlers },
    }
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

export const getOngoingOrderDetailsForUserGET = async (
  Constants,
  _args,
  handlers = {}
) => {
  const url = `https://x5uk-6qv5-rgut.n7c.xano.io/api:ic1H70PN/order/ongoing_details`;
  const options = {
    headers: cleanHeaders({
      Accept: 'application/json',
      Authorization: Constants['ZRYD_AUTH_TOKEN'],
      'Content-Type': 'application/json',
      'X-Data-Source': Constants['ENV'],
    }),
  };
  const res = await fetch(url, options);
  return handleResponse(res, handlers);
};

export const useGetOngoingOrderDetailsForUserGET = (
  args = {},
  {
    refetchInterval,
    refetchOnWindowFocus,
    refetchOnMount,
    refetchOnReconnect,
    retry,
    staleTime,
    handlers = {},
  } = {}
) => {
  const Constants = GlobalVariables.useValues();
  const queryClient = useQueryClient();
  return useQuery(
    ['order', args],
    () => getOngoingOrderDetailsForUserGET(Constants, args, handlers),
    {
      refetchInterval,
      refetchOnWindowFocus,
      refetchOnMount,
      refetchOnReconnect,
      retry,
      staleTime,
      onSuccess: () => queryClient.invalidateQueries(['orders']),
    }
  );
};

export const FetchGetOngoingOrderDetailsForUserGET = ({
  children,
  onData = () => {},
  handlers = {},
  refetchInterval,
  refetchOnWindowFocus,
  refetchOnMount,
  refetchOnReconnect,
  retry,
  staleTime,
}) => {
  const Constants = GlobalVariables.useValues();
  const isFocused = useIsFocused();
  const prevIsFocused = usePrevious(isFocused);

  const {
    isLoading: loading,
    data,
    error,
    refetch,
  } = useGetOngoingOrderDetailsForUserGET(
    {},
    {
      refetchInterval,
      refetchOnWindowFocus,
      refetchOnMount,
      refetchOnReconnect,
      retry,
      staleTime,
      handlers: { onData, ...handlers },
    }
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
    refetchGetOngoingOrderDetailsForUser: refetch,
  });
};

export const getOrderHistoryForACustomerGET = async (
  Constants,
  _args,
  handlers = {}
) => {
  const url = `https://x5uk-6qv5-rgut.n7c.xano.io/api:ic1H70PN/order_history`;
  const options = {
    headers: cleanHeaders({
      Accept: 'application/json',
      Authorization: Constants['ZRYD_AUTH_TOKEN'],
      'Content-Type': 'application/json',
      'X-Data-Source': Constants['ENV'],
    }),
  };
  const res = await fetch(url, options);
  return handleResponse(res, handlers);
};

export const useGetOrderHistoryForACustomerGET = (
  args = {},
  {
    refetchInterval,
    refetchOnWindowFocus,
    refetchOnMount,
    refetchOnReconnect,
    retry,
    staleTime,
    handlers = {},
  } = {}
) => {
  const Constants = GlobalVariables.useValues();
  return useQuery(
    ['orders', args],
    () => getOrderHistoryForACustomerGET(Constants, args, handlers),
    {
      refetchInterval,
      refetchOnWindowFocus,
      refetchOnMount,
      refetchOnReconnect,
      retry,
      staleTime,
    }
  );
};

export const FetchGetOrderHistoryForACustomerGET = ({
  children,
  onData = () => {},
  handlers = {},
  refetchInterval,
  refetchOnWindowFocus,
  refetchOnMount,
  refetchOnReconnect,
  retry,
  staleTime,
}) => {
  const Constants = GlobalVariables.useValues();
  const isFocused = useIsFocused();
  const prevIsFocused = usePrevious(isFocused);

  const {
    isLoading: loading,
    data,
    error,
    refetch,
  } = useGetOrderHistoryForACustomerGET(
    {},
    {
      refetchInterval,
      refetchOnWindowFocus,
      refetchOnMount,
      refetchOnReconnect,
      retry,
      staleTime,
      handlers: { onData, ...handlers },
    }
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
    refetchGetOrderHistoryForACustomer: refetch,
  });
};

export const getOrderItemsGET = async (
  Constants,
  { order_id },
  handlers = {}
) => {
  const url = `https://x5uk-6qv5-rgut.n7c.xano.io/api:Z6kR7IeV/vehicle_rental/${encodeQueryParam(
    order_id
  )}`;
  const options = {
    headers: cleanHeaders({
      Accept: 'application/json',
      Authorization: Constants['ZRYD_AUTH_TOKEN'],
      'Content-Type': 'application/json',
      'X-Data-Source': Constants['ENV'],
    }),
  };
  const res = await fetch(url, options);
  return handleResponse(res, handlers);
};

export const useGetOrderItemsGET = (
  args = {},
  {
    refetchInterval,
    refetchOnWindowFocus,
    refetchOnMount,
    refetchOnReconnect,
    retry,
    staleTime,
    handlers = {},
  } = {}
) => {
  const Constants = GlobalVariables.useValues();
  return useQuery(
    ['order_items', args],
    () => getOrderItemsGET(Constants, args, handlers),
    {
      refetchInterval,
      refetchOnWindowFocus,
      refetchOnMount,
      refetchOnReconnect,
      retry,
      staleTime,
    }
  );
};

export const FetchGetOrderItemsGET = ({
  children,
  onData = () => {},
  handlers = {},
  refetchInterval,
  refetchOnWindowFocus,
  refetchOnMount,
  refetchOnReconnect,
  retry,
  staleTime,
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
    {
      refetchInterval,
      refetchOnWindowFocus,
      refetchOnMount,
      refetchOnReconnect,
      retry,
      staleTime,
      handlers: { onData, ...handlers },
    }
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

export const getOrdersForAnyLocationGET = async (
  Constants,
  { location_id, searchQuery },
  handlers = {}
) => {
  const paramsDict = {};
  if (location_id !== undefined) {
    paramsDict['location_id'] = renderParam(location_id);
  }
  if (searchQuery !== undefined) {
    paramsDict['searchQuery'] = renderParam(searchQuery);
  }
  const url = `https://x5uk-6qv5-rgut.n7c.xano.io/api:Z6kR7IeV/store_ongoing_rents${renderQueryString(
    paramsDict
  )}`;
  const options = {
    headers: cleanHeaders({
      Accept: 'application/json',
      Authorization: Constants['ZRYD_AUTH_TOKEN'],
      'Content-Type': 'application/json',
      'X-Data-Source': Constants['ENV'],
    }),
  };
  const res = await fetch(url, options);
  return handleResponse(res, handlers);
};

export const useGetOrdersForAnyLocationGET = (
  args = {},
  {
    refetchInterval,
    refetchOnWindowFocus,
    refetchOnMount,
    refetchOnReconnect,
    retry,
    staleTime,
    handlers = {},
  } = {}
) => {
  const Constants = GlobalVariables.useValues();
  return useQuery(
    ['locations', args],
    () => getOrdersForAnyLocationGET(Constants, args, handlers),
    {
      refetchInterval,
      refetchOnWindowFocus,
      refetchOnMount,
      refetchOnReconnect,
      retry,
      staleTime,
    }
  );
};

export const FetchGetOrdersForAnyLocationGET = ({
  children,
  onData = () => {},
  handlers = {},
  refetchInterval,
  refetchOnWindowFocus,
  refetchOnMount,
  refetchOnReconnect,
  retry,
  staleTime,
  location_id,
  searchQuery,
}) => {
  const Constants = GlobalVariables.useValues();
  const isFocused = useIsFocused();
  const prevIsFocused = usePrevious(isFocused);

  const {
    isLoading: loading,
    data,
    error,
    refetch,
  } = useGetOrdersForAnyLocationGET(
    { location_id, searchQuery },
    {
      refetchInterval,
      refetchOnWindowFocus,
      refetchOnMount,
      refetchOnReconnect,
      retry,
      staleTime,
      handlers: { onData, ...handlers },
    }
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
    refetchGetOrdersForAnyLocation: refetch,
  });
};

export const getRaidersOfACustomerForEmployeesGET = async (
  Constants,
  { customer_id },
  handlers = {}
) => {
  const paramsDict = {};
  if (customer_id !== undefined) {
    paramsDict['customer_id'] = renderParam(customer_id);
  }
  const url = `https://x5uk-6qv5-rgut.n7c.xano.io/api:Z6kR7IeV/Get_Raiders_for_customer${renderQueryString(
    paramsDict
  )}`;
  const options = {
    headers: cleanHeaders({
      Accept: 'application/json',
      Authorization: Constants['ZRYD_AUTH_TOKEN'],
      'Content-Type': 'application/json',
      'X-Data-Source': Constants['ENV'],
    }),
  };
  const res = await fetch(url, options);
  return handleResponse(res, handlers);
};

export const useGetRaidersOfACustomerForEmployeesGET = (
  args = {},
  {
    refetchInterval,
    refetchOnWindowFocus,
    refetchOnMount,
    refetchOnReconnect,
    retry,
    staleTime,
    handlers = {},
  } = {}
) => {
  const Constants = GlobalVariables.useValues();
  return useQuery(
    ['riders', args],
    () => getRaidersOfACustomerForEmployeesGET(Constants, args, handlers),
    {
      refetchInterval,
      refetchOnWindowFocus,
      refetchOnMount,
      refetchOnReconnect,
      retry,
      staleTime,
    }
  );
};

export const FetchGetRaidersOfACustomerForEmployeesGET = ({
  children,
  onData = () => {},
  handlers = {},
  refetchInterval,
  refetchOnWindowFocus,
  refetchOnMount,
  refetchOnReconnect,
  retry,
  staleTime,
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
  } = useGetRaidersOfACustomerForEmployeesGET(
    { customer_id },
    {
      refetchInterval,
      refetchOnWindowFocus,
      refetchOnMount,
      refetchOnReconnect,
      retry,
      staleTime,
      handlers: { onData, ...handlers },
    }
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
    refetchGetRaidersOfACustomerForEmployees: refetch,
  });
};

export const getTransactionsGET = async (
  Constants,
  { order_id },
  handlers = {}
) => {
  const paramsDict = {};
  if (order_id !== undefined) {
    paramsDict['order_id'] = renderParam(order_id);
  }
  const url = `https://x5uk-6qv5-rgut.n7c.xano.io/api:Sel4O0YE/transactions${renderQueryString(
    paramsDict
  )}`;
  const options = {
    headers: cleanHeaders({
      Accept: 'application/json',
      Authorization: Constants['ZRYD_AUTH_TOKEN'],
      'Content-Type': 'application/json',
      'X-Data-Source': Constants['ENV'],
    }),
  };
  const res = await fetch(url, options);
  return handleResponse(res, handlers);
};

export const useGetTransactionsGET = (
  args = {},
  {
    refetchInterval,
    refetchOnWindowFocus,
    refetchOnMount,
    refetchOnReconnect,
    retry,
    staleTime,
    handlers = {},
  } = {}
) => {
  const Constants = GlobalVariables.useValues();
  return useQuery(
    ['transactions', args],
    () => getTransactionsGET(Constants, args, handlers),
    {
      refetchInterval,
      refetchOnWindowFocus,
      refetchOnMount,
      refetchOnReconnect,
      retry,
      staleTime,
    }
  );
};

export const FetchGetTransactionsGET = ({
  children,
  onData = () => {},
  handlers = {},
  refetchInterval,
  refetchOnWindowFocus,
  refetchOnMount,
  refetchOnReconnect,
  retry,
  staleTime,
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
  } = useGetTransactionsGET(
    { order_id },
    {
      refetchInterval,
      refetchOnWindowFocus,
      refetchOnMount,
      refetchOnReconnect,
      retry,
      staleTime,
      handlers: { onData, ...handlers },
    }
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
  return children({ loading, data, error, refetchGetTransactions: refetch });
};

export const getTutorialInstructionGET = async (
  Constants,
  _args,
  handlers = {}
) => {
  const url = `https://x5uk-6qv5-rgut.n7c.xano.io/api:Sel4O0YE/apptutorial`;
  const options = {
    headers: cleanHeaders({
      Accept: 'application/json',
      'Content-Type': 'application/json',
      'X-Data-Source': Constants['ENV'],
    }),
  };
  const res = await fetch(url, options);
  return handleResponse(res, handlers);
};

export const useGetTutorialInstructionGET = (
  args = {},
  {
    refetchInterval,
    refetchOnWindowFocus,
    refetchOnMount,
    refetchOnReconnect,
    retry,
    staleTime,
    handlers = {},
  } = {}
) => {
  const Constants = GlobalVariables.useValues();
  return useQuery(
    ['tutorials', args],
    () => getTutorialInstructionGET(Constants, args, handlers),
    {
      refetchInterval,
      refetchOnWindowFocus,
      refetchOnMount,
      refetchOnReconnect,
      retry,
      staleTime,
    }
  );
};

export const FetchGetTutorialInstructionGET = ({
  children,
  onData = () => {},
  handlers = {},
  refetchInterval,
  refetchOnWindowFocus,
  refetchOnMount,
  refetchOnReconnect,
  retry,
  staleTime,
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
    {
      refetchInterval,
      refetchOnWindowFocus,
      refetchOnMount,
      refetchOnReconnect,
      retry,
      staleTime,
      handlers: { onData, ...handlers },
    }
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

export const getVehicle$sRentalInfoGET = async (
  Constants,
  { vehicle_sku },
  handlers = {}
) => {
  const url = `https://x5uk-6qv5-rgut.n7c.xano.io/api:Z6kR7IeV/get_insurance_status/${encodeQueryParam(
    vehicle_sku
  )}`;
  const options = {
    headers: cleanHeaders({
      Accept: 'application/json',
      Authorization: Constants['ZRYD_AUTH_TOKEN'],
      'Content-Type': 'application/json',
      'X-Data-Source': Constants['ENV'],
    }),
  };
  const res = await fetch(url, options);
  return handleResponse(res, handlers);
};

export const useGetVehicle$sRentalInfoGET = (
  args = {},
  {
    refetchInterval,
    refetchOnWindowFocus,
    refetchOnMount,
    refetchOnReconnect,
    retry,
    staleTime,
    handlers = {},
  } = {}
) => {
  const Constants = GlobalVariables.useValues();
  const queryClient = useQueryClient();
  return useQuery(
    ['order_item', args],
    () => getVehicle$sRentalInfoGET(Constants, args, handlers),
    {
      refetchInterval,
      refetchOnWindowFocus,
      refetchOnMount,
      refetchOnReconnect,
      retry,
      staleTime,
      onSuccess: () => queryClient.invalidateQueries(['order_items']),
    }
  );
};

export const FetchGetVehicle$sRentalInfoGET = ({
  children,
  onData = () => {},
  handlers = {},
  refetchInterval,
  refetchOnWindowFocus,
  refetchOnMount,
  refetchOnReconnect,
  retry,
  staleTime,
  vehicle_sku,
}) => {
  const Constants = GlobalVariables.useValues();
  const isFocused = useIsFocused();
  const prevIsFocused = usePrevious(isFocused);

  const {
    isLoading: loading,
    data,
    error,
    refetch,
  } = useGetVehicle$sRentalInfoGET(
    { vehicle_sku },
    {
      refetchInterval,
      refetchOnWindowFocus,
      refetchOnMount,
      refetchOnReconnect,
      retry,
      staleTime,
      handlers: { onData, ...handlers },
    }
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
    refetchGetVehicle$sRentalInfo: refetch,
  });
};

export const getActiveCardsForACustomerGET = async (
  Constants,
  _args,
  handlers = {}
) => {
  const url = `https://x5uk-6qv5-rgut.n7c.xano.io/api:BZFYZVLj/cards`;
  const options = {
    headers: cleanHeaders({
      Accept: 'application/json',
      Authorization: Constants['ZRYD_AUTH_TOKEN'],
      'Content-Type': 'application/json',
      'X-Data-Source': Constants['ENV'],
    }),
  };
  const res = await fetch(url, options);
  return handleResponse(res, handlers);
};

export const useGetActiveCardsForACustomerGET = (
  args = {},
  {
    refetchInterval,
    refetchOnWindowFocus,
    refetchOnMount,
    refetchOnReconnect,
    retry,
    staleTime,
    handlers = {},
  } = {}
) => {
  const Constants = GlobalVariables.useValues();
  return useQuery(
    ['cards', args],
    () => getActiveCardsForACustomerGET(Constants, args, handlers),
    {
      refetchInterval,
      refetchOnWindowFocus,
      refetchOnMount,
      refetchOnReconnect,
      retry,
      staleTime,
    }
  );
};

export const FetchGetActiveCardsForACustomerGET = ({
  children,
  onData = () => {},
  handlers = {},
  refetchInterval,
  refetchOnWindowFocus,
  refetchOnMount,
  refetchOnReconnect,
  retry,
  staleTime,
}) => {
  const Constants = GlobalVariables.useValues();
  const isFocused = useIsFocused();
  const prevIsFocused = usePrevious(isFocused);

  const {
    isLoading: loading,
    data,
    error,
    refetch,
  } = useGetActiveCardsForACustomerGET(
    {},
    {
      refetchInterval,
      refetchOnWindowFocus,
      refetchOnMount,
      refetchOnReconnect,
      retry,
      staleTime,
      handlers: { onData, ...handlers },
    }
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
    refetchGetActiveCardsForACustomer: refetch,
  });
};

export const getAvailableVehiclesForALocationGET = async (
  Constants,
  { location_id },
  handlers = {}
) => {
  const url = `https://x5uk-6qv5-rgut.n7c.xano.io/api:ic1H70PN/vehicle_types_for_rent/${encodeQueryParam(
    location_id
  )}`;
  const options = {
    headers: cleanHeaders({
      Accept: 'application/json',
      'Content-Type': 'application/json',
      'X-Data-Source': Constants['ENV'],
    }),
  };
  const res = await fetch(url, options);
  return handleResponse(res, handlers);
};

export const useGetAvailableVehiclesForALocationGET = (
  args = {},
  {
    refetchInterval,
    refetchOnWindowFocus,
    refetchOnMount,
    refetchOnReconnect,
    retry,
    staleTime,
    handlers = {},
  } = {}
) => {
  const Constants = GlobalVariables.useValues();
  return useQuery(
    ['vehicle_types', args],
    () => getAvailableVehiclesForALocationGET(Constants, args, handlers),
    {
      refetchInterval,
      refetchOnWindowFocus,
      refetchOnMount,
      refetchOnReconnect,
      retry,
      staleTime,
    }
  );
};

export const FetchGetAvailableVehiclesForALocationGET = ({
  children,
  onData = () => {},
  handlers = {},
  refetchInterval,
  refetchOnWindowFocus,
  refetchOnMount,
  refetchOnReconnect,
  retry,
  staleTime,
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
    {
      refetchInterval,
      refetchOnWindowFocus,
      refetchOnMount,
      refetchOnReconnect,
      retry,
      staleTime,
      handlers: { onData, ...handlers },
    }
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

export const getCustomerAddressGET = async (
  Constants,
  _args,
  handlers = {}
) => {
  const url = `https://x5uk-6qv5-rgut.n7c.xano.io/api:ic1H70PN/address`;
  const options = {
    headers: cleanHeaders({
      Accept: 'application/json',
      Authorization: Constants['ZRYD_AUTH_TOKEN'],
      'Content-Type': 'application/json',
      'X-Data-Source': Constants['ENV'],
    }),
  };
  const res = await fetch(url, options);
  return handleResponse(res, handlers);
};

export const useGetCustomerAddressGET = (
  args = {},
  {
    refetchInterval,
    refetchOnWindowFocus,
    refetchOnMount,
    refetchOnReconnect,
    retry,
    staleTime,
    handlers = {},
  } = {}
) => {
  const Constants = GlobalVariables.useValues();
  const queryClient = useQueryClient();
  return useQuery(
    ['address', args],
    () => getCustomerAddressGET(Constants, args, handlers),
    {
      refetchInterval,
      refetchOnWindowFocus,
      refetchOnMount,
      refetchOnReconnect,
      retry,
      staleTime,
      onSuccess: () => queryClient.invalidateQueries(['addresses']),
    }
  );
};

export const FetchGetCustomerAddressGET = ({
  children,
  onData = () => {},
  handlers = {},
  refetchInterval,
  refetchOnWindowFocus,
  refetchOnMount,
  refetchOnReconnect,
  retry,
  staleTime,
}) => {
  const Constants = GlobalVariables.useValues();
  const isFocused = useIsFocused();
  const prevIsFocused = usePrevious(isFocused);

  const {
    isLoading: loading,
    data,
    error,
    refetch,
  } = useGetCustomerAddressGET(
    {},
    {
      refetchInterval,
      refetchOnWindowFocus,
      refetchOnMount,
      refetchOnReconnect,
      retry,
      staleTime,
      handlers: { onData, ...handlers },
    }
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
  return children({ loading, data, error, refetchGetCustomerAddress: refetch });
};

export const getCustomerDetailsGET = async (
  Constants,
  { customer_id },
  handlers = {}
) => {
  const url = `https://x5uk-6qv5-rgut.n7c.xano.io/api:ic1H70PN/customer/${encodeQueryParam(
    customer_id
  )}`;
  const options = {
    headers: cleanHeaders({
      Accept: 'application/json',
      Authorization: Constants['ZRYD_AUTH_TOKEN'],
      'Content-Type': 'application/json',
      'X-Data-Source': Constants['ENV'],
    }),
  };
  const res = await fetch(url, options);
  return handleResponse(res, handlers);
};

export const useGetCustomerDetailsGET = (
  args = {},
  {
    refetchInterval,
    refetchOnWindowFocus,
    refetchOnMount,
    refetchOnReconnect,
    retry,
    staleTime,
    handlers = {},
  } = {}
) => {
  const Constants = GlobalVariables.useValues();
  const queryClient = useQueryClient();
  return useQuery(
    ['user', args],
    () => getCustomerDetailsGET(Constants, args, handlers),
    {
      refetchInterval,
      refetchOnWindowFocus,
      refetchOnMount,
      refetchOnReconnect,
      retry,
      staleTime,
      onSuccess: () => queryClient.invalidateQueries(['users']),
    }
  );
};

export const FetchGetCustomerDetailsGET = ({
  children,
  onData = () => {},
  handlers = {},
  refetchInterval,
  refetchOnWindowFocus,
  refetchOnMount,
  refetchOnReconnect,
  retry,
  staleTime,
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
    {
      refetchInterval,
      refetchOnWindowFocus,
      refetchOnMount,
      refetchOnReconnect,
      retry,
      staleTime,
      handlers: { onData, ...handlers },
    }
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

export const getOngoingOrderGET = async (Constants, _args, handlers = {}) => {
  const url = `https://x5uk-6qv5-rgut.n7c.xano.io/api:ic1H70PN/order/ongoing`;
  const options = {
    headers: cleanHeaders({
      Accept: 'application/json',
      Authorization: Constants['ZRYD_AUTH_TOKEN'],
      'Content-Type': 'application/json',
      'X-Data-Source': Constants['ENV'],
    }),
  };
  const res = await fetch(url, options);
  return handleResponse(res, handlers);
};

export const useGetOngoingOrderGET = (
  args = {},
  {
    refetchInterval,
    refetchOnWindowFocus,
    refetchOnMount,
    refetchOnReconnect,
    retry,
    staleTime,
    handlers = {},
  } = {}
) => {
  const Constants = GlobalVariables.useValues();
  const queryClient = useQueryClient();
  return useQuery(
    ['order', args],
    () => getOngoingOrderGET(Constants, args, handlers),
    {
      refetchInterval,
      refetchOnWindowFocus,
      refetchOnMount,
      refetchOnReconnect,
      retry,
      staleTime,
      onSuccess: () => queryClient.invalidateQueries(['orders']),
    }
  );
};

export const FetchGetOngoingOrderGET = ({
  children,
  onData = () => {},
  handlers = {},
  refetchInterval,
  refetchOnWindowFocus,
  refetchOnMount,
  refetchOnReconnect,
  retry,
  staleTime,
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
    {
      refetchInterval,
      refetchOnWindowFocus,
      refetchOnMount,
      refetchOnReconnect,
      retry,
      staleTime,
      handlers: { onData, ...handlers },
    }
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

export const getOverdueChargePaymentLinkGET = async (
  Constants,
  { order_id },
  handlers = {}
) => {
  const url = `https://x5uk-6qv5-rgut.n7c.xano.io/api:ic1H70PN/order/overdue/${encodeQueryParam(
    order_id
  )}`;
  const options = {
    headers: cleanHeaders({
      Accept: 'application/json',
      Authorization: Constants['ZRYD_AUTH_TOKEN'],
      'Content-Type': 'application/json',
      'X-Data-Source': Constants['ENV'],
    }),
  };
  const res = await fetch(url, options);
  return handleResponse(res, handlers);
};

export const useGetOverdueChargePaymentLinkGET = (
  args = {},
  {
    refetchInterval,
    refetchOnWindowFocus,
    refetchOnMount,
    refetchOnReconnect,
    retry,
    staleTime,
    handlers = {},
  } = {}
) => {
  const Constants = GlobalVariables.useValues();
  const queryClient = useQueryClient();
  return useQuery(
    ['payment_link', args],
    () => getOverdueChargePaymentLinkGET(Constants, args, handlers),
    {
      refetchInterval,
      refetchOnWindowFocus,
      refetchOnMount,
      refetchOnReconnect,
      retry,
      staleTime,
      onSuccess: () => queryClient.invalidateQueries(['payment_links']),
    }
  );
};

export const FetchGetOverdueChargePaymentLinkGET = ({
  children,
  onData = () => {},
  handlers = {},
  refetchInterval,
  refetchOnWindowFocus,
  refetchOnMount,
  refetchOnReconnect,
  retry,
  staleTime,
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
    {
      refetchInterval,
      refetchOnWindowFocus,
      refetchOnMount,
      refetchOnReconnect,
      retry,
      staleTime,
      handlers: { onData, ...handlers },
    }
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

export const getRidersForCustomerGET = async (
  Constants,
  { searchQuery },
  handlers = {}
) => {
  const paramsDict = {};
  if (searchQuery !== undefined) {
    paramsDict['searchQuery'] = renderParam(searchQuery);
  }
  const url = `https://x5uk-6qv5-rgut.n7c.xano.io/api:ic1H70PN/riders_for_customer${renderQueryString(
    paramsDict
  )}`;
  const options = {
    headers: cleanHeaders({
      Accept: 'application/json',
      Authorization: Constants['ZRYD_AUTH_TOKEN'],
      'Content-Type': 'application/json',
      'X-Data-Source': Constants['ENV'],
    }),
  };
  const res = await fetch(url, options);
  return handleResponse(res, handlers);
};

export const useGetRidersForCustomerGET = (
  args = {},
  {
    refetchInterval,
    refetchOnWindowFocus,
    refetchOnMount,
    refetchOnReconnect,
    retry,
    staleTime,
    handlers = {},
  } = {}
) => {
  const Constants = GlobalVariables.useValues();
  return useQuery(
    ['riders', args],
    () => getRidersForCustomerGET(Constants, args, handlers),
    {
      refetchInterval,
      refetchOnWindowFocus,
      refetchOnMount,
      refetchOnReconnect,
      retry,
      staleTime,
    }
  );
};

export const FetchGetRidersForCustomerGET = ({
  children,
  onData = () => {},
  handlers = {},
  refetchInterval,
  refetchOnWindowFocus,
  refetchOnMount,
  refetchOnReconnect,
  retry,
  staleTime,
  searchQuery,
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
    { searchQuery },
    {
      refetchInterval,
      refetchOnWindowFocus,
      refetchOnMount,
      refetchOnReconnect,
      retry,
      staleTime,
      handlers: { onData, ...handlers },
    }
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

export const getSignupWaiverGET = async (Constants, _args, handlers = {}) => {
  const url = `https://x5uk-6qv5-rgut.n7c.xano.io/api:ic1H70PN/onboard/waivers/`;
  const options = {
    headers: cleanHeaders({
      Accept: 'application/json',
      Authorization: Constants['ZRYD_AUTH_TOKEN'],
      'Content-Type': 'application/json',
      'X-Data-Source': Constants['ENV'],
    }),
  };
  const res = await fetch(url, options);
  return handleResponse(res, handlers);
};

export const useGetSignupWaiverGET = (
  args = {},
  {
    refetchInterval,
    refetchOnWindowFocus,
    refetchOnMount,
    refetchOnReconnect,
    retry,
    staleTime,
    handlers = {},
  } = {}
) => {
  const Constants = GlobalVariables.useValues();
  const queryClient = useQueryClient();
  return useQuery(
    ['waiver', args],
    () => getSignupWaiverGET(Constants, args, handlers),
    {
      refetchInterval,
      refetchOnWindowFocus,
      refetchOnMount,
      refetchOnReconnect,
      retry,
      staleTime,
      onSuccess: () => queryClient.invalidateQueries(['waivers']),
    }
  );
};

export const FetchGetSignupWaiverGET = ({
  children,
  onData = () => {},
  handlers = {},
  refetchInterval,
  refetchOnWindowFocus,
  refetchOnMount,
  refetchOnReconnect,
  retry,
  staleTime,
}) => {
  const Constants = GlobalVariables.useValues();
  const isFocused = useIsFocused();
  const prevIsFocused = usePrevious(isFocused);

  const {
    isLoading: loading,
    data,
    error,
    refetch,
  } = useGetSignupWaiverGET(
    {},
    {
      refetchInterval,
      refetchOnWindowFocus,
      refetchOnMount,
      refetchOnReconnect,
      retry,
      staleTime,
      handlers: { onData, ...handlers },
    }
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
  return children({ loading, data, error, refetchGetSignupWaiver: refetch });
};

export const getUsersGET = async (Constants, { isTest }, handlers = {}) => {
  const paramsDict = {};
  if (isTest !== undefined) {
    paramsDict['isTest'] = renderParam(isTest);
  }
  const url = `https://x5uk-6qv5-rgut.n7c.xano.io/user${renderQueryString(
    paramsDict
  )}`;
  const options = {
    headers: cleanHeaders({
      Accept: 'application/json',
      Authorization: Constants['ZRYD_AUTH_TOKEN'],
      'Content-Type': 'application/json',
      'X-Data-Source': Constants['ENV'],
    }),
  };
  const res = await fetch(url, options);
  return handleResponse(res, handlers);
};

export const useGetUsersGET = (
  args = {},
  {
    refetchInterval,
    refetchOnWindowFocus,
    refetchOnMount,
    refetchOnReconnect,
    retry,
    staleTime,
    handlers = {},
  } = {}
) => {
  const Constants = GlobalVariables.useValues();
  return useQuery(
    ['users', args],
    () => getUsersGET(Constants, args, handlers),
    {
      refetchInterval,
      refetchOnWindowFocus,
      refetchOnMount,
      refetchOnReconnect,
      retry,
      staleTime,
    }
  );
};

export const FetchGetUsersGET = ({
  children,
  onData = () => {},
  handlers = {},
  refetchInterval,
  refetchOnWindowFocus,
  refetchOnMount,
  refetchOnReconnect,
  retry,
  staleTime,
  isTest,
}) => {
  const Constants = GlobalVariables.useValues();
  const isFocused = useIsFocused();
  const prevIsFocused = usePrevious(isFocused);

  const {
    isLoading: loading,
    data,
    error,
    refetch,
  } = useGetUsersGET(
    { isTest },
    {
      refetchInterval,
      refetchOnWindowFocus,
      refetchOnMount,
      refetchOnReconnect,
      retry,
      staleTime,
      handlers: { onData, ...handlers },
    }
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
  return children({ loading, data, error, refetchGetUsers: refetch });
};

export const getVeriffPersonDataGET = async (
  Constants,
  { session_id },
  handlers = {}
) => {
  const url = `https://x5uk-6qv5-rgut.n7c.xano.io/api:ic1H70PN/verification_person_data/${encodeQueryParam(
    session_id
  )}`;
  const options = {
    headers: cleanHeaders({
      Accept: 'application/json',
      'Content-Type': 'application/json',
      'X-Data-Source': Constants['ENV'],
    }),
  };
  const res = await fetch(url, options);
  return handleResponse(res, handlers);
};

export const useGetVeriffPersonDataGET = (
  args = {},
  {
    refetchInterval,
    refetchOnWindowFocus,
    refetchOnMount,
    refetchOnReconnect,
    retry,
    staleTime,
    handlers = {},
  } = {}
) => {
  const Constants = GlobalVariables.useValues();
  const queryClient = useQueryClient();
  return useQuery(
    ['verification', args],
    () => getVeriffPersonDataGET(Constants, args, handlers),
    {
      refetchInterval,
      refetchOnWindowFocus,
      refetchOnMount,
      refetchOnReconnect,
      retry,
      staleTime,
      onSuccess: () => queryClient.invalidateQueries(['verifications']),
    }
  );
};

export const FetchGetVeriffPersonDataGET = ({
  children,
  onData = () => {},
  handlers = {},
  refetchInterval,
  refetchOnWindowFocus,
  refetchOnMount,
  refetchOnReconnect,
  retry,
  staleTime,
  session_id,
}) => {
  const Constants = GlobalVariables.useValues();
  const isFocused = useIsFocused();
  const prevIsFocused = usePrevious(isFocused);

  const {
    isLoading: loading,
    data,
    error,
    refetch,
  } = useGetVeriffPersonDataGET(
    { session_id },
    {
      refetchInterval,
      refetchOnWindowFocus,
      refetchOnMount,
      refetchOnReconnect,
      retry,
      staleTime,
      handlers: { onData, ...handlers },
    }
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
    refetchGetVeriffPersonData: refetch,
  });
};

export const getWaiverForUnauthUserGET = async (
  Constants,
  { first_name, last_name },
  handlers = {}
) => {
  const paramsDict = {};
  paramsDict['first_name'] =
    first_name !== undefined ? renderParam(first_name) : '';
  paramsDict['last_name'] =
    last_name !== undefined ? renderParam(last_name) : '';
  const url = `https://x5uk-6qv5-rgut.n7c.xano.io/api:ic1H70PN/onboard/waivers_unauth${renderQueryString(
    paramsDict
  )}`;
  const options = {
    headers: cleanHeaders({
      Accept: 'application/json',
      'Content-Type': 'application/json',
      'X-Data-Source': Constants['ENV'],
    }),
  };
  const res = await fetch(url, options);
  return handleResponse(res, handlers);
};

export const useGetWaiverForUnauthUserGET = (
  args = {},
  {
    refetchInterval,
    refetchOnWindowFocus,
    refetchOnMount,
    refetchOnReconnect,
    retry,
    staleTime,
    handlers = {},
  } = {}
) => {
  const Constants = GlobalVariables.useValues();
  const queryClient = useQueryClient();
  return useQuery(
    ['waiver', args],
    () => getWaiverForUnauthUserGET(Constants, args, handlers),
    {
      refetchInterval,
      refetchOnWindowFocus,
      refetchOnMount,
      refetchOnReconnect,
      retry,
      staleTime,
      onSuccess: () => queryClient.invalidateQueries(['waivers']),
    }
  );
};

export const FetchGetWaiverForUnauthUserGET = ({
  children,
  onData = () => {},
  handlers = {},
  refetchInterval,
  refetchOnWindowFocus,
  refetchOnMount,
  refetchOnReconnect,
  retry,
  staleTime,
  first_name,
  last_name,
}) => {
  const Constants = GlobalVariables.useValues();
  const isFocused = useIsFocused();
  const prevIsFocused = usePrevious(isFocused);

  const {
    isLoading: loading,
    data,
    error,
    refetch,
  } = useGetWaiverForUnauthUserGET(
    { first_name, last_name },
    {
      refetchInterval,
      refetchOnWindowFocus,
      refetchOnMount,
      refetchOnReconnect,
      retry,
      staleTime,
      handlers: { onData, ...handlers },
    }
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
    refetchGetWaiverForUnauthUser: refetch,
  });
};

export const loginPOST = async (
  Constants,
  { email, password },
  handlers = {}
) => {
  const url = `https://x5uk-6qv5-rgut.n7c.xano.io/api:Sel4O0YE/auth/login`;
  const options = {
    body: JSON.stringify({ email: email, password: password }),
    headers: cleanHeaders({
      Accept: 'application/json',
      'Content-Type': 'application/json',
      'X-Data-Source': Constants['ENV'],
    }),
    method: 'POST',
  };
  const res = await fetch(url, options);
  return handleResponse(res, handlers);
};

export const useLoginPOST = (
  args = {},
  {
    refetchInterval,
    refetchOnWindowFocus,
    refetchOnMount,
    refetchOnReconnect,
    retry,
    staleTime,
    handlers = {},
  } = {}
) => {
  const Constants = GlobalVariables.useValues();
  const queryClient = useQueryClient();
  return useQuery(
    ['eRYDXanoLoginPOST', args],
    () => loginPOST(Constants, args, handlers),
    {
      refetchInterval,
      refetchOnWindowFocus,
      refetchOnMount,
      refetchOnReconnect,
      retry,
      staleTime,
      onSuccess: () => queryClient.invalidateQueries(['eRYDXanoLoginPOSTS']),
    }
  );
};

export const FetchLoginPOST = ({
  children,
  onData = () => {},
  handlers = {},
  refetchInterval,
  refetchOnWindowFocus,
  refetchOnMount,
  refetchOnReconnect,
  retry,
  staleTime,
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
    {
      refetchInterval,
      refetchOnWindowFocus,
      refetchOnMount,
      refetchOnReconnect,
      retry,
      staleTime,
      handlers: { onData, ...handlers },
    }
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

export const newVerifiedUserCreationPOST = async (
  Constants,
  { content, dob, email, first, gender, last, passwrod, phone, verif },
  handlers = {}
) => {
  const url = `https://x5uk-6qv5-rgut.n7c.xano.io/api:ic1H70PN/create_verified_user`;
  const options = {
    body: JSON.stringify({
      dob: dob,
      first_name: first,
      last_name: last,
      verification_id: verif,
      gender: gender,
      phone_number: phone,
      email: email,
      password: passwrod,
      content: content,
    }),
    headers: cleanHeaders({
      Accept: 'application/json',
      'Content-Type': 'application/json',
      'X-Data-Source': Constants['ENV'],
    }),
    method: 'POST',
  };
  const res = await fetch(url, options);
  return handleResponse(res, handlers);
};

export const useNewVerifiedUserCreationPOST = (
  initialArgs = {},
  { handlers = {} } = {}
) => {
  const queryClient = useQueryClient();
  const Constants = GlobalVariables.useValues();
  return useMutation(
    args =>
      newVerifiedUserCreationPOST(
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

export const FetchNewVerifiedUserCreationPOST = ({
  children,
  onData = () => {},
  handlers = {},
  refetchInterval,
  refetchOnWindowFocus,
  refetchOnMount,
  refetchOnReconnect,
  retry,
  staleTime,
  content,
  dob,
  email,
  first,
  gender,
  last,
  passwrod,
  phone,
  verif,
}) => {
  const Constants = GlobalVariables.useValues();
  const isFocused = useIsFocused();
  const prevIsFocused = usePrevious(isFocused);

  const {
    isLoading: loading,
    data,
    error,
    mutate: refetch,
  } = useNewVerifiedUserCreationPOST(
    { content, dob, email, first, gender, last, passwrod, phone, verif },
    {
      refetchInterval,
      refetchOnWindowFocus,
      refetchOnMount,
      refetchOnReconnect,
      retry,
      staleTime,
      handlers: { onData, ...handlers },
    }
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
    refetchNewVerifiedUserCreation: refetch,
  });
};

export const onboardCustomerPUT = async (
  Constants,
  { addr, customer_id, dob, gender, phone },
  handlers = {}
) => {
  const url = `https://x5uk-6qv5-rgut.n7c.xano.io/api:ic1H70PN/onboard/profile/${encodeQueryParam(
    customer_id
  )}`;
  const options = {
    body: JSON.stringify({
      customer_id: customer_id,
      address: addr,
      phone_number: phone,
      dob: dob,
      gender: gender,
    }),
    headers: cleanHeaders({
      Accept: 'application/json',
      Authorization: Constants['ZRYD_AUTH_TOKEN'],
      'Content-Type': 'application/json',
      'X-Data-Source': Constants['ENV'],
    }),
    method: 'PUT',
  };
  const res = await fetch(url, options);
  return handleResponse(res, handlers);
};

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

export const ordersForLocationGET = async (
  Constants,
  { pageNum, perPage, searchQuery, status },
  handlers = {}
) => {
  const paramsDict = {};
  if (searchQuery !== undefined) {
    paramsDict['searchQuery'] = renderParam(searchQuery);
  }
  if (status !== undefined) {
    paramsDict['status'] = renderParam(status);
  }
  if (pageNum !== undefined) {
    paramsDict['pageNum'] = renderParam(pageNum);
  }
  if (perPage !== undefined) {
    paramsDict['perPage'] = renderParam(perPage);
  }
  const url = `https://x5uk-6qv5-rgut.n7c.xano.io/api:Z6kR7IeV/orders_for_location${renderQueryString(
    paramsDict
  )}`;
  const options = {
    headers: cleanHeaders({
      Accept: 'application/json',
      Authorization: Constants['ZRYD_AUTH_TOKEN'],
      'Content-Type': 'application/json',
      'X-Data-Source': Constants['ENV'],
    }),
  };
  const res = await fetch(url, options);
  return handleResponse(res, handlers);
};

export const useOrdersForLocationGET = (
  args = {},
  {
    refetchInterval,
    refetchOnWindowFocus,
    refetchOnMount,
    refetchOnReconnect,
    retry,
    staleTime,
    handlers = {},
  } = {}
) => {
  const Constants = GlobalVariables.useValues();
  return useQuery(
    ['orders', args],
    () => ordersForLocationGET(Constants, args, handlers),
    {
      refetchInterval,
      refetchOnWindowFocus,
      refetchOnMount,
      refetchOnReconnect,
      retry,
      staleTime,
    }
  );
};

export const FetchOrdersForLocationGET = ({
  children,
  onData = () => {},
  handlers = {},
  refetchInterval,
  refetchOnWindowFocus,
  refetchOnMount,
  refetchOnReconnect,
  retry,
  staleTime,
  pageNum,
  perPage,
  searchQuery,
  status,
}) => {
  const Constants = GlobalVariables.useValues();
  const isFocused = useIsFocused();
  const prevIsFocused = usePrevious(isFocused);

  const {
    isLoading: loading,
    data,
    error,
    refetch,
  } = useOrdersForLocationGET(
    { pageNum, perPage, searchQuery, status },
    {
      refetchInterval,
      refetchOnWindowFocus,
      refetchOnMount,
      refetchOnReconnect,
      retry,
      staleTime,
      handlers: { onData, ...handlers },
    }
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
  return children({ loading, data, error, refetchOrdersForLocation: refetch });
};

export const patchRaiderInfoPATCH = async (
  Constants,
  {
    First_name,
    customer_id,
    dl_number,
    dl_variff_id,
    email,
    is_adult,
    is_customer,
    last_name,
    parent_first_name,
    parent_id,
    parent_last_name,
    phone_no,
    raider_id,
    signature,
  },
  handlers = {}
) => {
  const url = `https://x5uk-6qv5-rgut.n7c.xano.io/api:Sel4O0YE/rider/${encodeQueryParam(
    raider_id
  )}`;
  const options = {
    body: JSON.stringify({
      rider_id: raider_id,
      first_name: First_name,
      last_name: last_name,
      dl_number: dl_number,
      dl_veriff_id: dl_variff_id,
      email: email,
      phone_number: phone_no,
      customer_id: customer_id,
      is_customer: is_customer,
      is_adult: is_adult,
      signature: signature,
      parent_first_name: parent_first_name,
      parent_last_name: parent_last_name,
      parent_id: parent_id,
    }),
    headers: cleanHeaders({
      Accept: 'application/json',
      'Content-Type': 'application/json',
      'X-Data-Source': Constants['ENV'],
    }),
    method: 'PATCH',
  };
  const res = await fetch(url, options);
  return handleResponse(res, handlers);
};

export const usePatchRaiderInfoPATCH = (
  initialArgs = {},
  { handlers = {} } = {}
) => {
  const queryClient = useQueryClient();
  const Constants = GlobalVariables.useValues();
  return useMutation(
    args =>
      patchRaiderInfoPATCH(Constants, { ...initialArgs, ...args }, handlers),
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

export const postAHelpUpPOST = async (
  Constants,
  { description },
  handlers = {}
) => {
  const url = `https://x5uk-6qv5-rgut.n7c.xano.io/api:Z6kR7IeV/helpups`;
  const options = {
    body: JSON.stringify({ description: description }),
    headers: cleanHeaders({
      Accept: 'application/json',
      Authorization: Constants['ZRYD_AUTH_TOKEN'],
      'Content-Type': 'application/json',
      'X-Data-Source': Constants['ENV'],
    }),
    method: 'POST',
  };
  const res = await fetch(url, options);
  return handleResponse(res, handlers);
};

export const usePostAHelpUpPOST = (
  initialArgs = {},
  { handlers = {} } = {}
) => {
  const queryClient = useQueryClient();
  const Constants = GlobalVariables.useValues();
  return useMutation(
    args => postAHelpUpPOST(Constants, { ...initialArgs, ...args }, handlers),
    {
      onError: (err, variables, { previousValue }) => {
        if (previousValue) {
          return queryClient.setQueryData('HelpUp', previousValue);
        }
      },
      onSettled: () => {
        queryClient.invalidateQueries('HelpUp');
        queryClient.invalidateQueries('HelpUps');
      },
    }
  );
};

export const FetchPostAHelpUpPOST = ({
  children,
  onData = () => {},
  handlers = {},
  refetchInterval,
  refetchOnWindowFocus,
  refetchOnMount,
  refetchOnReconnect,
  retry,
  staleTime,
  description,
}) => {
  const Constants = GlobalVariables.useValues();
  const isFocused = useIsFocused();
  const prevIsFocused = usePrevious(isFocused);

  const {
    isLoading: loading,
    data,
    error,
    mutate: refetch,
  } = usePostAHelpUpPOST(
    { description },
    {
      refetchInterval,
      refetchOnWindowFocus,
      refetchOnMount,
      refetchOnReconnect,
      retry,
      staleTime,
      handlers: { onData, ...handlers },
    }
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
  return children({ loading, data, error, refetchPostAHelpUp: refetch });
};

export const randomTrueOrFalseGET = async (Constants, _args, handlers = {}) => {
  const url = `https://x5uk-6qv5-rgut.n7c.xano.io/api:ic1H70PN/test`;
  const options = {
    headers: cleanHeaders({
      Accept: 'application/json',
      'Content-Type': 'application/json',
      'X-Data-Source': Constants['ENV'],
    }),
  };
  const res = await fetch(url, options);
  return handleResponse(res, handlers);
};

export const useRandomTrueOrFalseGET = (
  args = {},
  {
    refetchInterval,
    refetchOnWindowFocus,
    refetchOnMount,
    refetchOnReconnect,
    retry,
    staleTime,
    handlers = {},
  } = {}
) => {
  const Constants = GlobalVariables.useValues();
  const queryClient = useQueryClient();
  return useQuery(
    ['Test Api', args],
    () => randomTrueOrFalseGET(Constants, args, handlers),
    {
      refetchInterval,
      refetchOnWindowFocus,
      refetchOnMount,
      refetchOnReconnect,
      retry,
      staleTime,
      onSuccess: () => queryClient.invalidateQueries(['Test Apis']),
    }
  );
};

export const FetchRandomTrueOrFalseGET = ({
  children,
  onData = () => {},
  handlers = {},
  refetchInterval,
  refetchOnWindowFocus,
  refetchOnMount,
  refetchOnReconnect,
  retry,
  staleTime,
}) => {
  const Constants = GlobalVariables.useValues();
  const isFocused = useIsFocused();
  const prevIsFocused = usePrevious(isFocused);

  const {
    isLoading: loading,
    data,
    error,
    refetch,
  } = useRandomTrueOrFalseGET(
    {},
    {
      refetchInterval,
      refetchOnWindowFocus,
      refetchOnMount,
      refetchOnReconnect,
      retry,
      staleTime,
      handlers: { onData, ...handlers },
    }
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
  return children({ loading, data, error, refetchRandomTrueOrFalse: refetch });
};

export const removeVehicleFromPendingOrderPOST = async (
  Constants,
  { rental_id },
  handlers = {}
) => {
  const url = `https://x5uk-6qv5-rgut.n7c.xano.io/api:Z6kR7IeV/removeVehicleFromOrder`;
  const options = {
    body: JSON.stringify({ vehicle_rental_id: rental_id }),
    headers: cleanHeaders({
      Accept: 'application/json',
      Authorization: Constants['ZRYD_AUTH_TOKEN'],
      'Content-Type': 'application/json',
      'X-Data-Source': Constants['ENV'],
    }),
    method: 'POST',
  };
  const res = await fetch(url, options);
  return handleResponse(res, handlers);
};

export const useRemoveVehicleFromPendingOrderPOST = (
  initialArgs = {},
  { handlers = {} } = {}
) => {
  const queryClient = useQueryClient();
  const Constants = GlobalVariables.useValues();
  return useMutation(
    args =>
      removeVehicleFromPendingOrderPOST(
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

export const FetchRemoveVehicleFromPendingOrderPOST = ({
  children,
  onData = () => {},
  handlers = {},
  refetchInterval,
  refetchOnWindowFocus,
  refetchOnMount,
  refetchOnReconnect,
  retry,
  staleTime,
  rental_id,
}) => {
  const Constants = GlobalVariables.useValues();
  const isFocused = useIsFocused();
  const prevIsFocused = usePrevious(isFocused);

  const {
    isLoading: loading,
    data,
    error,
    mutate: refetch,
  } = useRemoveVehicleFromPendingOrderPOST(
    { rental_id },
    {
      refetchInterval,
      refetchOnWindowFocus,
      refetchOnMount,
      refetchOnReconnect,
      retry,
      staleTime,
      handlers: { onData, ...handlers },
    }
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
    refetchRemoveVehicleFromPendingOrder: refetch,
  });
};

export const resetPasswordPOST = async (
  Constants,
  { email, password },
  handlers = {}
) => {
  const url = `https://x5uk-6qv5-rgut.n7c.xano.io/reset_password`;
  const options = {
    body: JSON.stringify({ email: email, password: password }),
    headers: cleanHeaders({
      Accept: 'application/json',
      'Content-Type': 'application/json',
      'X-Data-Source': Constants['ENV'],
    }),
    method: 'POST',
  };
  const res = await fetch(url, options);
  return handleResponse(res, handlers);
};

export const useResetPasswordPOST = (
  args = {},
  {
    refetchInterval,
    refetchOnWindowFocus,
    refetchOnMount,
    refetchOnReconnect,
    retry,
    staleTime,
    handlers = {},
  } = {}
) => {
  const Constants = GlobalVariables.useValues();
  const queryClient = useQueryClient();
  return useQuery(
    ['eRYDXanoResetPasswordPOST', args],
    () => resetPasswordPOST(Constants, args, handlers),
    {
      refetchInterval,
      refetchOnWindowFocus,
      refetchOnMount,
      refetchOnReconnect,
      retry,
      staleTime,
      onSuccess: () =>
        queryClient.invalidateQueries(['eRYDXanoResetPasswordPOSTS']),
    }
  );
};

export const FetchResetPasswordPOST = ({
  children,
  onData = () => {},
  handlers = {},
  refetchInterval,
  refetchOnWindowFocus,
  refetchOnMount,
  refetchOnReconnect,
  retry,
  staleTime,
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
    {
      refetchInterval,
      refetchOnWindowFocus,
      refetchOnMount,
      refetchOnReconnect,
      retry,
      staleTime,
      handlers: { onData, ...handlers },
    }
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

export const returnVehiclePUT = async (
  Constants,
  { fee, sku, status },
  handlers = {}
) => {
  const url = `https://x5uk-6qv5-rgut.n7c.xano.io/api:Z6kR7IeV/vehicle_rental/dissociate`;
  const options = {
    body: JSON.stringify({ sku: sku, unit_status: status, damage_fee: fee }),
    headers: cleanHeaders({
      Accept: 'application/json',
      Authorization: Constants['ZRYD_AUTH_TOKEN'],
      'Content-Type': 'application/json',
      'X-Data-Source': Constants['ENV'],
    }),
    method: 'PUT',
  };
  const res = await fetch(url, options);
  return handleResponse(res, handlers);
};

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

export const sendOTPPOST = async (Constants, { email }, handlers = {}) => {
  const url = `https://x5uk-6qv5-rgut.n7c.xano.io/api:Sel4O0YE/forgot_password/initiate`;
  const options = {
    body: JSON.stringify({ email: email }),
    headers: cleanHeaders({
      Accept: 'application/json',
      'Content-Type': 'application/json',
      'X-Data-Source': Constants['ENV'],
    }),
    method: 'POST',
  };
  const res = await fetch(url, options);
  return handleResponse(res, handlers);
};

export const useSendOTPPOST = (initialArgs = {}, { handlers = {} } = {}) => {
  const queryClient = useQueryClient();
  const Constants = GlobalVariables.useValues();
  return useMutation(
    args => sendOTPPOST(Constants, { ...initialArgs, ...args }, handlers),
    {
      onError: (err, variables, { previousValue }) => {
        if (previousValue) {
          return queryClient.setQueryData('forgot password', previousValue);
        }
      },
      onSettled: () => {
        queryClient.invalidateQueries('forgot password');
        queryClient.invalidateQueries('forgot passwords');
      },
    }
  );
};

export const FetchSendOTPPOST = ({
  children,
  onData = () => {},
  handlers = {},
  refetchInterval,
  refetchOnWindowFocus,
  refetchOnMount,
  refetchOnReconnect,
  retry,
  staleTime,
  email,
}) => {
  const Constants = GlobalVariables.useValues();
  const isFocused = useIsFocused();
  const prevIsFocused = usePrevious(isFocused);

  const {
    isLoading: loading,
    data,
    error,
    mutate: refetch,
  } = useSendOTPPOST(
    { email },
    {
      refetchInterval,
      refetchOnWindowFocus,
      refetchOnMount,
      refetchOnReconnect,
      retry,
      staleTime,
      handlers: { onData, ...handlers },
    }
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
  return children({ loading, data, error, refetchSendOTP: refetch });
};

export const setRemoveStatusForAVahiclePUT = async (
  Constants,
  _args,
  handlers = {}
) => {
  const url = `https://x5uk-6qv5-rgut.n7c.xano.io/api:Z6kR7IeV/setRemoveStatus`;
  const options = {
    body: JSON.stringify({ vehicle_rental_id: 371 }),
    headers: cleanHeaders({
      Accept: 'application/json',
      'Content-Type': 'application/json',
      'X-Data-Source': Constants['ENV'],
    }),
    method: 'PUT',
  };
  const res = await fetch(url, options);
  return handleResponse(res, handlers);
};

export const useSetRemoveStatusForAVahiclePUT = (
  initialArgs = {},
  { handlers = {} } = {}
) => {
  const queryClient = useQueryClient();
  const Constants = GlobalVariables.useValues();
  return useMutation(
    args =>
      setRemoveStatusForAVahiclePUT(
        Constants,
        { ...initialArgs, ...args },
        handlers
      ),
    {
      onError: (err, variables, { previousValue }) => {
        if (previousValue) {
          return queryClient.setQueryData('vehicle Rental', previousValue);
        }
      },
      onSettled: () => {
        queryClient.invalidateQueries('vehicle Rental');
        queryClient.invalidateQueries('vehicle Rentals');
      },
    }
  );
};

export const signUpPOST = async (
  Constants,
  { email, firstName, lastName, password, role },
  handlers = {}
) => {
  const url = `https://x5uk-6qv5-rgut.n7c.xano.io/api:Sel4O0YE/auth/signup`;
  const options = {
    body: JSON.stringify({
      First_Name: firstName,
      email: email,
      password: password,
      Last_Name: lastName,
      role: role,
    }),
    headers: cleanHeaders({
      Accept: 'application/json',
      'Content-Type': 'application/json',
      'X-Data-Source': Constants['ENV'],
    }),
    method: 'POST',
  };
  const res = await fetch(url, options);
  return handleResponse(res, handlers);
};

export const useSignUpPOST = (
  args = {},
  {
    refetchInterval,
    refetchOnWindowFocus,
    refetchOnMount,
    refetchOnReconnect,
    retry,
    staleTime,
    handlers = {},
  } = {}
) => {
  const Constants = GlobalVariables.useValues();
  const queryClient = useQueryClient();
  return useQuery(
    ['eRYDXanoSignUpPOST', args],
    () => signUpPOST(Constants, args, handlers),
    {
      refetchInterval,
      refetchOnWindowFocus,
      refetchOnMount,
      refetchOnReconnect,
      retry,
      staleTime,
      onSuccess: () => queryClient.invalidateQueries(['eRYDXanoSignUpPOSTS']),
    }
  );
};

export const FetchSignUpPOST = ({
  children,
  onData = () => {},
  handlers = {},
  refetchInterval,
  refetchOnWindowFocus,
  refetchOnMount,
  refetchOnReconnect,
  retry,
  staleTime,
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
    {
      refetchInterval,
      refetchOnWindowFocus,
      refetchOnMount,
      refetchOnReconnect,
      retry,
      staleTime,
      handlers: { onData, ...handlers },
    }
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

export const updatePasswordPOST = async (
  Constants,
  { password },
  handlers = {}
) => {
  const url = `https://x5uk-6qv5-rgut.n7c.xano.io/api:Sel4O0YE/forgot_password/update`;
  const options = {
    body: JSON.stringify({ password: password }),
    headers: cleanHeaders({
      Accept: 'application/json',
      Authorization: Constants['ZRYD_AUTH_TOKEN'],
      'Content-Type': 'application/json',
      'X-Data-Source': Constants['ENV'],
    }),
    method: 'POST',
  };
  const res = await fetch(url, options);
  return handleResponse(res, handlers);
};

export const useUpdatePasswordPOST = (
  initialArgs = {},
  { handlers = {} } = {}
) => {
  const queryClient = useQueryClient();
  const Constants = GlobalVariables.useValues();
  return useMutation(
    args =>
      updatePasswordPOST(Constants, { ...initialArgs, ...args }, handlers),
    {
      onError: (err, variables, { previousValue }) => {
        if (previousValue) {
          return queryClient.setQueryData('forgot password', previousValue);
        }
      },
      onSettled: () => {
        queryClient.invalidateQueries('forgot password');
        queryClient.invalidateQueries('forgot passwords');
      },
    }
  );
};

export const FetchUpdatePasswordPOST = ({
  children,
  onData = () => {},
  handlers = {},
  refetchInterval,
  refetchOnWindowFocus,
  refetchOnMount,
  refetchOnReconnect,
  retry,
  staleTime,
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
  } = useUpdatePasswordPOST(
    { password },
    {
      refetchInterval,
      refetchOnWindowFocus,
      refetchOnMount,
      refetchOnReconnect,
      retry,
      staleTime,
      handlers: { onData, ...handlers },
    }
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
  return children({ loading, data, error, refetchUpdatePassword: refetch });
};

export const updateVehicleLocationPUT = async (
  Constants,
  { sku },
  handlers = {}
) => {
  const url = `https://x5uk-6qv5-rgut.n7c.xano.io/api:Z6kR7IeV/vehicle/assign/${encodeQueryParam(
    sku
  )}`;
  const options = {
    headers: cleanHeaders({
      Accept: 'application/json',
      Authorization: Constants['ZRYD_AUTH_TOKEN'],
      'Content-Type': 'application/json',
      'X-Data-Source': Constants['ENV'],
    }),
    method: 'PUT',
  };
  const res = await fetch(url, options);
  return handleResponse(res, handlers);
};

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

export const updateCustomerProfilePUT = async (
  Constants,
  { addr, customer_id, dob, firstName, gender, lastName, phoneNumber },
  handlers = {}
) => {
  const url = `https://x5uk-6qv5-rgut.n7c.xano.io/api:ic1H70PN/customer/${encodeQueryParam(
    customer_id
  )}`;
  const options = {
    body: JSON.stringify({
      dob: dob,
      first_name: firstName,
      last_name: lastName,
      gender: gender,
      address: addr,
      phone_number: phoneNumber,
    }),
    headers: cleanHeaders({
      Accept: 'application/json',
      Authorization: Constants['ZRYD_AUTH_TOKEN'],
      'Content-Type': 'application/json',
      'X-Data-Source': Constants['ENV'],
    }),
    method: 'PUT',
  };
  const res = await fetch(url, options);
  return handleResponse(res, handlers);
};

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

export const uploadRiderSignaturePOST = async (
  Constants,
  { image, rider_id },
  handlers = {}
) => {
  const url = `https://x5uk-6qv5-rgut.n7c.xano.io/api:ic1H70PN/upload/rider_signature`;
  const options = {
    body: JSON.stringify({ content: image, rider_id: rider_id }),
    headers: cleanHeaders({
      Accept: 'application/json',
      Authorization: Constants['ZRYD_AUTH_TOKEN'],
      'Content-Type': 'application/json',
      'X-Data-Source': Constants['ENV'],
    }),
    method: 'POST',
  };
  const res = await fetch(url, options);
  return handleResponse(res, handlers);
};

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
  refetchOnWindowFocus,
  refetchOnMount,
  refetchOnReconnect,
  retry,
  staleTime,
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
    {
      refetchInterval,
      refetchOnWindowFocus,
      refetchOnMount,
      refetchOnReconnect,
      retry,
      staleTime,
      handlers: { onData, ...handlers },
    }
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

export const uploadSignaturePOST = async (
  Constants,
  { image },
  handlers = {}
) => {
  const url = `https://x5uk-6qv5-rgut.n7c.xano.io/api:ic1H70PN/upload/signature`;
  const options = {
    body: JSON.stringify({ content: image }),
    headers: cleanHeaders({
      Accept: 'application/json',
      Authorization: Constants['ZRYD_AUTH_TOKEN'],
      'Content-Type': 'application/json',
      'X-Data-Source': Constants['ENV'],
    }),
    method: 'POST',
  };
  const res = await fetch(url, options);
  return handleResponse(res, handlers);
};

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
  refetchOnWindowFocus,
  refetchOnMount,
  refetchOnReconnect,
  retry,
  staleTime,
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
    {
      refetchInterval,
      refetchOnWindowFocus,
      refetchOnMount,
      refetchOnReconnect,
      retry,
      staleTime,
      handlers: { onData, ...handlers },
    }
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

export const validateCouponGET = async (Constants, _args, handlers = {}) => {
  const url = `https://x5uk-6qv5-rgut.n7c.xano.io/api:ic1H70PN/validated_coupon`;
  const options = {
    headers: cleanHeaders({
      Accept: 'application/json',
      Authorization: Constants['ZRYD_AUTH_TOKEN'],
      'Content-Type': 'application/json',
      'X-Data-Source': Constants['ENV'],
    }),
  };
  const res = await fetch(url, options);
  return handleResponse(res, handlers);
};

export const useValidateCouponGET = (
  initialArgs = {},
  { handlers = {} } = {}
) => {
  const queryClient = useQueryClient();
  const Constants = GlobalVariables.useValues();
  return useMutation(
    args => validateCouponGET(Constants, { ...initialArgs, ...args }, handlers),
    {
      onError: (err, variables, { previousValue }) => {
        if (previousValue) {
          return queryClient.setQueryData('Coupon', previousValue);
        }
      },
      onSettled: () => {
        queryClient.invalidateQueries('Coupon');
        queryClient.invalidateQueries('Coupons');
      },
    }
  );
};

export const FetchValidateCouponGET = ({
  children,
  onData = () => {},
  handlers = {},
  refetchInterval,
  refetchOnWindowFocus,
  refetchOnMount,
  refetchOnReconnect,
  retry,
  staleTime,
}) => {
  const Constants = GlobalVariables.useValues();
  const isFocused = useIsFocused();
  const prevIsFocused = usePrevious(isFocused);

  const {
    isLoading: loading,
    data,
    error,
    refetch,
  } = useValidateCouponGET(
    {},
    {
      refetchInterval,
      refetchOnWindowFocus,
      refetchOnMount,
      refetchOnReconnect,
      retry,
      staleTime,
      handlers: { onData, ...handlers },
    }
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
  return children({ loading, data, error, refetchValidateCoupon: refetch });
};

export const vehicleRentalEndPOST = async (
  Constants,
  { sku },
  handlers = {}
) => {
  const url = `https://x5uk-6qv5-rgut.n7c.xano.io/api:Z6kR7IeV/vehicle_rental/end`;
  const options = {
    body: JSON.stringify({ sku: sku }),
    headers: cleanHeaders({
      Accept: 'application/json',
      Authorization: Constants['ZRYD_AUTH_TOKEN'],
      'Content-Type': 'application/json',
      'X-Data-Source': Constants['ENV'],
    }),
    method: 'POST',
  };
  const res = await fetch(url, options);
  return handleResponse(res, handlers);
};

export const useVehicleRentalEndPOST = (
  initialArgs = {},
  { handlers = {} } = {}
) => {
  const queryClient = useQueryClient();
  const Constants = GlobalVariables.useValues();
  return useMutation(
    args =>
      vehicleRentalEndPOST(Constants, { ...initialArgs, ...args }, handlers),
    {
      onError: (err, variables, { previousValue }) => {
        if (previousValue) {
          return queryClient.setQueryData('vehicle Rental', previousValue);
        }
      },
      onSettled: () => {
        queryClient.invalidateQueries('vehicle Rental');
        queryClient.invalidateQueries('vehicle Rentals');
      },
    }
  );
};

export const FetchVehicleRentalEndPOST = ({
  children,
  onData = () => {},
  handlers = {},
  refetchInterval,
  refetchOnWindowFocus,
  refetchOnMount,
  refetchOnReconnect,
  retry,
  staleTime,
  sku,
}) => {
  const Constants = GlobalVariables.useValues();
  const isFocused = useIsFocused();
  const prevIsFocused = usePrevious(isFocused);

  const {
    isLoading: loading,
    data,
    error,
    mutate: refetch,
  } = useVehicleRentalEndPOST(
    { sku },
    {
      refetchInterval,
      refetchOnWindowFocus,
      refetchOnMount,
      refetchOnReconnect,
      retry,
      staleTime,
      handlers: { onData, ...handlers },
    }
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
  return children({ loading, data, error, refetchVehicleRentalEnd: refetch });
};

export const verifyOTPGET = async (
  Constants,
  { code, email },
  handlers = {}
) => {
  const paramsDict = {};
  if (email !== undefined) {
    paramsDict['email'] = renderParam(email);
  }
  if (code !== undefined) {
    paramsDict['code'] = renderParam(code);
  }
  const url = `https://x5uk-6qv5-rgut.n7c.xano.io/api:Sel4O0YE/forgot_password/verify${renderQueryString(
    paramsDict
  )}`;
  const options = {
    headers: cleanHeaders({
      Accept: 'application/json',
      'Content-Type': 'application/json',
      'X-Data-Source': Constants['ENV'],
    }),
  };
  const res = await fetch(url, options);
  return handleResponse(res, handlers);
};

export const useVerifyOTPGET = (
  args = {},
  {
    refetchInterval,
    refetchOnWindowFocus,
    refetchOnMount,
    refetchOnReconnect,
    retry,
    staleTime,
    handlers = {},
  } = {}
) => {
  const Constants = GlobalVariables.useValues();
  const queryClient = useQueryClient();
  return useQuery(
    ['forgot password', args],
    () => verifyOTPGET(Constants, args, handlers),
    {
      refetchInterval,
      refetchOnWindowFocus,
      refetchOnMount,
      refetchOnReconnect,
      retry,
      staleTime,
      onSuccess: () => queryClient.invalidateQueries(['forgot passwords']),
    }
  );
};

export const FetchVerifyOTPGET = ({
  children,
  onData = () => {},
  handlers = {},
  refetchInterval,
  refetchOnWindowFocus,
  refetchOnMount,
  refetchOnReconnect,
  retry,
  staleTime,
  code,
  email,
}) => {
  const Constants = GlobalVariables.useValues();
  const isFocused = useIsFocused();
  const prevIsFocused = usePrevious(isFocused);

  const {
    isLoading: loading,
    data,
    error,
    refetch,
  } = useVerifyOTPGET(
    { code, email },
    {
      refetchInterval,
      refetchOnWindowFocus,
      refetchOnMount,
      refetchOnReconnect,
      retry,
      staleTime,
      handlers: { onData, ...handlers },
    }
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
  return children({ loading, data, error, refetchVerifyOTP: refetch });
};

export const getRaiderDetailsGET = async (
  Constants,
  { rider_id },
  handlers = {}
) => {
  const url = `https://x5uk-6qv5-rgut.n7c.xano.io/api:ic1H70PN/rider/${encodeQueryParam(
    rider_id
  )}`;
  const options = {
    headers: cleanHeaders({
      Accept: 'application/json',
      'Content-Type': 'application/json',
      'X-Data-Source': Constants['ENV'],
    }),
  };
  const res = await fetch(url, options);
  return handleResponse(res, handlers);
};

export const useGetRaiderDetailsGET = (
  args = {},
  {
    refetchInterval,
    refetchOnWindowFocus,
    refetchOnMount,
    refetchOnReconnect,
    retry,
    staleTime,
    handlers = {},
  } = {}
) => {
  const Constants = GlobalVariables.useValues();
  const queryClient = useQueryClient();
  return useQuery(
    ['rider', args],
    () => getRaiderDetailsGET(Constants, args, handlers),
    {
      refetchInterval,
      refetchOnWindowFocus,
      refetchOnMount,
      refetchOnReconnect,
      retry,
      staleTime,
      onSuccess: () => queryClient.invalidateQueries(['riders']),
    }
  );
};

export const FetchGetRaiderDetailsGET = ({
  children,
  onData = () => {},
  handlers = {},
  refetchInterval,
  refetchOnWindowFocus,
  refetchOnMount,
  refetchOnReconnect,
  retry,
  staleTime,
  rider_id,
}) => {
  const Constants = GlobalVariables.useValues();
  const isFocused = useIsFocused();
  const prevIsFocused = usePrevious(isFocused);

  const {
    isLoading: loading,
    data,
    error,
    refetch,
  } = useGetRaiderDetailsGET(
    { rider_id },
    {
      refetchInterval,
      refetchOnWindowFocus,
      refetchOnMount,
      refetchOnReconnect,
      retry,
      staleTime,
      handlers: { onData, ...handlers },
    }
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
  return children({ loading, data, error, refetchGetRaiderDetails: refetch });
};

export const getUserCardsGET = async (Constants, _args, handlers = {}) => {
  const url = `https://x5uk-6qv5-rgut.n7c.xano.io/api:ic1H70PN/payment_method`;
  const options = {
    headers: cleanHeaders({
      Accept: 'application/json',
      Authorization: Constants['ZRYD_AUTH_TOKEN'],
      'Content-Type': 'application/json',
      'X-Data-Source': Constants['ENV'],
    }),
  };
  const res = await fetch(url, options);
  return handleResponse(res, handlers);
};

export const useGetUserCardsGET = (
  args = {},
  {
    refetchInterval,
    refetchOnWindowFocus,
    refetchOnMount,
    refetchOnReconnect,
    retry,
    staleTime,
    handlers = {},
  } = {}
) => {
  const Constants = GlobalVariables.useValues();
  return useQuery(
    ['Luminos', args],
    () => getUserCardsGET(Constants, args, handlers),
    {
      refetchInterval,
      refetchOnWindowFocus,
      refetchOnMount,
      refetchOnReconnect,
      retry,
      staleTime,
    }
  );
};

export const FetchGetUserCardsGET = ({
  children,
  onData = () => {},
  handlers = {},
  refetchInterval,
  refetchOnWindowFocus,
  refetchOnMount,
  refetchOnReconnect,
  retry,
  staleTime,
}) => {
  const Constants = GlobalVariables.useValues();
  const isFocused = useIsFocused();
  const prevIsFocused = usePrevious(isFocused);

  const {
    isLoading: loading,
    data,
    error,
    refetch,
  } = useGetUserCardsGET(
    {},
    {
      refetchInterval,
      refetchOnWindowFocus,
      refetchOnMount,
      refetchOnReconnect,
      retry,
      staleTime,
      handlers: { onData, ...handlers },
    }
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
  return children({ loading, data, error, refetchGetUserCards: refetch });
};

export const postALuminoCardPOST = async (
  Constants,
  {
    avs_address,
    avs_zip,
    card_number,
    expiry_month,
    expiry_year,
    name_on_card,
  },
  handlers = {}
) => {
  const url = `https://x5uk-6qv5-rgut.n7c.xano.io/api:ic1H70PN/payment_method`;
  const options = {
    body: JSON.stringify({
      card_number: card_number,
      expiry_month: expiry_month,
      expiry_year: expiry_year,
      name_on_card: name_on_card,
      avs_address: avs_address,
      avs_zip: avs_zip,
    }),
    headers: cleanHeaders({
      Accept: 'application/json',
      Authorization: Constants['ZRYD_AUTH_TOKEN'],
      'Content-Type': 'application/json',
      'X-Data-Source': Constants['ENV'],
    }),
    method: 'POST',
  };
  const res = await fetch(url, options);
  return handleResponse(res, handlers);
};

export const usePostALuminoCardPOST = (
  initialArgs = {},
  { handlers = {} } = {}
) => {
  const queryClient = useQueryClient();
  const Constants = GlobalVariables.useValues();
  return useMutation(
    args =>
      postALuminoCardPOST(Constants, { ...initialArgs, ...args }, handlers),
    {
      onError: (err, variables, { previousValue }) => {
        if (previousValue) {
          return queryClient.setQueryData('Lumino', previousValue);
        }
      },
      onSettled: () => {
        queryClient.invalidateQueries('Lumino');
        queryClient.invalidateQueries('Luminos');
      },
    }
  );
};

export const FetchPostALuminoCardPOST = ({
  children,
  onData = () => {},
  handlers = {},
  refetchInterval,
  refetchOnWindowFocus,
  refetchOnMount,
  refetchOnReconnect,
  retry,
  staleTime,
  avs_address,
  avs_zip,
  card_number,
  expiry_month,
  expiry_year,
  name_on_card,
}) => {
  const Constants = GlobalVariables.useValues();
  const isFocused = useIsFocused();
  const prevIsFocused = usePrevious(isFocused);

  const {
    isLoading: loading,
    data,
    error,
    mutate: refetch,
  } = usePostALuminoCardPOST(
    {
      avs_address,
      avs_zip,
      card_number,
      expiry_month,
      expiry_year,
      name_on_card,
    },
    {
      refetchInterval,
      refetchOnWindowFocus,
      refetchOnMount,
      refetchOnReconnect,
      retry,
      staleTime,
      handlers: { onData, ...handlers },
    }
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
  return children({ loading, data, error, refetchPostALuminoCard: refetch });
};

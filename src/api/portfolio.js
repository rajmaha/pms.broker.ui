import {
  axiosRequest,
  errorHandler,
  addMessage,
  removeEmptyFields,
} from "app/utils";
const ENDPOINT_PORTFOLIO_ACCOUNT = "PortfolioAccounts";
const ENDPOINT_PORTFOLIO_DATA = "MyPortfolio/PortfolioAccount";
const ENDPOINT_MY_PORTFOLIO = "MyPortfolio";

export const createPortfolio = (data) => {
  return async (dispatch) =>
    await axiosRequest
      .post(ENDPOINT_PORTFOLIO_ACCOUNT, removeEmptyFields(data))
      .then((res) => {
        if (res.data) {
          dispatch(
            addMessage({
              type: `success`,
              data: "Portfolio Account Created Successfully",
              title: ``,
            })
          );
          return Promise.resolve(res.data);
        } else {
          return Promise.reject("ERROR");
        }
      })
      .catch((err) => {
        dispatch(addMessage(errorHandler(err)));

        return Promise.reject(err);
      });
};

export const editPortfolio = (id, data) => async (dispatch) => {
  return await axiosRequest
    .put(`${ENDPOINT_PORTFOLIO_ACCOUNT}/${id}`, { id, ...data })
    .then((res) => {
      if (res.data) {
        dispatch(
          addMessage({
            type: `success`,
            data: "Portfolio Account Edited Successfully",
            title: ``,
          })
        );
        return Promise.resolve(res.data);
      } else {
        return Promise.reject("ERROR");
      }
    })
    .catch((err) => {
      dispatch(addMessage(errorHandler(err)));
      return Promise.reject(err);
    });
};

export const getPortfolioAccountsById = (id) => async (dispatch) => {
  return await axiosRequest
    .get(`${ENDPOINT_PORTFOLIO_ACCOUNT}/InitialData/${id}`, { params: { id } })
    .then((res) => {
      return Promise.resolve(res.data);
    })
    .catch((err) => {
      dispatch(addMessage(errorHandler(err)));
      return Promise.reject(err);
    });
};
export const getPortfolioChargeReport = (params) => async (dispatch) => {
  return await axiosRequest
    .get(`${ENDPOINT_MY_PORTFOLIO}/ChargeReport`, { params })
    .then((res) => {
      return Promise.resolve(res.data);
    })
    .catch((err) => {
      dispatch(addMessage(errorHandler(err)));
      return Promise.reject(err);
    });
};
export const getPortfolioClientReport = (params) => async (dispatch) => {
  return await axiosRequest
    .get(`${ENDPOINT_PORTFOLIO_ACCOUNT}/ClientReport`, { params })
    .then((res) => {
      return Promise.resolve(res.data);
    })
    .catch((err) => {
      dispatch(addMessage(errorHandler(err)));
      return Promise.reject(err);
    });
};
export const getPortfolioAumReport = (params) => async (dispatch) => {
  return await axiosRequest
    .get(`${ENDPOINT_MY_PORTFOLIO}/AumReport`, { params })
    .then((res) => {
      return Promise.resolve(res.data);
    })
    .catch((err) => {
      dispatch(addMessage(errorHandler(err)));
      return Promise.reject(err);
    });
};
export const getPortfolioAumPortfolioGroup = (params) => async (dispatch) => {
  return await axiosRequest
    .get(`${ENDPOINT_MY_PORTFOLIO}/GetAumPortfolioGroup`, { params })
    .then((res) => {
      return Promise.resolve(res.data);
    })
    .catch((err) => {
      dispatch(addMessage(errorHandler(err)));
      return Promise.reject(err);
    });
};
export const getPortfolioAccountsDataById = (params) => async (dispatch) => {
  // debugger;
  return await axiosRequest
    .get(ENDPOINT_PORTFOLIO_DATA, { params: params })
    .then((res) => {
      return Promise.resolve(res.data);
    })
    .catch((err) => {
      // dispatch(addMessage(errorHandler(err)));
      return Promise.reject(err);
    });
};

export const getMyPortfolioAccountById = (params) => async (dispatch) => {
  return await axiosRequest
    .get(ENDPOINT_MY_PORTFOLIO, { params: params })
    .then((res) => {
      return Promise.resolve(res.data);
    })
    .catch((err) => {
      dispatch(addMessage(errorHandler(err)));
      return Promise.reject(err);
    });
};

export const getPortfolioAccounts = (params) => async (dispatch) => {
  return await axiosRequest
    .get(ENDPOINT_PORTFOLIO_ACCOUNT, { params: params })
    .then((res) => {
      return Promise.resolve(res.data);
    })
    .catch((err) => {
      dispatch(addMessage(errorHandler(err)));
      return Promise.reject(err);
    });
};

// ------------------------------- DEFAULT DEMAT PREFIX
export const getDefaultDematPrefix = (params) => async (dispatch) => {
  try {
    const res = await axiosRequest.get("AppSetting?Name=DEFAULT_DPID");
    return res?.data;
  } catch (err) {
    dispatch(addMessage(errorHandler(err)));
    return Promise.reject(err);
  }
};

import { axiosRequest, addMessage, errorHandler } from "app/utils";

const ENDPOINT_MERO_SHARE_COMPANY = "MeroShareCompanyDetails";

export const fetchWaccDetails = (params) => {
  return (dispatch) =>
    axiosRequest
      .get(`${ENDPOINT_MERO_SHARE_COMPANY}/MeroShareCompany`, { params })
      .then((res) => {
        return Promise.resolve(res.data);
      })
      .catch((err) => {
        dispatch(addMessage(errorHandler(err)));
        return Promise.reject(err);
      });
};

export const fetchWaccQueue = (params) => {
  return (dispatch) =>
    axiosRequest
      .get(`${ENDPOINT_MERO_SHARE_COMPANY}/WaccErrorQueuePending`, { params })
      .then((res) => {
        return Promise.resolve(res.data);
      })
      .catch((err) => {
        dispatch(addMessage(errorHandler(err)));
        return Promise.reject(err);
      });
};
export const saveWaccData = (data) => {
  return (dispatch) =>
    axiosRequest
      .post(ENDPOINT_MERO_SHARE_COMPANY, data)
      .then((res) => {
        dispatch(
          addMessage({ type: `success`, data: "Wacc successfully saved" })
        );
        return Promise.resolve(res.data);
      })
      .catch((err) => {
        dispatch(addMessage(errorHandler(err)));
        return Promise.reject(err);
      });
};

export const updateWacc = (data) => {
  return (dispatch) =>
    axiosRequest
      .put(`${ENDPOINT_MERO_SHARE_COMPANY}/MeroShareCompany`, data)
      .then((res) => {
        dispatch(
          addMessage({ type: `success`, data: "WACC successfully updated" })
        );

        return Promise.resolve(res.data);
      })
      .catch((err) => {
        dispatch(addMessage(errorHandler(err)));
        return Promise.reject(err);
      });
};

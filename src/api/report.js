import { axiosRequest, addMessage, errorHandler } from "app/utils";

const ENDPOINT = "Report";

export const fetchRMWiseReport = (params) => async (dispatch) => {
  return await axiosRequest
    .get(`${ENDPOINT}/ResourceManagerWise`, { params })
    .then((res) => {
      if (res.data) {
        return Promise.resolve(res.data);
      }
    })
    .catch((err) => {
      dispatch(addMessage(errorHandler(err)));
      return Promise.reject(err);
    });
};
export const fetchAnalystWiseReport = (params) => async (dispatch) => {
  return await axiosRequest
    .get(`${ENDPOINT}/PortfolioAnalystWise`, { params })
    .then((res) => {
      if (res.data) {
        return Promise.resolve(res.data);
      }
    })
    .catch((err) => {
      dispatch(addMessage(errorHandler(err)));
      return Promise.reject(err);
    });
};
export const fetchRMWiseClientReport = (params) => async (dispatch) => {
  return await axiosRequest
    .get(`${ENDPOINT}/RMWiseClientReport`, { params })
    .then((res) => {
      if (res.data) {
        return Promise.resolve(res.data);
      }
    })
    .catch((err) => {
      dispatch(addMessage(errorHandler(err)));
      return Promise.reject(err);
    });
};

export const fetchRMAnalystPortfolioDetail = (params) => async (dispatch) => {
  return await axiosRequest
    .get(`${ENDPOINT}/RMAnalystPortfolioDetail`, { params })
    .then((res) => {
      if (res.data) {
        return Promise.resolve(res.data);
      }
    })
    .catch((err) => {
      dispatch(addMessage(errorHandler(err)));
      return Promise.reject(err);
    });
};

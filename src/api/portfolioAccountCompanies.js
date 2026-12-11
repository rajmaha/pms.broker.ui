import { axiosRequest, errorHandler, addMessage } from "app/utils";
const ENDPOINT_PORTFOLIO_ACCOUNT_COMPANY = "portfolioAccountCompanies";

export const fetchPortfolioAccountCompanies = (params) => (dispatch) =>
  axiosRequest
    .get(`${ENDPOINT_PORTFOLIO_ACCOUNT_COMPANY}`, {
      params,
    })
    .then((res) => {
      return Promise.resolve(res);
    })
    .catch((err) => {
      dispatch(addMessage(errorHandler(err)));
      return Promise.reject(err);
    });
export const fetchClientPortfolioReport = (params) => (dispatch) =>
  axiosRequest
    .get(`${ENDPOINT_PORTFOLIO_ACCOUNT_COMPANY}`, {
      params,
    })
    .then((res) => {
      return Promise.resolve(res);
    })
    .catch((err) => {
      dispatch(addMessage(errorHandler(err)));
      return Promise.reject(err);
    });

export const fetchBankStatement = (params) => (dispatch) => {
  console.log(params);
  return axiosRequest
    .get(`${ENDPOINT_PORTFOLIO_ACCOUNT_COMPANY}/BankStatement`, {
      params,
    })
    .then((res) => {
      return Promise.resolve(res.data);
    })
    .catch((err) => {
      dispatch(addMessage(errorHandler(err)));
      return Promise.reject(err);
    });
};

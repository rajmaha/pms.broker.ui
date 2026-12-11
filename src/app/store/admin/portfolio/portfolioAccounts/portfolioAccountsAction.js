import {
  PORTFOLIO_ACCOUNT_FETCHED,
  POPULATE_PORTFOLIO_ACCOUNT_LIST,
  FETCH_INITIAL_CHARGE,
  FETCH_PORTFOLIO_PAGES,
} from "./portfolioAccountsActionType";

import { addMessage } from "actions/message/message";
import { axiosRequest, convertArrayToObject, errorHandler } from "app/utils";

const ENDPOINT_PORTFOLIO_ACCOUNT = "PortfolioAccounts";
const ENDPOINT_INITIAL_DEPOSIT = "ChargeRate/InitialDepositCharge";
const ENDPOINT_APPROVE_PORTFOLIO = "/PortfolioAccounts/UpdateUnApproved";

export const peformInitialDepositFetch = async (
  dispatch,
  portfolioProductId,
  clientType
) => {
  return await axiosRequest
    .get(ENDPOINT_INITIAL_DEPOSIT, {
      params: {
        portfolioProductId: portfolioProductId,
        clientType: clientType,
      },
    })
    .then((res) => {
      if (res.data) {
        //
        dispatch({ type: FETCH_INITIAL_CHARGE, payload: res.data });
        return Promise.resolve(res.data);
      } else {
        return Promise.reject("ERROR");
      }
    })
    .catch((err) => {
      return Promise.reject("ERROR");
    });
};

export const performPortfolioAccountFetchAction = async (dispatch, data) => {
  return await axiosRequest
    .get(ENDPOINT_PORTFOLIO_ACCOUNT, { params: data })
    .then((res) => {
      if (res.data) {
        dispatch({
          type: PORTFOLIO_ACCOUNT_FETCHED,
          payload: res.data.contents,
        });
        dispatch({
          type: FETCH_PORTFOLIO_PAGES,
          payload: {
            totalPages: res.data.totalPages,
            currentPage: res.data.currentPage,
            totalRecords: res.data.totalRecords,
          },
        });
        return Promise.resolve(res.data);
      } else {
        return Promise.reject("ERROR");
      }
    })
    .catch((err) => {
      dispatch(addMessage(errorHandler(err)));
      return Promise.reject("ERROR");
    });
};

/**
 * Gets the lists of portfolio required for portolioAccount dropdown
 * @param {*} dispatch - Store dispatch
 *
 */
export const fetchPortfolioAccountLists = async (dispatch) => {
  return await axiosRequest
    .get(`${ENDPOINT_PORTFOLIO_ACCOUNT}/list`)
    .then((res) => {
      let obj;
      if (res.data?.length) {
        obj = convertArrayToObject(res.data, "portfolioAccountId");
      } else {
        obj = { isEmpty: true };
      }
      dispatch({ type: POPULATE_PORTFOLIO_ACCOUNT_LIST, payload: obj });

      return Promise.resolve(res.data);
    })
    .catch((err) => {
      dispatch(addMessage(errorHandler(err)));
      return Promise.reject("ERROR");
    });
};

export const performPortfolioApprove = (dispatch, data) => {
  return axiosRequest
    .patch(ENDPOINT_APPROVE_PORTFOLIO, data)
    .then((res) => {
      dispatch(
        addMessage({
          type: `success`,
          data: "Portfolio Approved",
          title: ``,
        })
      );
      return Promise.resolve(true);
    })
    .catch((err) => {
      dispatch(addMessage(errorHandler(err)));
      return Promise.reject("ERROR");
    });
};

export const deletePortfolioAccount = (id, remarks) => async (dispatch) => {
  return axiosRequest
    .delete(`${ENDPOINT_PORTFOLIO_ACCOUNT}/${id}`, {
      params: { id, deleteRemarks: remarks },
    })
    .then((res) => {
      if (res.data) {
        dispatch(
          addMessage({
            type: `success`,
            data: "Successfully Deleted",
            title: ``,
          })
        );
        return Promise.resolve(res.data);
      } else {
        return Promise.reject("ERROR");
      }
    })
    .catch((err) => {
      dispatch(addMessage(errorHandler(err, "portfolioAccount")));
      return Promise.reject("ERROR");
    });
};

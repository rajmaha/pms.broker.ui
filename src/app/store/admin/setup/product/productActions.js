import {
  PORTFOLIO_PRODUCT_FETCHED,
  PORTFOLIO_PRODUCT_CREATED,
  PORTFOLIO_PRODUCT_UPDATED,
} from "./productActionTypes";

import { axiosRequest, errorHandler } from "app/utils";
import { addMessage } from "actions/message/message";

const ENDPOINT_PORTFOLIO_PRODUCT = "PortfolioProduct";

export const performPortfolioProductFetchAction = (dispatch, params) => {
  return axiosRequest
    .get(ENDPOINT_PORTFOLIO_PRODUCT, { params })
    .then((res) => {
      if (res.data) {
        const { contents, totalPages, currentPage, totalRecords } = res.data;
        dispatch({
          type: PORTFOLIO_PRODUCT_FETCHED,
          payload: {
            data: contents,
            paginationData: { totalPages, currentPage, totalRecords },
          },
        });
      }
    })
    .catch((err) => {
      dispatch(addMessage(errorHandler(err)));
    });
};

export const performPortfolioProductAddAction = (dispatch, data) => {
  return axiosRequest
    .post(ENDPOINT_PORTFOLIO_PRODUCT, data)
    .then((res) => {
      if (res.data) {
        dispatch({ type: PORTFOLIO_PRODUCT_CREATED });
        dispatch(
          addMessage({
            type: `success`,
            data: "Portfolio Product Created Successfully",
            title: ``,
          })
        );

        return Promise.resolve(res.data);
      } else {
        return Promise.reject("ERROR");
      }
    })
    .catch((err) => {
      return Promise.reject("ERROR");
    });
};

export const performPortfolioProductUpdateAction = (dispatch, id, data) => {
  return axiosRequest
    .put(`${ENDPOINT_PORTFOLIO_PRODUCT}/${id}`, data)
    .then((res) => {
      if (res.data) {
        dispatch({ type: PORTFOLIO_PRODUCT_UPDATED });
        dispatch(
          addMessage({
            type: `success`,
            data: "Portfolio Product Updated Successfully",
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
      return Promise.reject("ERROR");
    });
};

export const deleteProduct = (id, remarks) => async (dispatch) => {
  return axiosRequest
    .delete(`${ENDPOINT_PORTFOLIO_PRODUCT}/${id}`, {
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
        performPortfolioProductFetchAction(dispatch, {});

        return Promise.resolve(res.data);
      } else {
        return Promise.reject("ERROR");
      }
    })
    .catch((err) => {
      dispatch(addMessage(errorHandler(err, "portfolioProduct")));
      return Promise.reject("ERROR");
    });
};

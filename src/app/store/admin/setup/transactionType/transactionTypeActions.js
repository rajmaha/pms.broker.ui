import { addMessage } from "actions/message/message";
import { FETCH_TRANSACTION_TYPE } from "./transactionTypeTypes";

import { axiosRequest, errorHandler } from "app/utils";

const ENDPOINT_TRANSACTION_TYPE = "/TransactionType";

export const fetchTransactionType = async (dispatch) => {
  return axiosRequest
    .get(`${ENDPOINT_TRANSACTION_TYPE}`)
    .then((res) => {
      if (res.data) {
        dispatch({
          type: FETCH_TRANSACTION_TYPE,
          payload: res.data,
        });
        return Promise.resolve(res.data);
      } else {
      }
    })
    .catch((err) => {
      console.error("error", err);
    });
};

export const addTransactionType = (data) => async (dispatch) => {
  return axiosRequest
    .post(ENDPOINT_TRANSACTION_TYPE, data)
    .then((res) => {
      if (res.data) {
        dispatch(
          addMessage({
            type: `success`,
            data: "Successfully Added",
            title: ``,
          })
        );
        fetchTransactionType(dispatch);

        return Promise.resolve(res.data);
      } else {
        return Promise.reject("ERROR");
      }
    })
    .catch((err) => {
      dispatch(addMessage(errorHandler(err, "transactionType")));
      return Promise.reject("ERROR");
    });
};

//  Updates the transactionType using id
export const updateTransactionType = (data) => async (dispatch) => {
  return axiosRequest
    .put(`${ENDPOINT_TRANSACTION_TYPE}/${data.id}`, data)
    .then((res) => {
      if (res.data) {
        dispatch(
          addMessage({
            type: `success`,
            data: "Successfully Edited",
            title: ``,
          })
        );

        fetchTransactionType(dispatch);
        return Promise.resolve(res.data);
      } else {
        return Promise.reject("ERROR");
      }
    })
    .catch((err) => {
      addMessage({
        type: `error`,
        data: "Adding Failed. Please Try again",
        title: ``,
      });
      return Promise.reject("ERROR");
    });
};

//  Updates the transactionType using id
export const deleteTransactionType = (id, remarks) => async (dispatch) => {
  return axiosRequest
    .delete(`${ENDPOINT_TRANSACTION_TYPE}/${id}`, {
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
        fetchTransactionType(dispatch);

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

import { axiosRequest, addMessage, errorHandler } from "app/utils";

const ENDPOINT = "receipt";

export function depositToBank(data) {
  return (dispatch) =>
    axiosRequest
      .post(`${ENDPOINT}/bankDeposit`, data)
      .then((res) => {
        dispatch(
          addMessage({
            type: `success`,
            data: "Deposited to Bank Successfully",
            title: ``,
          })
        );
      })
      .catch((err) => dispatch(addMessage(errorHandler(err))));
}
export function depositChargeToBank(data) {
  return (dispatch) =>
    axiosRequest
      .post(`${ENDPOINT}/ChargeDeposit`, data)
      .then((res) => {
        dispatch(
          addMessage({
            type: `success`,
            data: "Deposited to Bank Successfully",
            title: ``,
          })
        );
      })
      .catch((err) => dispatch(addMessage(errorHandler(err))));
}

export const fetchReceipt = (params) => (dispatch) => {
  return axiosRequest
    .get(`${ENDPOINT}/cashReceipts`, { params })
    .then((res) => {
      if (res.data) {
        return Promise.resolve(res.data);
      }
    })
    .catch((error) => {
      dispatch(addMessage(errorHandler(error)));
      return Promise.reject(error);
    });
};

export const deleteReceipt = (id, remarks) => (dispatch) => {
  return axiosRequest
    .delete(`${ENDPOINT}/${id}`, {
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
      dispatch(addMessage(errorHandler(err, "chargeRate")));
      return Promise.reject("ERROR");
    });
};

export const createReceipt = (data) => (dispatch) => {
  return axiosRequest
    .post(ENDPOINT, data)
    .then((res) => {
      if (res.data) {
        dispatch(
          addMessage({
            type: `success`,
            data: "Receipt created successfully",
            title: ``,
          })
        );
        return Promise.resolve(res.data);
      } else {
        return Promise.reject("ERROR");
      }
    })
    .catch((error) => {
      dispatch(addMessage(errorHandler(error)));
      return Promise.reject("ERROR");
    });
};

export const bulkDeleteReceipt = (ids, remarks) => (dispatch) => {
  return axiosRequest
    .delete(`${ENDPOINT}`, {
      params: { ids, deleteRemarks: remarks },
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
      dispatch(addMessage(errorHandler(err, "chargeRate")));
      return Promise.reject("ERROR");
    });
};
export const editReceipt = (id, data) => (dispatch) => {
  return axiosRequest
    .put(`${ENDPOINT}/${id}`, data)
    .then((res) => {
      if (res.data) {
        dispatch(
          addMessage({
            type: `success`,
            data: "Receipt edited successfully",
            title: ``,
          })
        );
        return Promise.resolve(res.data);
      } else {
        return Promise.reject("ERROR");
      }
    })
    .catch((error) => {
      dispatch(addMessage(errorHandler(error)));
      return Promise.reject("ERROR");
    });
};

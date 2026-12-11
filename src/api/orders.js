import { axiosRequest, addMessage, errorHandler } from "app/utils";

const ENDPOINT = "Orders";

export function fetchOrders(params) {
  return (dispatch) =>
    axiosRequest
      .get(`${ENDPOINT}/`, { params })
      .then((res) => {
        return Promise.resolve(res.data);
      })
      .catch((err) => {
        dispatch(addMessage(errorHandler(err)));
        return Promise.reject("ERROR");
      });
}

// export function fetchOrdersHistory(params) => dispatch => {
//   axiosRequest
//     .get(`${ENDPOINT}/`,)
// }

export function creteOrder(data) {
  return (dispatch) =>
    axiosRequest
      .post(`${ENDPOINT}`, data)
      .then((res) => {
        dispatch(
          addMessage({
            type: `success`,
            data: "Order Created successfully",
            title: ``,
          })
        );
        return Promise.resolve(res);
      })
      .catch((err) => {
        dispatch(addMessage(errorHandler(err)));
        return Promise.reject("ERROR");
      });
}

export function deleteorder(id, remarks) {
  const params = { IdList: id, deleteRemarks: remarks };

  return (dispatch) =>
    axiosRequest
      .delete(`${ENDPOINT}/delete`, {
        params,
      })
      .then((res) => {
        dispatch(
          addMessage({
            type: `success`,
            data: "Order deleted",
            title: ``,
          })
        );
        return Promise.resolve(res);
      })
      .catch((err) => {
        dispatch(addMessage(errorHandler(err)));
        return Promise.reject("ERROR");
      });
}

export function approveOrders(data) {
  return (dispatch) =>
    axiosRequest
      .put(`${ENDPOINT}`, data)
      .then((res) => {
        dispatch(
          addMessage({
            type: `success`,
            data: "Orders Approved",
            title: ``,
          })
        );
        return Promise.resolve(res);
      })
      .catch((err) => {
        dispatch(addMessage(errorHandler(err)));
        return Promise.reject("ERROR");
      });
}
export function rejectOrders(data) {
  return (dispatch) =>
    axiosRequest
      .put(`${ENDPOINT}/reject`, data)
      .then((res) => {
        dispatch(
          addMessage({
            type: `success`,
            data: "Order Rejected",
            title: ``,
          })
        );
        return Promise.resolve(res);
      })
      .catch((err) => {
        dispatch(addMessage(errorHandler(err)));
        return Promise.reject("ERROR");
      });
}
export function placeOrders(data, direction) {
  return (dispatch) =>
    axiosRequest
      .put(`${ENDPOINT}/placeOrder/${direction}`, data)
      .then((res) => {
        dispatch(
          addMessage({
            type: `success`,
            data: "Order Placed Successfully",
            title: ``,
          })
        );
        return Promise.resolve(res);
      })
      .catch((err) => {
        dispatch(addMessage(errorHandler(err)));
        return Promise.reject("ERROR");
      });
}

export function updateOrderStatus(data) {
  return (dispatch) =>
    axiosRequest
      .put(`${ENDPOINT}/UpdateStatusCompleted`, data)
      .then((res) => {
        dispatch(
          addMessage({
            type: `success`,
            data: "Orders Completed",
            title: ``,
          })
        );
        return Promise.resolve(res);
      })
      .catch((err) => {
        dispatch(addMessage(errorHandler(err)));
        return Promise.reject("ERROR");
      });
}

import { axiosRequest, addMessage, errorHandler } from "app/utils";

const ENDPOINT_BILL = "Bill";
export const fetchBillsList = (params) => {
  return (dispatch) =>
    axiosRequest
      .get("Bill", { params })
      .then((res) => {
        return Promise.resolve(res);
      })
      .catch((err) => {
        dispatch(addMessage(errorHandler(err)));
        return Promise.reject(err);
      });
};

export const getBillsForPrint = (id) => {
  return (dispatch) =>
    axiosRequest
      .get(`Bill/list`, { params: { id } })
      .then((res) => {
        return Promise.resolve(res.data);
      })
      .catch((err) => {
        console.error(err);
        dispatch(addMessage(errorHandler(err)));
      });
};
export function deleteBill(id, remarks) {
  return (dispatch) =>
    axiosRequest
      .delete(`${ENDPOINT_BILL}/${id}`, {
        params: { id: id, deleteRemarks: remarks },
      })
      .then((res) => {
        dispatch(
          addMessage({
            type: `success`,
            data: "Bill Deleted successfully",
            title: ``,
          })
        );
        return Promise.resolve(res);
      })
      .catch((error) => {
        dispatch(addMessage(errorHandler(error, "bill")));
        return Promise.reject(error);
      });
}

export const createBillPayment = (data) => async (dispatch) => {
  return axiosRequest
    .post("Bill", data)
    .then((res) => {
      dispatch(
        addMessage({
          type: `success`,
          data: "Bill Created successfully",
          title: ``,
        })
      );
      return Promise.resolve(res.data);
    })
    .catch((error) => {
      dispatch(addMessage(errorHandler(error)));
      return Promise.reject(error);
    });

  // postData(dispatch, postData);
};

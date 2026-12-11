import { axiosRequest, addMessage, errorHandler } from "app/utils";

const ENDPOINT_BILLADJUSTMENT = "BillAdjustment";
export const fetchBillAdjustmentList = (params) => {
  return (dispatch) =>
    axiosRequest
      .get("BillAdjustment", { params })
      .then((res) => {
        return Promise.resolve(res);
      })
      .catch((err) => {
        dispatch(addMessage(errorHandler(err)));
        return Promise.reject(err);
      });
};
export const fetchBillToBeAdjusted = (params) => {
  return (dispatch) =>
    axiosRequest
      .get(`${ENDPOINT_BILLADJUSTMENT}/Bills`, { params })
      .then((res) => {
        return Promise.resolve(res);
      })
      .catch((err) => {
        dispatch(addMessage(errorHandler(err)));
        return Promise.reject(err);
      });
};
export const fetchBillAdjustmentDetial = (id) => {
  return (dispatch) =>
    axiosRequest
      .get(`${ENDPOINT_BILLADJUSTMENT}/Details/${id.id}`)
      .then((res) => {
        return Promise.resolve(res);
      })
      .catch((err) => {
        dispatch(addMessage(errorHandler(err)));
        return Promise.reject(err);
      });
};

export const createBillAdjustment = (data) => async (dispatch) => {
  return axiosRequest
    .post("BillAdjustment", data)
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
export function deleteBillAdjustment(id, remarks) {
  return (dispatch) =>
    axiosRequest
      .delete(`${ENDPOINT_BILLADJUSTMENT}/${id}`, {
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

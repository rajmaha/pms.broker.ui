import { axiosRequest, errorHandler, addMessage } from "app/utils";
const ENDPOINT = "Charge";

export const fetchChargeExpirationApi = `${ENDPOINT}/chargeExpiration`;

export const getChargeCalculation = (data) => async (dispatch) => {
  return axiosRequest
    .post(`${ENDPOINT}/chargeCalculation`, { ...data })
    .then((res) => {
      if (res.data) {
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

export const approveCharges = (data) => async (dispatch) => {
  return axiosRequest
    .post(`${ENDPOINT}/ApproveChargeExpiration`, data)
    .then((res) => {
      dispatch(
        addMessage({
          type: `success`,
          data: "Approved successfully",
          title: ``,
        })
      );
      if (res.data) {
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

export function deleteChargeExpiration(id, remarks) {
  return (dispatch) =>
    axiosRequest
      .delete(`${ENDPOINT}/chargeExpiration`, {
        params: {
          portfolioTransactionIds: id,
          deleteRemarks: remarks,
        },
      })
      .then((res) => {
        dispatch(
          addMessage({
            type: `success`,
            data: "Charge Deleted successfully",
            title: ``,
          })
        );
        return Promise.resolve(res);
      })
      .catch((error) => {
        dispatch(addMessage(errorHandler(error)));
        return Promise.reject(error);
      });
}

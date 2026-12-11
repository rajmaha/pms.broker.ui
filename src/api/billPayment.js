import { axiosRequest, errorHandler, addMessage } from "app/utils";

const ENDPOINT = "BillPayment";
// const fetchPaymentPending = (params) => {
//   return (dispatch) =>
//     axiosRequest
//       .get(ENDPOINT, { params, isApproved: false })
//       .then((res) => {
//         return Promise.resolve(res.data);
//       })
//       .catch((err) => {
//         dispatch(addMessage(errorHandler(err)));
//         return Promise.reject(err);
//       });
// };

const fetchPayment = (params) => {
  return (dispatch) =>
    axiosRequest
      .get(ENDPOINT, { params })
      .then((res) => {
        return Promise.resolve(res.data);
      })
      .catch((err) => {
        dispatch(addMessage(errorHandler(err)));
        return Promise.reject(err);
      });
};

export function depositWithDrawalChargeToBank(data) {
  return (dispatch) =>
    axiosRequest
      .post(`${ENDPOINT}/ChargePayment`, data)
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
export const editPayment = (id, data) => (dispatch) => {
  return axiosRequest
    .put(`${ENDPOINT}/${id}`, data)
    .then((res) => {
      if (res.data) {
        dispatch(
          addMessage({
            type: `success`,
            data: "Payment edited successfully",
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

export const editBillPayment = (dispatch, data) => {
  return axiosRequest
    .put(`${ENDPOINT}/Approve`, data)
    .then((res) => {
      dispatch(
        addMessage({
          type: `success`,
          data: "Successfully Approved",
          title: ``,
        })
      );
      // dispatch(getBankList());
      return Promise.resolve(res.data);
    })
    .catch((err) => {
      dispatch(addMessage(errorHandler(err)));
      return Promise.reject("ERROR");
    });
};

const deletePayment = (id, remarks) => async (dispatch) => {
  return axiosRequest
    .delete(`${ENDPOINT}`, {
      params: { id, deleteRemarks: remarks },
    })
    .then((res) => {
      dispatch(
        addMessage({
          type: `success`,
          data: "Bill Payment Successfully Deleted",
          title: ``,
        })
      );
      return Promise.resolve(res.data);
    })
    .catch((err) => {
      dispatch(addMessage(errorHandler(err, "billPayment")));
      return Promise.reject("ERROR");
    });
};

export const submitBillPayment = async (dispatch, data) => {
  debugger;
  return await axiosRequest
    .post("/BillPayment", data)
    .then((res) => {
      dispatch(
        addMessage({
          type: `success`,
          data: "Successfully submitted",
          title: ``,
        })
      );
      return Promise.resolve(res.data);
    })
    .catch((err) => {
      dispatch(addMessage(errorHandler(err)));
      return Promise.reject(Error);
    });
};

export { fetchPayment, deletePayment };

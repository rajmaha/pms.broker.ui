import { addMessage, axiosRequest, errorHandler } from "app/utils";

const ENDPOINT = "/BankReconciliation";

export const fetchBankStatementReconciliationApi = ENDPOINT;
export const fetchBankReconciliationDetailByIdApi = (id) =>
  `${ENDPOINT}/detail/${id}`;
export const fetchBankReconciliationDetailByToleranceApi = (id) =>
  `${ENDPOINT}/tolerance`;

export const searchBankStatementById = (params) => (dispatch) => {
  return axiosRequest
    .get(`${ENDPOINT}/BankStamentSearch`, { params })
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

export const importBankStatement = (data) => (dispatch) => {
  return axiosRequest
    .post(ENDPOINT, data)
    .then((res) => {
      dispatch(
        addMessage({
          type: `success`,
          data: `Bank Statement Uploaded Successfully`,
          titile: ``,
        })
      );
      return Promise.resolve(res.data);
    })
    .catch((error) => {
      dispatch(addMessage(errorHandler(error)));
      return Promise.reject(error);
    });
};

export const reconcile = (data) => async (dispatch) => {
  return axiosRequest
    .put(`${ENDPOINT}/reconcile`, data)
    .then((res) => {
      if (res.data) {
        dispatch(
          addMessage({
            type: `success`,
            data: "Successfully Reconciled",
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
export function deleteBankStatementReconciliation(id, remarks) {
  return (dispatch) =>
    axiosRequest
      .delete(`${ENDPOINT}/${id}`, {
        params: { id: id, deleteRemarks: remarks },
      })
      .then((res) => {
        dispatch(
          addMessage({
            type: `success`,
            data: "Bank Deleted successfully",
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

export const fetchReconciliationReportApi = `${ENDPOINT}/listReconcileData`;

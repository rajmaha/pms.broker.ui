import { addMessage, axiosRequest, errorHandler } from "app/utils";
const ENDPOINT = "/fixedDepositAccount";

export const fetchFdAccountApi = ENDPOINT;

export const fetchIpsFundTransfer = (id) => (dispatch) => {
  return axiosRequest
    .get(`${ENDPOINT}/ipsFundTransfer/${id}`)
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

export const fetchFrReceipt = (params) => (dispatch) => {
  return axiosRequest
    .get(`${ENDPOINT}/getFRReceipt`, { params })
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

export const fetchFrClientDetails = `${ENDPOINT}/FRClientDetails`

export const fetchFdMemo = (params) => (dispatch) => {
  return axiosRequest
    .get(`${ENDPOINT}/getMemoReport`, { params })

    .then((res) => {
      if (res.data) {
        return Promise.resolve(res.data);
      }
    })
    .catch((error) => {
      dispatch(addMessage(errorHandler(error)));
    });
};

export const fetchBfiReport = (params) => async (dispatch) => {
  return await axiosRequest
    .get(`${ENDPOINT}/getBfiReport`, { params })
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

export const deleteFixedDepositAccount = (id, remarks) => (dispatch) => {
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

export const fetchExpirationReport = (params) => async (dispatch) => {
  return await axiosRequest
    .get(`${ENDPOINT}/getExpirationReport`, { params })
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

export const fetchFdInterestDetails = (params) => async (dispatch) => {
  return await axiosRequest
    .get(`${ENDPOINT}/getFDInterestDetailsSolo`, { params })
    .then((res) => {
      if (res.data) {
        return Promise.resolve(res.data);
      } else {
        dispatch(addMessage({ type: "error", data: "Data Not Found" }));
      }
    })
    .catch((error) => {
      dispatch(addMessage(errorHandler(error)));
      return Promise.reject(error);
    });
};
export const fetchAllFdInterestDetails = (params) => async (dispatch) => {
  return await axiosRequest
    .get(`${ENDPOINT}/GetFDInterestCalculationSummary`, { params })
    .then((res) => {
      if (res.data) {
        return Promise.resolve(res.data);
      } else {
        dispatch(addMessage({ type: "error", data: "Data Not Found" }));
      }
    })
    .catch((error) => {
      dispatch(addMessage(errorHandler(error)));
      return Promise.reject(error);
    });
};
export const fetchMemoBfis = (data) => async (dispatch) => {
  return await axiosRequest
    .get(`${ENDPOINT}/GetMemoBfis`, {
      params: {
        BfiiBankAccountIds: data.BfiiBankAccountIds,
        FiscalYearId: data.fiscalYearId,
        fiscalPaymentPeriod: data.fiscalPaymentPeriod,
      },
    })
    .then((res) => {
      if (res.data) {
        return Promise.resolve(res.data);
      } else {
        dispatch(
          addMessage({
            type: `error`,
            data: "No Data Available",
            title: ``,
          })
        );
      }
    })
    .catch((error) => {
      dispatch(addMessage(errorHandler(error)));
      return Promise.reject(error);
    });
};

export const fetchFRAccountData = (id) => (dispatch) => {
  return axiosRequest
    .get(`${ENDPOINT}/${id}`)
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

export const createFRAccount = (data) => (dispatch) => {
  return axiosRequest
    .post(ENDPOINT, data)
    .then((res) => {
      if (res.data) {
        dispatch(
          addMessage({
            type: `success`,
            data: "FR Account created successfully",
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

export const editFRAccount = (id, data) => (dispatch) => {
  return axiosRequest
    .put(`${ENDPOINT}/${id}`, { id, ...data })
    .then((res) => {
      if (res.data) {
        dispatch(
          addMessage({
            type: `success`,
            data: "FR Account edited successfully",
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

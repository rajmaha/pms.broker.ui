import { addMessage, axiosRequest, errorHandler } from "app/utils";
const ENDPOINT = "fdPortfolioAccount";

export const createFixedDepositAccount = (data) => {
  return async (dispatch) =>
    await axiosRequest
      .post(ENDPOINT, data)
      .then((res) => {
        if (res.data) {
          dispatch(
            addMessage({
              type: `success`,
              data: "Fixed Deposit Account Created Successfully",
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

        return Promise.reject(err);
      });
};

export const updateFixedDepositAccount = (data, id) => {
  return async (dispatch) =>
    await axiosRequest
      .put(`${ENDPOINT}/${id}`, data)
      .then((res) => {
        if (res.data) {
          dispatch(
            addMessage({
              type: `success`,
              data: "Fixed Deposit Account Update Successfully",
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

        return Promise.reject(err);
      });
};

export const fetchFixedDepositAccountApi = ENDPOINT;
export const fetchFixedDepositAccount = (params) => async (dispatch) => {
  return await axiosRequest
    .get(ENDPOINT, { params })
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

export const approveFixedDeposit = (data) => {
  return async (dispatch) =>
    await axiosRequest
      .post(`${ENDPOINT}/UpdateUnApproved`, data)
      .then((res) => {
        if (res.data) {
          dispatch(
            addMessage({
              type: `success`,
              data: "Fixed Deposit Account Approved Successfully",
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

        return Promise.reject(err);
      });
};

export const fetchYearWiseFdPortfolio = (params) => async (dispatch) => {
  return await axiosRequest
    .get(`${ENDPOINT}/fdPortfolioYearWise`, { params })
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

export const deleteFixedDeposit = (id, remarks) => {
  return async (dispatch) =>
    await axiosRequest
      .delete(ENDPOINT, {
        params: {
          id,
          deleteRemarks: remarks,
        },
      })
      .then((res) => {
        if (res.data) {
          dispatch(
            addMessage({
              type: `success`,
              data: "Fixed Deposit Account Deleted Successfully",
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

        return Promise.reject(err);
      });
};

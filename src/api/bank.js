import {
  addMessage,
  axiosRequest,
  errorHandler,
  removeEmptyFields,
} from "app/utils";

const ENDPOINT = "/bank";
const ENDPOINT_BANK_BRANCH = "/Bank/Branch";

export const getBankList = async (dispatch, params) => {
  return await axiosRequest
    .get(ENDPOINT, { params })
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

export const createBank = async (dispatch, params) => {
  return await axiosRequest
    .post(ENDPOINT, removeEmptyFields(params))
    .then((res) => {
      dispatch(
        addMessage({
          type: `success`,
          data: `Bank Created Successfully`,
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

export const editBank = (id, data) => async (dispatch) => {
  return axiosRequest
    .put(`${ENDPOINT}/${id}`, { id, ...data })
    .then((res) => {
      if (res.data) {
        dispatch(
          addMessage({
            type: `success`,
            data: "Successfully Edited",
            title: ``,
          })
        );
        // dispatch(getBankList());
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

export function deleteBank(id, remarks) {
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

export function deleteBankBranch(id) {
  return (dispatch) =>
    axiosRequest
      .delete(`${ENDPOINT_BANK_BRANCH}/${id}`)
      .then((res) => {
        dispatch(
          addMessage({
            type: `success`,
            data: "Branch Deleted successfully",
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

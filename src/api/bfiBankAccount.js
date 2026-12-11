import { axiosRequest, errorHandler, addMessage } from "app/utils";

const ENDPOINT = "/BFIBankAccount";

export const fetchBfiBankAccountApi = ENDPOINT;

export const createBfiBankAccount = async (dispatch, data) => {
  return await axiosRequest
    .post(ENDPOINT, data)
    .then((res) => {
      if (res.data) {
        dispatch(
          addMessage({
            type: `success`,
            data: "BFI Bank created successfully",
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

export function deleteBfiBankAccount(id, remarks) {
  return (dispatch) =>
    axiosRequest
      .delete(`${ENDPOINT}/${id}`, {
        params: { id: id, deleteRemarks: remarks },
      })
      .then((res) => {
        dispatch(
          addMessage({
            type: `success`,
            data: "BFI Bank Account Deleted Successfully",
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

export function editBfiBankAccount(id, data) {
  return (dispatch) =>
    axiosRequest
      .put(`${ENDPOINT}/${id}`, { id: id, ...data })
      .then((res) => {
        dispatch(
          addMessage({
            type: `success`,
            data: "Bfi Bank Account Edited successfully",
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

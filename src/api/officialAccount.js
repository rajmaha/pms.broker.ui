import { axiosRequest, errorHandler, addMessage } from "app/utils";

const ENDPOINT = "/officalAccount";

export const fetchOfficialAccount = (params) => async (dispatch) => {
  return await axiosRequest
    .get(`${ENDPOINT}`, {
      params,
    })
    .then((res) => {
      return Promise.resolve(res.data);
    })
    .catch((err) => {
      dispatch(addMessage(errorHandler(err)));
      return Promise.reject("ERROR");
    });
};

export function deleteOfficialAccount(id, remarks) {
  return (dispatch) =>
    axiosRequest
      .delete(`${ENDPOINT}/${id}`, {
        params: { id, deleteRemarks: remarks },
      })
      .then((res) => {
        dispatch(
          addMessage({
            type: "success",
            data: "Official Account Deleted Successfully",
          })
        );
        return Promise.resolve(res);
      })
      .catch((err) => {
        dispatch(addMessage(errorHandler(err)));
        return Promise.resolve(err);
      });
}

export const editOfficialAccount = (data) => (dispatch) => {
  return axiosRequest
    .put(`${ENDPOINT}`, data)
    .then((res) => {
      dispatch(
        addMessage({ type: "success", data: "Successfully Edited", title: "" })
      );
      return Promise.resolve(res.data);
    })
    .catch((err) => {
      dispatch(addMessage(errorHandler(err)));
      return Promise.reject(err);
    });
};

export const addOfficialAccount = (data) => (dispatch) => {
  return axiosRequest
    .post(`${ENDPOINT}`, data)
    .then((res) => {
      dispatch(
        addMessage({
          type: `success`,
          data: "Successfully Added",
          title: ``,
        })
      );
      return Promise.resolve(res.data);
    })
    .catch((err) => {
      dispatch(addMessage(errorHandler(err)));
      return Promise.reject(err);
    });
};

import { addMessage, axiosRequest, errorHandler } from "app/utils";

const ENDPOINT_CLIENT_KYC = "clientKyc";

export const createClientKyc = (data) => async (dispatch) => {
  return await axiosRequest
    .post(`${ENDPOINT_CLIENT_KYC}/personalInfo`, data)
    .then((res) => {
      if (res.data.sessionToken) {
        dispatch({ type: "USER_LOGGED_IN", payload: res.data.sessionToken });
      }
      return Promise.resolve(res.data);
    })
    .catch((error) => {
      let response = errorHandler(error);
      if (response.type === "validation") {
        // dispatch(
        //   addMessage({
        //     type: `error`,
        //     data: response,
        //     title: ``,
        //   })
        // );
        return Promise.reject(response.data);
      }
      dispatch(addMessage(errorHandler(error)));
      return Promise.reject(error);
    });
};

export const getClientKyc = ({ type, id }) => async (dispatch) => {
  const url = type
    ? `${ENDPOINT_CLIENT_KYC}/${type}/${id}`
    : `${ENDPOINT_CLIENT_KYC}/${id}`;
  return await axiosRequest
    .get(url)
    .then((res) => {
      return Promise.resolve(res.data);
    })
    .catch((error) => {
      let response = errorHandler(error);
      if (response.type === "validation") {
        // dispatch(
        //   addMessage({
        //     type: `error`,
        //     data: response,
        //     title: ``,
        //   })
        // );
        return Promise.reject(response.data);
      }
      dispatch(addMessage(errorHandler(error)));
      return Promise.reject(error);
    });
};

export const getClientKycPersonalInfo = (id) => (dispatch) =>
  dispatch(getClientKyc({ type: "personalInfo", id }));

export const getClientKycAbroad = (id) => (dispatch) =>
  dispatch(getClientKyc({ type: "abroadDetail", id }));

export const getClientKycAddress = (id) => (dispatch) =>
  dispatch(getClientKyc({ type: "address", id }));

export const getClientKycBank = (id) => (dispatch) =>
  dispatch(getClientKyc({ type: "bankAccount", id }));

export const getClientKycOccupation = (id) => (dispatch) =>
  dispatch(getClientKyc({ type: "occupation", id }));

export const getClientKycConfirm = (id) => (dispatch) =>
  dispatch(getClientKyc({ type: "confirm", id }));

export const getClientKycDocument = (id) => (dispatch) =>
  dispatch(getClientKyc({ type: "userDocument", id }));

export const getClientalKycOfficialData = (id) => (dispatch) =>
  dispatch(getClientKyc({ type: "officialData", id }));

export const editClientKyc = ({ type, id, data }) => async (dispatch) => {
  return await axiosRequest
    .put(`${ENDPOINT_CLIENT_KYC}/${type}/${id}`, data)
    .then((res) => {
      return Promise.resolve(res.data);
    })
    .catch((error) => {
      let response = errorHandler(error);
      if (response.type === "validation") {
        // dispatch(
        //   addMessage({
        //     type: `error`,
        //     data: response,
        //     title: ``,
        //   })
        // );
        return Promise.reject(response.data);
      }
      dispatch(addMessage(errorHandler(error)));
      return Promise.reject(error);
    });
};

export const editClientKycPersonalInfo = (id, data) => (dispatch) =>
  dispatch(editClientKyc({ type: "personalInfo", id, data }));

export const editClientKycAbroad = (id, data) => (dispatch) =>
  dispatch(editClientKyc({ type: "abroadDetail", id, data }));

export const editClientKycAddress = (id, data) => (dispatch) =>
  dispatch(editClientKyc({ type: "address", id, data }));

export const editClientKycBank = (id, data) => (dispatch) =>
  dispatch(editClientKyc({ type: "bankAccount", id, data }));

export const editClientKycOccupation = (id, data) => (dispatch) =>
  dispatch(editClientKyc({ type: "occupation", id, data }));

export const editClientKycDocument = (id, formData) => async (dispatch) => {
  return await axiosRequest
    .put(`${ENDPOINT_CLIENT_KYC}/userDocument/${id}`, formData, {
      headers: { "Content-Type": "multipart/form-data" },
    })
    .then((res) => {
      return Promise.resolve(res.data);
    })
    .catch((error) => {
      let response = errorHandler(error);
      if (response.type === "validation") {
        // dispatch(
        //   addMessage({
        //     type: `error`,
        //     data: response,
        //     title: ``,
        //   })
        // );
        return Promise.reject(response.data);
      }
      dispatch(addMessage(errorHandler(error)));
      return Promise.reject();
    });
};

export const editClientKycConfirm = (id, data) => (dispatch) =>
  dispatch(editClientKyc({ type: "confirm", id, data }));

export const editClientKycOfficialData = (id, data) => (dispatch) =>
  dispatch(editClientKyc({ type: "officialData", id, data }));

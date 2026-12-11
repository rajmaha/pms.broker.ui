import {
  addMessage,
  axiosRequest,
  errorHandler,
  removeEmptyFields,
} from "app/utils";

const ENDPOINT_INSTITUTION = "institutionKyc";

export const createInstitutionKyc = (data) => async (dispatch) => {
  return await axiosRequest
    .post(`${ENDPOINT_INSTITUTION}`, removeEmptyFields(data))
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

export const getInstitutionKyc = ({ type, id }) => async (dispatch) => {
  const url = type
    ? `${ENDPOINT_INSTITUTION}/${type}/${id}`
    : `${ENDPOINT_INSTITUTION}/${id}`;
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

export const getInstitutionKycInfo = ({ id }) => async (dispatch) => {
  const url = `${ENDPOINT_INSTITUTION}/institutionInfo/${id}`;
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

export const getInstitutionKycMemberDetails = (id) => (dispatch) =>
  dispatch(getInstitutionKyc({ type: "memberDetail", id }));

export const getInstitutionKycDetails = (id) => (dispatch) =>
  dispatch(getInstitutionKyc({ id }));

export const getInstitutionAddress = (id) => (dispatch) =>
  dispatch(getInstitutionKyc({ type: "address", id }));

export const getInstitutionKycBank = (id) => (dispatch) =>
  dispatch(getInstitutionKyc({ type: "bankAccount", id }));

export const getInstitutionKycOfficialData = (id) => (dispatch) =>
  dispatch(getInstitutionKyc({ type: "officialData", id }));

export const getInstitutionKycConfirm = (id) => (dispatch) =>
  dispatch(getInstitutionKyc({ type: "confirm", id }));

export const getInstitutionKycDocument = (id) => (dispatch) =>
  dispatch(getInstitutionKyc({ type: "userDocument", id }));

export const editInstitutionKyc = ({ type, id, data }) => async (dispatch) => {
  const url = type
    ? `${ENDPOINT_INSTITUTION}/${type}/${id}`
    : `${ENDPOINT_INSTITUTION}/${id}`;
  return await axiosRequest
    .put(url, data)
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

export const editInstitutionKycMemberDetails = (id, data) => (dispatch) =>
  dispatch(editInstitutionKyc({ type: "memberDetail", id, data }));

export const editInstitutionKycAddress = (id, data) => (dispatch) =>
  dispatch(editInstitutionKyc({ type: "address", id, data }));

export const editInstitutionKycBank = (id, data) => (dispatch) =>
  dispatch(editInstitutionKyc({ type: "bankAccount", id, data }));

export const editInstitutionKycDocument = (id, formData) => async (
  dispatch
) => {
  return await axiosRequest
    .put(`${ENDPOINT_INSTITUTION}/userDocument/${id}`, formData, {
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
      return Promise.reject(error);
    });
};

export const editInstitutionKycConfirm = (id, data) => (dispatch) =>
  dispatch(editInstitutionKyc({ type: "confirm", id, data }));

export const editInstitutionKycOfficialData = (id, data) => (dispatch) =>
  dispatch(editInstitutionKyc({ type: "officialData", id, data }));

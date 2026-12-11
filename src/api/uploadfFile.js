import { addMessage, axiosRequest, errorHandler } from "app/utils";

const ENDPOINT = "/clientkyc/officalDocument";
const ENDPOINT_INSTITUTION = "/institutionkyc/officalDocument";

export const uploadFiles = async (dispatch, params, id) => {
  return await axiosRequest
    .post(`${ENDPOINT}/${id}`, params)
    .then((res) => {
      dispatch(
        addMessage({
          type: `success`,
          data: `Saved Successfully`,
          title: ``,
        })
      );
      return Promise.resolve(res.data);
    })
    .catch((error) => {
      dispatch(addMessage(errorHandler(error)));
      return Promise.reject(error);
    });
};

export const uploadFilesDelete = async (dispatch, id, params) => {
  return await axiosRequest
    .delete(`${ENDPOINT}/${id}`, { params })
    .then((res) => {
      dispatch(
        addMessage({
          type: `success`,
          data: `File Deleted Successfully`,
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

export const uploadFilesInstitution = async (dispatch, params, id) => {
  return await axiosRequest
    .post(`${ENDPOINT_INSTITUTION}/${id}`, params)
    .then((res) => {
      dispatch(
        addMessage({
          type: `success`,
          data: `Saved Successfully`,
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

export const uploadFilesInstitutionDelete = async (dispatch, id, params) => {
  return await axiosRequest
    .delete(`${ENDPOINT_INSTITUTION}/${id}`, { params })
    .then((res) => {
      dispatch(
        addMessage({
          type: `success`,
          data: `File Deleted Successfully`,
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

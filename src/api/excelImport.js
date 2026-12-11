import { addMessage, axiosRequest, errorHandler } from "app/utils";

const ENDPOINT = "/ExcelImport/FloorsheetImport";

/**
 * Uploads Excel file to the server
 * @param {formData} formData  - the form Data to be sent
 */
const uploadExcelFile = (formData) => (dispatch) => {
  return axiosRequest
    .post(ENDPOINT, formData)
    .then((res) => {
      dispatch(
        addMessage({
          type: `success`,
          data: "Successfully uploaded",
          title: ``,
        })
      );
      return res;
    })
    .catch((err) => {
      dispatch(addMessage(errorHandler(err)));
      return Promise.reject("Error");
    });
};

/**
 * Gets Excel data from the server
 * @param {object} params - The parameters to be sent as a filter to recieve the data
 */
const fetchExcelData = (params) => {
  return (dispatch) =>
    axiosRequest
      .get(ENDPOINT, { params: params })
      .then((res) => {
        if (res.data) return Promise.resolve(res.data);
      })
      .catch((err) => {
        dispatch(addMessage(errorHandler(err)));
        return Promise.reject();
      });
};

export const deleteUploadData = (id, remarks, errorKey) => (dispatch) => {
  return axiosRequest
    .delete(`${ENDPOINT}`, {
      params: { id, deleteRemarks: remarks },
    })
    .then((res) => {
      dispatch(
        addMessage({
          type: `success`,
          data: "Data Deleted successfully",
          title: ``,
        })
      );
      return Promise.resolve(true);
    })
    .catch((err) => {
      dispatch(addMessage(errorHandler(err, errorKey)));
      return Promise.reject("ERROR");
    });
};

export const editExcelData = (id, data, errorKey) => (dispatch) => {
  return axiosRequest
    .put(`${ENDPOINT}/${id}`, { id, ...data })
    .then((res) => {
      dispatch(
        addMessage({
          type: `success`,
          data: "Data Edited successfully",
          title: ``,
        })
      );
      return Promise.resolve(true);
    })
    .catch((err) => {
      dispatch(addMessage(errorHandler(err, errorKey)));
      return Promise.reject("ERROR");
    });
};

export { uploadExcelFile, fetchExcelData };

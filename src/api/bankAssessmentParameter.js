import { axiosRequest, errorHandler, addMessage } from "app/utils";
const ENDPOINT = "bankAssessmentParameter";

export const fetchBankAssessmentApi = ENDPOINT;

export const createBankAssessment = async (dispatch, data) => {
  return await axiosRequest
    .post(ENDPOINT, data)
    .then((res) => {
      if (res.data) {
        dispatch(
          addMessage({
            type: `success`,
            data: "BFI Bank Assessment created successfully",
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

export function editBankAssessment(id, data) {
  return (dispatch) =>
    axiosRequest
      .put(`${ENDPOINT}/${id}`, data)
      .then((res) => {
        dispatch(
          addMessage({
            type: `success`,
            data: "Bank Assessment Edited successfully",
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

export function deleteBfiAssessment(id, remarks) {
  return (dispatch) =>
    axiosRequest
      .delete(`${ENDPOINT}/${id}`, {
        params: { id: id, deleteRemarks: remarks },
      })
      .then((res) => {
        dispatch(
          addMessage({
            type: `success`,
            data: "Bank Assessment Deleted Successfully",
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

// export const deleteBfiAssessment = (id, data) => (dispatch) => {
//   return axiosRequest
//     .delete(`${ENDPOINT}/${id}`, data)
//     .then((res) => {
//       dispatch(
//         addMessage({
//           type: `success`,
//           data: "Bank Assessment Deleted Successfully",
//           title: ``,
//         })
//       );

//       return Promise.resolve(res);
//     })
//     .catch((error) => {
//       dispatch(addMessage(errorHandler(error)));
//       return Promise.reject(error);
//     });
// };

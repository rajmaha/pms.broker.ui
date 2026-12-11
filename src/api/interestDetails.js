import { addMessage, axiosRequest, errorHandler } from "app/utils";

const ENDPOINT = "/InterestDetails";
const ENDPOINT_FD_UPDATE_INTEREST_REPORT = "/InterestDetails/UpdateUnApproved";

export const fetchFdInterestReportApi = ENDPOINT;

export const getFdInterestReport = async (dispatch, params) => {
  return await axiosRequest
    .get(ENDPOINT, { params })
    .then((res) => {
      if (res.data) {
        return Promise.resolve(res.data);
      }
    })
    .catch((err) => {
      dispatch(addMessage(errorHandler(err)));
      return Promise.reject(err);
    });
};

export const updateFdInterestReport = async (dispatch, data) => {
  return await axiosRequest
    .post(ENDPOINT_FD_UPDATE_INTEREST_REPORT, data)
    .then((res) => {
      if (res.data) {
        dispatch(
          addMessage({
            type: `success`,
            data: "FD Interest Report Approved Successfully",
            title: ``,
          })
        );
        return Promise.resolve(res.data);
      }
    })
    .catch((err) => {
      dispatch(addMessage(errorHandler(err)));
      return Promise.reject(err);
    });
};

export const deleteFdinterest = (id, remarks) => async (dispatch) => {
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
      dispatch(addMessage(errorHandler(err, "user")));
      return Promise.reject("ERROR");
    });
};



import { axiosRequest, errorHandler, addMessage } from "app/utils";

const ENDPOINT = "/ApprovalsG";

export function approveIPO(data) {
  return (dispatch) =>
    axiosRequest
      .post(`${ENDPOINT}/UpdateUnApproved`, {
        moduleCode: "IPO_RIGHTSHARE_APPLICATION_LIST",
        ...data,
      })
      .then((res) => {
        dispatch(
          addMessage({
            type: "success",
            data: "Approved Successfully",
            title: "",
          })
        );
        return Promise.resolve(res);
      })
      .catch((error) => {
        dispatch(addMessage(errorHandler(error)));
        return Promise.reject(error);
      });
}

export function approveIPLogical(data) {
  return (dispatch) =>
    axiosRequest
      .put(`/Ipo/Approve`, {
        ...data,
      })
      .then((res) => {
        dispatch(
          addMessage({
            type: "success",
            data: "Approved Successfully",
            title: "",
          })
        );
        return Promise.resolve(res);
      })
      .catch((error) => {
        dispatch(addMessage(errorHandler(error)));
        return Promise.reject(error);
      });
}

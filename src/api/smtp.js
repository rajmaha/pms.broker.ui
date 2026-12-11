import { axiosRequest, addMessage, errorHandler } from "app/utils";

const ENDPOINT_SMTP = "Controller";

export const getSMTPConfig = (params) => {
  return (dispatch) =>
    axiosRequest
      .get(ENDPOINT_SMTP, { params })
      .then((res) => {
        return Promise.resolve(res);
      })
      .catch((err) => {
        dispatch(addMessage(errorHandler(err)));
        return Promise.reject(err);
      });
};
export const getSMTP = (params) => {
  return (dispatch) =>
    axiosRequest
      .get("Configuration/SmtpConfiguration", { params })
      .then((res) => {
        return Promise.resolve(res);
      })
      .catch((err) => {
        dispatch(addMessage(errorHandler(err)));
        return Promise.reject(err);
      });
};
export const editSMTPConfig = (data) => {
  return (dispatch) =>
    axiosRequest
      .put(ENDPOINT_SMTP, [...data])
      .then((res) => {
        dispatch(
          addMessage({
            type: `success`,
            data: "SMTP Edited Successfully",
            title: ``,
          })
        );
        return Promise.resolve(res);
      })
      .catch((err) => {
        dispatch(addMessage(errorHandler(err)));
        return Promise.reject(err);
      });
};

export const editSMTP = (id,param) => {
  
  return (dispatch) =>
    axiosRequest
      .put(`Configuration/SmtpConfiguration/${id}`, {...param})
      .then((res) => {
        dispatch(
          addMessage({
            type: `success`,
            data: "SMTP Edited Successfully",
            title: ``,
          })
        );
        return Promise.resolve(res);
      })
      .catch((err) => {
        dispatch(addMessage(errorHandler(err)));
        return Promise.reject(err);
      });
};

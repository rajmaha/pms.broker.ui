import { axiosRequest, addMessage, errorHandler } from "app/utils";
const ENDPOINT = "IPO";

export function fetchApprovedApplicationList(data) {
  const url = data.announcementId
    ? `${ENDPOINT}/ApprovedApplicationList/${data.announcementId}`
    : `${ENDPOINT}/ApprovedApplicationList`;
  return (dispatch) =>
    axiosRequest
      .get(url, { params: data })
      .then((res) => {
        return Promise.resolve(res.data);
      })
      .catch((error) => {
        dispatch(addMessage(errorHandler(error)));
        return Promise.reject(error);
      });
}
export function fetchAppliedIPOList(params) {
  return (dispatch) =>
    axiosRequest
      .get("IPO/ApprovedApplicationListNotAlloted", { params })
      .then((res) => {
        return res;
      })
      .catch((err) => {
        dispatch(addMessage(errorHandler(err)));
        return Promise.reject(err);
      });
}

export function fetchAlloment(params) {
  return (dispatch) =>
    axiosRequest
      .get(`${ENDPOINT}/GetAllotment`, { params })
      .then((res) => {
        return res;
      })
      .catch((err) => {
        return Promise.reject(err);
      });
}

export function saveIPOAllotment(data) {
  return (dispatch) =>
    axiosRequest
      .post("IPO/saveAllotment", data)
      .then((res) => {
        dispatch(
          addMessage({
            type: `success`,
            data: "Allotment Created Successfully",
            title: ``,
          })
        );
        return Promise.resolve(res.data);
      })
      .catch((error) => {
        dispatch(addMessage(errorHandler(error)));
        return Promise.reject(error);
      });
}
export function applyAuction(data) {
  debugger;
  return (dispatch) =>
    axiosRequest
      .post("IPO/Apply", data.selectedRows)
      .then((res) => {
        dispatch(
          addMessage({
            type: `success`,
            data: "IPO Applyed Successfully",
            title: ``,
          })
        );
        return Promise.resolve(res.data);
      })
      .catch((error) => {
        dispatch(addMessage(errorHandler(error)));
        return Promise.reject(error);
      });
}

export function manualApplyAuction(data) {
  debugger;
  return (dispatch) =>
    axiosRequest
      .post("Ipo/ManualApply", data.selectedRows)
      .then((res) => {
        dispatch(
          addMessage({
            type: `success`,
            data: "Manual IPO Applied Successfully",
            title: ``,
          })
        );
        return Promise.resolve(res.data);
      })
      .catch((error) => {
        dispatch(addMessage(errorHandler(error)));
        return Promise.reject(error);
      });
}

export function updateIPOAllotment(data) {
  return (dispatch) =>
    axiosRequest
      .put("Ipo/ApproveAllotment", data)
      .then((res) => {
        dispatch(
          addMessage({
            type: `success`,
            data: "Allotment Updated Successfully",
            title: ``,
          })
        );
        return Promise.resolve(res.data);
      })
      .catch((error) => {
        dispatch(addMessage(errorHandler(error)));
        return Promise.reject(error);
      });
}

export function deleteIPOAllotment(id, params) {
  return (dispatch) =>
    axiosRequest
      .delete(`Ipo/DeleteIpoRightShareAllotment/${id}`, { params })
      .then((res) => {
        dispatch(
          addMessage({
            type: `success`,
            data: "Allotment Deleted Successfully",
            title: ``,
          })
        );
        return Promise.resolve(res.data);
      })
      .catch((error) => {
        dispatch(addMessage(errorHandler(error)));
        return Promise.reject(error);
      });
}

export function fetchIPOApplicationList(data) {
  const url = data.announcementId
    ? `${ENDPOINT}/ApplicationList/${data.announcementId}`
    : `${ENDPOINT}/ApplicationList`;
  return (dispatch) =>
    axiosRequest
      .get(url, {
        params: data,
      })
      .then((res) => {
        return Promise.resolve(res.data);
      })
      .catch((error) => {
        dispatch(addMessage(errorHandler(error)));
        return Promise.reject(error);
      });
}

export function saveIPO(id, data) {
  return (dispatch) =>
    axiosRequest
      .post(`${ENDPOINT}/save/${id}`, data)
      .then((res) => {
        dispatch(
          addMessage({
            type: "success",
            data: "Approval Request sent successfully",
          })
        );
        return Promise.resolve(res);
      })
      .catch((error) => {
        dispatch(addMessage(errorHandler(error)));
        return Promise.reject(error);
      });
}

export function deleteIPO(id) {
  let isSure = window.confirm(" Are you Sure??");
  if (isSure);
  return (dispatch) =>
    axiosRequest
      .delete(`ipo/${id}`, { params: id })
      .then((res) => {
        dispatch(
          addMessage({ type: "success", data: " IPO Deleted Successully" })
        );
        return Promise.resolve(res);
      })
      .catch((error) => {
        dispatch(addMessage(errorHandler(error)));
        return Promise.reject(error);
      });
}

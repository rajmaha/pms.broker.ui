import { axiosRequest, addMessage, errorHandler } from "app/utils";

const ENDPOINT = "MeroShareDetail";

export const editMeroShareDetailSettlement = (data) => async (dispatch) => {
  return axiosRequest
    .put(`${ENDPOINT}/Settlement`, data)
    .then((res) => {
      dispatch(
        addMessage({
          type: `success`,
          data: "Successfully submitted",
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

export const fetchStockDeviation = (id) => {
  return (dispatch) =>
    axiosRequest
      .get(`MeroShareDetail/StockDeviation/${id}`, {
        params: { portfolioAccountId: id },
      })
      .then((res) => {
        return Promise.resolve(res.data);
      })
      .catch((err) => {
        dispatch(addMessage(errorHandler(err)));
        return Promise.reject(err);
      });
};

export function fetchMeroShareDetails(params) {
  return (dispatch) =>
    axiosRequest
      .get(ENDPOINT, { params })
      .then((res) => {
        return Promise.resolve(res.data);
      })
      .catch((err) => {
        dispatch(addMessage(errorHandler(err)));
        return Promise.resolve(err);
      });
}
export function addMeroShareDetails(data) {
  return (dispatch) =>
    axiosRequest
      .post(ENDPOINT, data)
      .then((res) => {
        dispatch(
          addMessage({
            type: "success",
            data: "Meroshare Details Added Successfully",
          })
        );
        return Promise.resolve(res);
      })
      .catch((err) => {
        dispatch(addMessage(errorHandler(err)));
        return Promise.resolve(err);
      });
}

export function editMeroShareDetails(id, data) {
  return (dispatch) =>
    axiosRequest
      .put(`${ENDPOINT}/${id}`, { id, ...data })
      .then((res) => {
        dispatch(
          addMessage({
            type: "success",
            data: "Meroshare Detail Edited Successfully",
          })
        );
        return Promise.resolve(res);
      })
      .catch((err) => {
        dispatch(addMessage(errorHandler(err)));
        return Promise.resolve(err);
      });
}

export function deleteMeroShareDetails(id) {
  let isSure = window.confirm("Are you sure?");
  if (isSure)
    return (dispatch) =>
      axiosRequest
        .delete(`${ENDPOINT}/${id}`)
        .then((res) => {
          dispatch(
            addMessage({
              type: "success",
              data: "Meroshare Detail Deleted Successfully",
            })
          );
          return Promise.resolve(res);
        })
        .catch((err) => {
          dispatch(addMessage(errorHandler(err)));
          return Promise.resolve(err);
        });
}

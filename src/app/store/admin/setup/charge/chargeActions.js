import { addMessage } from "actions/message/message";
import { axiosRequest, errorHandler } from "app/utils";
import { CHARGE_FETCHED } from "./chargeActionTypes";

const ENDPOINT = "Charge";

export const performChargeFetchAction = (dispatch, params) => {
  return axiosRequest
    .get(ENDPOINT, { params })
    .then((res) => {
      if (res.data) {
        dispatch({ type: CHARGE_FETCHED, payload: res.data });
      } else {
      }
    })
    .catch((err) => {
      dispatch(addMessage(errorHandler(err)));
    });
};

export const addCharge = (data) => (dispatch) => {
  return axiosRequest
    .post(ENDPOINT, data)
    .then((res) => {
      dispatch(
        addMessage({
          type: `success`,
          data: `Charge ${data.chargeId ? "Edit" : "Created"} Successfully`,
          title: ``,
        })
      );

      return Promise.resolve(res.data);
    })
    .catch((err) => {
      dispatch(addMessage(errorHandler(err)));
      return Promise.reject("ERROR");
    });
};

export const deleteCharge = (id, remarks) => async (dispatch) => {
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
        performChargeFetchAction(dispatch, {});

        return Promise.resolve(res.data);
      } else {
        return Promise.reject("ERROR");
      }
    })
    .catch((err) => {
      dispatch(addMessage(errorHandler(err, "charge")));
      return Promise.reject("ERROR");
    });
};

export const editCharge = (id, data) => async (dispatch) => {
  return axiosRequest
    .put(`${ENDPOINT}/${id}`, { id, ...data })
    .then((res) => {
      if (res.data) {
        dispatch(
          addMessage({
            type: `success`,
            data: "Successfully Edited",
            title: ``,
          })
        );
        performChargeFetchAction(dispatch, {});

        return Promise.resolve(res.data);
      } else {
        return Promise.reject("ERROR");
      }
    })
    .catch((err) => {
      dispatch(addMessage(errorHandler(err, "charge")));
      return Promise.reject("ERROR");
    });
};

export const getChargeCalculation = (data) => async (dispatch) => {
  return axiosRequest
    .post(`${ENDPOINT}`, { ...data })
    .then((res) => {
      if (res.data) {
        return Promise.resolve(res.data);
      } else {
        return Promise.reject("ERROR");
      }
    })
    .catch((err) => {
      dispatch(addMessage(errorHandler(err)));
      return Promise.reject("ERROR");
    });
};

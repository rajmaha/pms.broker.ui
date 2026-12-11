import {
  BROKER_FETCHED,
  BROKER_ADDED,
  BROKER_CREATED,
} from "./brokerActionTypes";
import axios from "axios";
import { Config } from "../../../../../Config";
import { loginToken } from "app/shared/helpers/GeneralHelpers";
import { addMessage } from "actions/message/message";
import { convertArrayToObject, axiosRequest, errorHandler } from "app/utils";

const ENDPOINT_BROKER = "Broker";

export const performBrokerFetchAction = (params) => (dispatch) => {
  return axiosRequest
    .get(ENDPOINT_BROKER, { params })
    .then((res) => {
      if (res.data) {
        const { totalPages, currentPage, contents, totalRecords } = res.data;
        dispatch({
          type: BROKER_FETCHED,
          payload: {
            arr: contents,
            obj: convertArrayToObject(contents, "brokerNo"),
            paginationData: { totalPages, currentPage, totalRecords },
          },
        });

        return Promise.resolve(res.data);
      }
    })
    .catch((err) => {
      return Promise.reject("ERROR");
    });
};

export function performBrokerPostactAction(dispatch, data) {
  dispatch({ type: "ACTIVATE_LOADING" });

  let config = {
    url: Config.BaseUrl + `Broker`,
    method: "post",
    dataType: "json",
    data: data,
    headers: {
      Authorization: "Bearer " + loginToken(),
    },
  };
  return axios(config)
    .then((res) => {
      dispatch({ type: "DEACTIVATE_LOADING" });
      dispatch({ type: BROKER_CREATED, payload: res.data });
      dispatch(
        addMessage({
          type: `success`,
          data: "Broker Added Successfully",
          title: ``,
        })
      );
      return true;
    })
    .catch((error) => {
      dispatch({ type: "DEACTIVATE_LOADING" });
      dispatch(addMessage(errorHandler(error, "broker")));
      return false;
    });
}

export const performBrokerCreateContactAction = (dispatch, id, data) => {
  return axiosRequest
    .put(`${ENDPOINT_BROKER}/${id}`, data)
    .then((res) => {
      if (res.data) {
        dispatch({ type: BROKER_ADDED });
        dispatch(
          addMessage({
            type: `success`,
            data: "Broker Contact Added Successfully",
            title: ``,
          })
        );

        return Promise.resolve(res.data);
      } else {
        return Promise.reject("ERROR");
      }
    })
    .catch((err) => {
      return Promise.reject("ERROR");
    });
};

export const deleteBroker = (id, remarks) => async (dispatch) => {
  return axiosRequest
    .delete(`${ENDPOINT_BROKER}/${id}`, {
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
        performBrokerFetchAction(dispatch, {});

        return Promise.resolve(res.data);
      } else {
        return Promise.reject("ERROR");
      }
    })
    .catch((err) => {
      dispatch(addMessage(errorHandler(err, "broker")));
      return Promise.reject("ERROR");
    });
};

export const editBroker = (id, data) => async (dispatch) => {
  return axiosRequest
    .put(`${ENDPOINT_BROKER}/${id}`, { ...data })
    .then((res) => {
      if (res.data) {
        dispatch(
          addMessage({
            type: `success`,
            data: "Broker Successfully Edited",
            title: ``,
          })
        );
        dispatch(performBrokerFetchAction());

        return Promise.resolve(res.data);
      } else {
        return Promise.reject("ERROR");
      }
    })
    .catch((err) => {
      dispatch(addMessage(errorHandler(err, "broker")));
      return Promise.reject("ERROR");
    });
};

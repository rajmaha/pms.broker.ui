import { addMessage } from "actions/message/message";
import { axiosRequest, errorHandler } from "app/utils";
import { CONSTANT } from "common/static";

const ENDPOINT = "ChargeRate";
export const fetchChargeRate = (params) => async (dispatch) => {
  return await axiosRequest
    .get(ENDPOINT, { params })
    .then((res) => {
      if (res.data) {
        return Promise.resolve(res.data);
      }
    })
    .catch((err) => {
      dispatch(addMessage(errorHandler(err)));
    });
};

export const addChargeRate = (data) => (dispatch) => {
  return axiosRequest
    .post(ENDPOINT, data)
    .then((res) => {
      if (res.data) {
        dispatch(
          addMessage({
            type: `success`,
            data: `Charge Rate ${data.id ? "Edited" : "Created"} Successfully`,
          })
        );
        dispatch(fetchChargeRate({ pageSize: CONSTANT.DEFAULT_PAGE_SIZE }));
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

export const deleteChargeRate = (id, remarks) => async (dispatch) => {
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
      dispatch(addMessage(errorHandler(err, "chargeRate")));
      return Promise.reject("ERROR");
    });
};
export const editChargeRate = (id, data) => async (dispatch) => {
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
        return Promise.resolve(res.data);
      } else {
        return Promise.reject("ERROR");
      }
    })
    .catch((err) => {
      addMessage(addMessage(errorHandler(err, "chargeRate")));
      return Promise.reject("ERROR");
    });
};

export const getInitialDeposit = (portfolioProductId, clientType) => {
  return async (dispatch) =>
    await axiosRequest
      .get(`${ENDPOINT}`, {
        params: {
          portfolioProductId,
          clientType,
          chargeId: CONSTANT.AMC_CHARGE_ID,
        },
      })
      .then((res) => {
        if (res.data) {
          const { contents } = res.data;
          const amcRate = contents.find((e) => !!e.chargeRateDtos.length)
            ?.chargeRateDtos;
          return Promise.resolve(amcRate);
        } else {
          return Promise.reject("ERROR");
        }
      })
      .catch((err) => {
        dispatch(addMessage(errorHandler(err)));
        return Promise.reject("ERROR");
      });
};

import { addMessage } from "actions/message/message";
import { axiosRequest, errorHandler } from "app/utils";
import { CHARGE_RATE_FETCHED } from "./chargeRateActionTypes";
import { CONSTANT } from "common/static";

const ENDPOINT_CHARGE_RATE = "ChargeRate";
const ENDPOINT_MULTIPLE_CHARGE_RATE = "ChargeRate/MultipleChargeRate";

export const fetchChargeRate = (params) => async (dispatch) => {
  return await axiosRequest
    .get(ENDPOINT_CHARGE_RATE, { params })
    .then((res) => {
      if (res.data) {
        dispatch({ type: CHARGE_RATE_FETCHED, payload: res.data });
        return Promise.resolve(res.data);
      }
    })
    .catch((err) => {
      dispatch(addMessage(errorHandler(err)));
    });
};

export const addChargeRate = (data) => (dispatch) => {
  return axiosRequest
    .post(ENDPOINT_CHARGE_RATE, data)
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
    .delete(`${ENDPOINT_CHARGE_RATE}/${id}`, {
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
        dispatch(fetchChargeRate({ pageSize: CONSTANT.DEFAULT_PAGE_SIZE }));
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
export const editChargeRate = (id, data, pageNumber) => async (dispatch) => {
  return axiosRequest
    .put(`${ENDPOINT_CHARGE_RATE}/${id}`, { id, ...data })
    .then((res) => {
      if (res.data) {
        dispatch(
          addMessage({
            type: `success`,
            data: "Successfully Edited",
            title: ``,
          })
        );
        dispatch(
          fetchChargeRate({
            pageSize: CONSTANT.DEFAULT_PAGE_SIZE,
            pageNumber: pageNumber,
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

export const getInitialDeposit = (
  portfolioProductId,
  clientType,
  ChargeIds
) => {
  return async (dispatch) =>
    await axiosRequest
      .get(`${ENDPOINT_MULTIPLE_CHARGE_RATE}`, {
        params: {
          portfolioProductId,
          clientType,
          ChargeIds,
          // chargeName: "AMC",
        },
      })
      .then((res) => {
        if (res.data) {
          const { contents } = res.data;
          // const amcRate = contents.find((e) => !!e.chargeRateDtos.length)
          //   ?.chargeRateDtos;
          return Promise.resolve(
            contents?.map((e) => e?.chargeRateDtos).flat()
          );
        } else {
          return Promise.reject("ERROR");
        }
      })
      .catch((err) => {
        dispatch(addMessage(errorHandler(err)));
        return Promise.reject("ERROR");
      });
};


export const getInitialDeposit2nd = (
  portfolioProductId,
  clientType,
  ChargeIds,
) => {
  return axiosRequest
      .get(`${ENDPOINT_MULTIPLE_CHARGE_RATE}`, {
        params: {
          portfolioProductId,
          clientType,
          ChargeIds,
          // chargeName: "AMC",
        },
      })
      .then((res) => {
        if (res.data) {
          const { contents } = res.data;
          // const amcRate = contents.find((e) => !!e.chargeRateDtos.length)
          //   ?.chargeRateDtos;
          return Promise.resolve(
            contents?.map((e) => e?.chargeRateDtos).flat()
          );
        } else {
          return Promise.reject("ERROR");
        }
      })
      .catch((err) => {
        return Promise.reject("ERROR");
      });
};

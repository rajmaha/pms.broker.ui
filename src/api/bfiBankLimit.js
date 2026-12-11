import { addMessage, axiosRequest, errorHandler } from "app/utils";

const ENDPOINT_BFI_BANK_LIMIT = "/fdLimit";

export const getBfiBankLimit = async (dispatch, params) => {
  return await axiosRequest
    .get(ENDPOINT_BFI_BANK_LIMIT, { params })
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

export const createBfiBankLimit = async (dispatch, params) => {
  return await axiosRequest
    .post(ENDPOINT_BFI_BANK_LIMIT, params)
    .then((res) => {
      if (res.data) {
        // getBfiBankLimit(dispatch, { pageSize: 15, pageNo: 1 });
        return Promise.resolve(res.data);
      }
    })
    .catch((err) => {
      dispatch(addMessage(errorHandler(err, "")));
      return Promise.reject(err);
    });
};

export const editBfiBankLimit = async (dispatch, id, params) => {
  return await axiosRequest
    .put(`${ENDPOINT_BFI_BANK_LIMIT}/${id}`, params)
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

export const deleteBfibankLimt = async (dispatch, id, remarks) => {
  return axiosRequest
    .delete(`${ENDPOINT_BFI_BANK_LIMIT}/${id}`, {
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

import { axiosRequest, errorHandler, addMessage } from "app/utils";
const ENDPOINT = "PerformanceFeeCalculation";


export const performanceFeeCalculation = () => async (dispatch) => {
  return axiosRequest
    .post(ENDPOINT)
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

export const fetchPerformanceFeeCalculation = (params) => async (dispatch) => {
  return axiosRequest
    .get(`${ENDPOINT}`, { params })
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
export const fetchPerformanceFeeReport = (params) => async (dispatch) => {
  return axiosRequest
    .get(`${ENDPOINT}/performanceFeeReport`, { params })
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

export const approvePerformanceFeeCalculation = (data) => async (dispatch) => {
  return axiosRequest
    .put(`${ENDPOINT}/approve`, data)
    .then((res) => {
      if (res.data) {
        dispatch(
          addMessage({
            type: `success`,
            data: "Performance Fee Updated Successfully",
            title: ``,
          })
        );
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

export function deletePerformanceFeeCalculation(id, remarks) {
  return (dispatch) =>
    axiosRequest
      .delete(`${ENDPOINT}/delete`, {
        params: {
          performanceFeeIds: id,
          deleteRemarks: remarks,
        },
      })
      .then((res) => {
        dispatch(
          addMessage({
            type: `success`,
            data: "Bill Deleted successfully",
            title: ``,
          })
        );
        return Promise.resolve(res);
      })
      .catch((error) => {
        dispatch(addMessage(errorHandler(error, "bill")));
        return Promise.reject(error);
      });
}

export const calculatePerformanceFee = (params) => async (dispatch) => {
  return axiosRequest
    .get(`${ENDPOINT}/calculate`, { params })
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

import { axiosRequest, errorHandler, addMessage } from "app/utils";

const ENDPOINT_PORTFOLIO_MAPPING = "/Mapping/PortfolioMapping";

export const postApproval = async (dispatch, data) => {
  return await axiosRequest
    .post(`${ENDPOINT_PORTFOLIO_MAPPING}`, data)
    .then((res) => {
      if (res.data)
        dispatch(
          addMessage({
            type: `error`,
            data: res.data,
            title: ``,
          })
        );
      else {
        dispatch(
          addMessage({
            type: `success`,
            data: "Successfully Approved",
            title: ``,
          })
        );
      }

      return Promise.resolve(res);
    })
    .catch((err) => {
      dispatch(addMessage(errorHandler(err)));
      return Promise.reject(err);
    });
};

/**
 *
 * @param {function} dispatch ==> const dispatch = useDispatch();
 * @param {object} data - The filter data to be sent to server
 */
export const fetchApprovedPortfolioMapping = async (dispatch, data) => {
  return await axiosRequest
    .get(`${ENDPOINT_PORTFOLIO_MAPPING}`, {
      params: { ...data, IsMapped: true },
    })
    .then((res) => {
      return Promise.resolve(res.data);
    })
    .catch((err) => {
      dispatch(addMessage(errorHandler(err)));
      return Promise.reject("ERROR");
    });
};

/**
 *
 * @param {function} dispatch - const dispatch = useDispatch()  :p
 * @param {object} data - filterData for filtering unapproved portfolio mapping
 */
export const fetchUnapprovedPortfolioMapping = async (dispatch, data) => {
  return await axiosRequest
    .get(`${ENDPOINT_PORTFOLIO_MAPPING}`, {
      params: { ...data, IsMapped: false },
    })
    .then((res) => {
      return Promise.resolve(res.data);
    })
    .catch((err) => {
      console.error(err);
      dispatch(addMessage(errorHandler(err)));
      return Promise.reject("ERROR");
    });
};

export function deletePortfolioMapping(id, remarks) {
  return (dispatch) =>
    axiosRequest
      .delete(`${ENDPOINT_PORTFOLIO_MAPPING}/${id}`, {
        params: { id, deleteRemarks: remarks },
      })
      .then((res) => {
        dispatch(
          addMessage({
            type: "success",
            data: "Portfolio Detail Deleted Successfully",
          })
        );
        return Promise.resolve(res);
      })
      .catch((err) => {
        dispatch(addMessage(errorHandler(err)));
        return Promise.resolve(err);
      });
}

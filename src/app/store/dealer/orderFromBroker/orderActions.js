import { axiosRequest, convertArrayToObject, errorHandler } from "app/utils";
import { addMessage } from "actions/message/message";
import {
  FETCH_APPROVED_ORDER_FROM_BROKER,
  FETCH_UNAPPROVED_ORDER_FROM_BROKER,
  ADD_APPROVED_ORDER_FROM_BROKER,
} from "./orderActionTypes";

const ENDPOINT_PORTFOLIO_MAPPING = "/Mapping/PortfolioMapping";

export const postApproval = async (dispatch, data) => {
  return await axiosRequest
    .post(`${ENDPOINT_PORTFOLIO_MAPPING}`, data)
    .then((res) => {
      dispatch(
        addMessage({
          type: `success`,
          data: "Successfully Approved",
          title: ``,
        })
      );

      dispatch({
        type: ADD_APPROVED_ORDER_FROM_BROKER,
        payload: data,
      });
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
export const getApprovedPortfolioMapping = async (dispatch, data) => {
  return await axiosRequest
    .get(`${ENDPOINT_PORTFOLIO_MAPPING}`, {
      params: { ...data, IsMapped: true },
    })
    .then((res) => {
      const { currentPage, totalPages, contents, totalRecords } =
        res.data.orderMappingDto;
      const orderMappingObj = convertArrayToObject(
        contents,
        "floorsheetImportDetailId"
      );
      dispatch({
        type: FETCH_APPROVED_ORDER_FROM_BROKER,
        payload: {
          data: orderMappingObj,
          pagination: { currentPage, totalPages, totalRecords },
        },
      });
      return Promise.resolve(res);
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
export const getUnapprovedPortfolioMapping = async (dispatch, data) => {
  return await axiosRequest
    .get(`${ENDPOINT_PORTFOLIO_MAPPING}`, {
      params: { ...data, IsMapped: false },
    })
    .then((res) => {
      const { currentPage, totalPages } = res.data.orderMappingDto;
      const orderMappingObj = convertArrayToObject(
        res.data.orderMappingDto.contents,
        "floorsheetImportDetailId"
      );
      const portfolioMappingObj = convertArrayToObject(
        res.data.portfolioMappingDto,
        "clientCode"
      );

      dispatch({
        type: FETCH_UNAPPROVED_ORDER_FROM_BROKER,
        payload: {
          orderMappingObj,
          portfolioMappingObj,
          currentPage,
          totalPages,
        },
      });
      return Promise.resolve(res);
    })
    .catch((err) => {
      console.error(err);
      dispatch(addMessage(errorHandler(err)));
      return Promise.reject("ERROR");
    });
};

export function deletePortfolioMapping(ids, remarks) {
  return (dispatch) =>
    axiosRequest
      .delete(`${ENDPOINT_PORTFOLIO_MAPPING}`, {
        params: { ids, deleteRemarks: remarks },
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

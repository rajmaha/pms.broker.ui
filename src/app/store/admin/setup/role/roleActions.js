import { addMessage } from "actions/message/message";
import axiosRequest from "app/utils/axiosRequest";
import {
  ROLE_CREATED,
  ROLE_FETCHED,
  ROLE_UPDATED,
  ROLE_DELETED,
} from "./roleActionTypes";
import { errorHandler } from "app/shared/helpers/ErrorHandler";
const ENDPOINT_ROLE_ROLES = "Roles";

export const performRoleFetchAction = async (dispatch, params) => {
  return await axiosRequest
    .get(ENDPOINT_ROLE_ROLES, { params })
    .then((res) => {
      if (res.data) {
        const { contents, currentPage, totalPages, totalRecords } = res.data;
        dispatch({
          type: ROLE_FETCHED,
          payload: {
            data: contents,
            paginationData: { currentPage, totalPages, totalRecords },
          },
        });
      } else {
        dispatch({ type: "DEACTIVATE_LOADING" });
      }
    })
    .catch((err) => {
      dispatch({ type: "DEACTIVATE_LOADING" });
    });
};

export const performRoleAddAction = (dispatch, data) => {
  return axiosRequest
    .post(ENDPOINT_ROLE_ROLES, data)
    .then((res) => {
      if (res.data) {
        dispatch({ type: ROLE_CREATED });
        dispatch(
          addMessage({
            type: `success`,
            data: "Role Created Successfully",
            title: ``,
          })
        );
        return Promise.resolve(res.data);
      } else {
        dispatch(
          addMessage({
            type: `error`,
            data: "Provided Role name is already taken.",
            titile: ``,
          })
        );
        return Promise.reject("ERROR");
      }
    })
    .catch((err) => {
      console.log(err?.response);
      dispatch(
        addMessage({
          type: `error`,
          data:
            err?.response?.data?.Name[0] ||
            "Provided Role name is already taken.",
          titile: ``,
        })
      );
      return Promise.reject("ERROR");
    });
};

export const performRoleUpdateAction = (dispatch, id, data) => {
  return axiosRequest
    .put(`${ENDPOINT_ROLE_ROLES}/${id}`, data)
    .then((res) => {
      dispatch({ type: ROLE_UPDATED });
      dispatch(
        addMessage({
          type: `success`,
          data: "Role Updated Successfully",
          title: ``,
        })
      );

      return Promise.resolve(res);
    })
    .catch((err) => {
      dispatch(addMessage(errorHandler(err)));

      return Promise.reject("ERROR");
    });
};

export const performRoleDeleteAction = (id, remarks) => (dispatch) => {
  return axiosRequest
    .delete(`${ENDPOINT_ROLE_ROLES}/${id}`, {
      params: { id, deleteRemarks: remarks },
    })
    .then((res) => {
      dispatch(addMessage({ type: "success", data: "Deleted Successfully" }));
      dispatch({ type: ROLE_DELETED });
      performRoleFetchAction(dispatch);
      return Promise.resolve(res);
    })
    .catch((err) => {
      dispatch(addMessage(errorHandler(err)));

      return Promise.reject("ERROR");
    });
};

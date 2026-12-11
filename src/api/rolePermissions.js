import {
  addMessage,
  axiosRequest,
  errorHandler,
  removeEmptyFields,
} from "app/utils";
const ENDPOINT = "RolePermissions";

export const allotPermissionsForRole = (roleId, data) => (dispatch) => {
  return axiosRequest
    .put(`${ENDPOINT}/AllotPermissionsForRole/${roleId}`, data)
    .then((res) => {
      dispatch(
        addMessage({
          type: "success",
          data: "Changes have been saved successfully",
        })
      );
      return Promise.resolve(res);
    })
    .catch((err) => {
      dispatch(addMessage(errorHandler(err)));
      return Promise.reject("ERROR");
    });
};

export const fetchRolePermissionAllotmentList = (roleId) => (dispatch) => {
  // debugger;
  return axiosRequest
    .get(`${ENDPOINT}/PermissionAllotmentList/${roleId}`, {
      params: removeEmptyFields({ roleId }),
    })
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

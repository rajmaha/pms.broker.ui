import { axiosRequest, addMessage, errorHandler } from "app/utils";

export const fetchUserRole = (roleId, filterFormData) => (dispatch) => {
  return axiosRequest
    .get(`UserRoles/UserAllotmentList/${roleId}`, {
      params: { roleId, ...filterFormData },
    })
    .then((res) => {
      return Promise.resolve(res);
    })
    .catch((err) => {
      console.error(err);
      return Promise.reject(err);
    });
};

export const saveRole = (roleId, body) => (dispatch) => {
  return axiosRequest
    .put(`UserRoles/AllotUsersInRole/${roleId}`, body)
    .finally(() => dispatch({ type: "DEACTIVATE_LOADING" }))
    .then((res) => {
      dispatch(
        addMessage({
          type: "success",
          data: "Roles Assinged to users successfully",
        })
      );
      return Promise.resolve(res);
    })
    .catch((err) => {
      dispatch(addMessage(errorHandler(err)));
      return Promise.reject(err);
    });
};

export const fetchUserByType = (userType) => (dispatch) => {
  return axiosRequest
    .get(`UserRoles/ListUsersByRoleName/roleName?roleName=${userType}`)
    .then((res) => {
      return Promise.resolve(res.data);
    })
    .catch((err) => {
      dispatch(addMessage(errorHandler(err)));
      return Promise.reject("ERROR");
    });
};
export const fetchUserById = (userId) => (dispatch) => {
  return (
    axiosRequest
      // .get(`Users/GetUserDetails?roleId=${userId}`)
      .get(`Users/GetUserDetails?roleId=${userId}`)
      .then((res) => {
        return Promise.resolve(res.data);
      })
      .catch((err) => {
        dispatch(addMessage(errorHandler(err)));
        return Promise.reject("ERROR");
      })
  );
};

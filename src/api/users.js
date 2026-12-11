import { axiosRequest, errorHandler } from "app/utils";
import { addMessage } from "actions/message/message";

import { performUserLogoutAction } from "app/store/auth/authAction";

const ENDPOINT = "Users";

export const fetchUserDetailsApi = `${ENDPOINT}/GetUserDetails`;

export const registerUser = (data) => (dispatch) => {
  return axiosRequest
    .post(`${ENDPOINT}/Register`, data)
    .then((res) => {
      if (res.data) {
        dispatch(
          addMessage({
            type: `success`,
            data: "User Created Successfully",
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

export const deleteUserApi = (id) => `${ENDPOINT}/UserDetails/${id}`;

export const deleteUser = (id, remarks) => async (dispatch) => {
  return axiosRequest
    .delete(`${ENDPOINT}/UserDetails/${id}`, {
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
      dispatch(addMessage(errorHandler(err, "user")));
      return Promise.reject("ERROR");
    });
};

export const editUser = (id, data) => async (dispatch) => {
  return axiosRequest
    .put(`${ENDPOINT}/UserDetails/${id}`, { id, ...data })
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
      dispatch(addMessage(errorHandler(err, "user")));
      return Promise.reject("ERROR");
    });
};

export const changePasswordById = (data) => async (dispatch) => {
  return axiosRequest
    .post("/Users/ChangePasswordByUserId", data)
    .then(() => {
      dispatch(
        addMessage({ type: "success", data: "Password Changed Successfully" })
      );
    })
    .catch((err) => {
      dispatch(addMessage(errorHandler(err)));
    });
};

export const changePassword = (data) => async (dispatch) => {
  let isSure = window.confirm(
    "You will be logged out. Do you wish to Continue?"
  );
  if (!isSure) return null;
  return axiosRequest
    .post("/Users/ChangePassword", data)
    .then(() => {
      // dispatch(
      //   addMessage({ type: "success", data: "Password Changed Successfully" })
      // );
      performUserLogoutAction(dispatch);
    })
    .catch((err) => {
      dispatch(addMessage(errorHandler(err, "currentPassword")));
    });
};

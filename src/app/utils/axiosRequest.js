import axios from "axios";
import { Config } from "Config";
import { removeEmptyFields } from "./index";
import store from "Store";
import { toast } from "react-toastify";
import { performUserLogoutAction } from "app/store/auth/authAction";
import { addMessage } from "app/utils";
// import Cookies from "js-cookie";
const axiosRequest = axios.create({
  baseURL: Config.BaseUrl,
  timeout: 300000,
});

async function fetchNewToken(token, refreshToken) {
  await axios
    .post(`${Config.BaseUrl}Users/Refresh`, {
      refreshToken,
      accessToken: token,
    })
    .finally((res) => store.dispatch({ type: "DEACTIVATE_LOADING" }))
    .then((res) => {
      store.dispatch({ type: "STORE_USER_SESSION", payload: res.data });
    })
    .catch((err) => {
      toast.error("Session has expired. Please Login Again.");
      if (err.response.status === 401) {
        performUserLogoutAction(store.dispatch);
      }
    });
}
axiosRequest.interceptors.request.use(
  async (req) => {
    const token = localStorage.getItem("pmsToken");
    const expiresOn = localStorage.getItem("expires_on");
    const refreshToken = localStorage.getItem("_refresh");

    const now = new Date();
    if (expiresOn && expiresOn < now.getTime()) {
      // if (expiresOn && expiresOn < now.getTime()) {
      store.dispatch({ type: "ACTIVATE_LOADING" });
      await fetchNewToken(token, refreshToken);
    } else {
      // const token = Cookies.get("pmsToken")
      let urls = req.url.split("/");
      const endpoint = urls[urls.length - 1];
      if (!req.runInBackground) store.dispatch({ type: "ACTIVATE_LOADING" });
      else {
        store.dispatch({ type: "INCREASE_LOADING_COUNT" });
      }
      if (token != null && endpoint !== "login") {
        req.headers.Authorization = `Bearer ${token}`;
      }

      //For get
      if (req.params) {
        req.params = removeEmptyFields(req.params);
      }
      return req;
    }
  },

  function (err) {
    return Promise.reject(err);
  }
);

axiosRequest.interceptors.response.use(
  function (response) {
    if (response.status === 401) {
      performUserLogoutAction(store.dispatch);
    }
    store.dispatch({ type: "DEACTIVATE_LOADING" });
    // Any status code that lie within the range of 2xx cause this function to trigger
    // Do something with response data
    return response;
  },
  function (error) {
    if (error?.response?.status === 401) {
      performUserLogoutAction(store.dispatch);
    }

    if (error?.response?.status === 403) {
      store.dispatch(addMessage({ type: "error", data: "Unauthorized" }));
    }
    store.dispatch({ type: "DEACTIVATE_LOADING" });

    return Promise.reject(error);
    // Any status codes that falls outside the range of 2xx cause this function to trigger
    // Do something with response error
  }
);

export default axiosRequest;

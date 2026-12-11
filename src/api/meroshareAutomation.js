import { axiosRequest } from "app/utils";

export function getApplicationServiceStatusInBackground(setIsApplying, timer) {
  const token = localStorage.getItem("pmsToken");
  return (dispatch) =>
    axiosRequest
      .get("/MeroshareAutomation/ipo/status", {
        headers: { Authorization: `Bearer ${token}` },
        runInBackground: true,
      })
      .then(({ status }) => {
        if (status === 200) {
          setIsApplying(false);
          timer();
          return Promise.resolve(true);
        } else if (status === 226) {
          return Promise.resolve(false);
        }
      })
      .catch((err) => {
        return Promise.reject(err);
      });
}

export function triggerApplicationService() {
  const token = localStorage.getItem("pmsToken");
  return (dispatch) =>
    axiosRequest
      .post("/MeroshareAutomation/ipo/trigger", {
        headers: { Authorization: `Bearer ${token}` },
      })
      .then(({ data }) => {
        return Promise.resolve(data);
      })
      .catch((err) => {
        return Promise.reject(err);
      });
}

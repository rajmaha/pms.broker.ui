import { axiosRequest, addMessage, errorHandler } from "app/utils";
import store from "Store";

const ENDPOINT = "client";

export const fetchClientProfile = (applicationUserId) => async (dispatch) => {
  return await axiosRequest
    .get(`/Client/LoginUser/${applicationUserId}`)
    .then((res) => {
      return res.data;
    })
    .catch((err) => {
      dispatch(addMessage(errorHandler(err)));
      return Promise.reject(err);
    });
};

//For Kyc Listing
export const fetchClientsListApi = `${ENDPOINT}/list`;

// export const fetchClientsList = (data) => async (dispatch) => {
//   return await axiosRequest
//     .get(`${ENDPOINT}/list`, { params: data })
//     .then((res) => {
//       if (res.data) {
//         return Promise.resolve(res.data);
//       }
//     })
//     .catch((err) => {
//       dispatch(addMessage(errorHandler(err)));
//       return Promise.reject(err);
//     });
// };

//For Client Select listing
export const fetchClients = (data) => async (dispatch) => {
  // debugger;
  return await axiosRequest
    .get(`${ENDPOINT}`, { params: data, runInBackground: true })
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

export const approveClients = (data) => async (dispatch) => {
  return await axiosRequest
    .put(`${ENDPOINT}/approve`, data)
    .then((res) => {
      dispatch(
        addMessage({
          type: `success`,
          data: "Clients Approved",
          title: ``,
        })
      );
      return Promise.resolve(true);
    })
    .catch((err) => {
      dispatch(addMessage(errorHandler(err, "Invalid Clients")));
      return Promise.reject(errorHandler(err));
    });
};

export const updateClientStatus = (data) => async (dispatch) => {
  return axiosRequest
    .put(`${ENDPOINT}/UpdateClientStatus`, data)
    .then((res) => {
      dispatch(
        addMessage({
          type: `success`,
          data: "Client status updated successfully",
          title: ``,
        })
      );
      return Promise.resolve(true);
    })
    .catch((err) => {
      dispatch(addMessage(errorHandler(err)));
      return Promise.reject("ERROR");
    });
};

export function deleteClient(id, remarks) {
  return (dispatch) =>
    axiosRequest
      .delete(`${ENDPOINT}/${id}`, {
        params: { clientId: id, deleteRemarks: remarks },
      })
      .then((res) => {
        dispatch(
          addMessage({
            type: `success`,
            data: "Client Deleted successfully",
            title: ``,
          })
        );
        return Promise.resolve(res);
      })
      .catch((error) => {
        dispatch(addMessage(errorHandler(error, "Client")));
        return Promise.reject(error);
      });
}

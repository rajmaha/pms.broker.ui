import { axiosRequest, errorHandler, addMessage } from "app/utils";
import { FETCH_BFI_BANK } from "./bfiActionsType";

const ENDPOINT_BFI_BANK = "bfi";

export function getBfiBank() {
  return (dispatch) => {
    axiosRequest
      .get(ENDPOINT_BFI_BANK)
      .then((res) => {
        dispatch({ type: FETCH_BFI_BANK, payload: res.data });
      })
      .catch((error) => {
        dispatch(addMessage(errorHandler(error)));
      });
  };
}

export const createBfiBank = async (dispatch, data) => {
  return await axiosRequest
    .post(ENDPOINT_BFI_BANK, data)
    .then((res) => {
      if (res.data) {
        dispatch(
          addMessage({
            type: `success`,
            data: "BFI Bank created successfully",
            title: ``,
          })
        );
        // getBfiBank(dispatch, {});
        return Promise.resolve(res.data);
      } else {
        return Promise.reject("ERROR");
      }
    })
    .catch((error) => {
      dispatch(addMessage(errorHandler(error)));
      return Promise.reject("ERROR");
    });
};

// export const createBfiBank = async (dispatch, data) => {
//   return await axiosRequest
//     .post(`/insertBFIBankAccount`, data)
//     .then((res) => {
//       if (res.data) {
//         dispatch(
//           addMessage({
//             type: `success`,
//             data: "BFI Bank created successfully",
//             title: ``,
//           })
//         );
//         getBfiBank(dispatch, {});
//         return Promise.resolve(res.data);
//       } else {
//         return Promise.reject("ERROR");
//       }
//     })
//     .catch((error) => {
//       dispatch(addMessage(errorHandler(error)));
//       return Promise.reject("ERROR");
//     });
// };

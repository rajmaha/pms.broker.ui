// import React from "react";
// import AddRemarksModal from "app/components/ConfirmationModal/AddRemarksModal";
// import { axiosRequest, errorHandler, addMessage } from "app/utils";
// import { useDispatch } from "react-redux";

// const modalInit = { open: false, data: null };

// const DeleteWithRemarksContext = React.createContext([{}, () => {}]);

// const deleteData = (api, params) => async (dispatch) => {
//   return axiosRequest
//     .delete(api, {
//       params,
//     })
//     .then((res) => {
//       if (res.data) {
//         dispatch(
//           addMessage({
//             type: `success`,
//             data: "Successfully Deleted",
//             title: ``,
//           })
//         );

//         return Promise.resolve(res.data);
//       } else {
//         return Promise.reject("ERROR");
//       }
//     })
//     .catch((err) => {
//       dispatch(addMessage(errorHandler(err, "user")));
//       return Promise.reject("ERROR");
//     });
// };

// const useDeleteWithRemarks = ({ api, onDeleted }) => {
//   const [data, setData] = React.useContext(DeleteWithRemarksContext);
//   React.useEffect(() => {
//     setData((data) => ({ ...data, api, onDeleted }));
//   }, [api, onDeleted, setData]);

//   const deleteData = (id) => {
//     console.log("id", id);
//     setData({ open: true });
//   };

//   console.log("data in useDeelte", data);

//   return { deleteData };
// };
// const DeleteWithRemarks = () => {
//   const [data, setData] = React.useContext(DeleteWithRemarksContext);
//   const closeModal = () => setData({ ...modalInit });

//   console.log("entered in delete with remarks");
//   const { api, onDeleted, open, id } = data;
//   const dispatch = useDispatch();
//   return (
//     <>
//       {open && (
//         <AddRemarksModal
//           show={open}
//           onClose={closeModal}
//           onConfirm={({ remarks }) => {
//             const params = { id, remarks };
//             dispatch(deleteData(api, params)).then(() => {
//               closeModal();
//               onDeleted && onDeleted();
//             });
//           }}
//         />
//       )}
//     </>
//   );
// };
// const DeleteModal = ({ children }) => {
//   const [data, setData] = React.useState({ fff: "...." });

//   const d = React.useMemo(() => data, [data]);
//   const setD = React.useCallback((data) => setData(data), []);

//   console.log("amin data", data);
//   return (
//     <DeleteWithRemarksContext.Provider value={[data, setData]}>
//       asdf
//       {children}
//       <DeleteWithRemarks />
//     </DeleteWithRemarksContext.Provider>
//   );
// };

// export default DeleteModal;
// export { useDeleteWithRemarks };

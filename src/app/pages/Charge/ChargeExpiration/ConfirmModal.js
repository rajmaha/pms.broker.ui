// import React from "react";
// import { Modal } from "react-bootstrap";

// import PropTypes from "prop-types";

// const ConfirmationModal = ({
//   title,
//   show,
//   onClose,
//   btnText,
//   onConfirm,
//   onReject,
//   children,
// }) => {
//   return (
//     <Modal show={show} onHide={onClose} dialogClassName="custom_confirm_modal">
//       <Modal.Header closeButton>
//         <Modal.Title>{title}</Modal.Title>
//       </Modal.Header>
//       <Modal.Body>{children}</Modal.Body>
//       <Modal.Footer>
//         <button
//           className="btn btn-primary btn-sm"
//           type="submit"
//           onClick={onConfirm}
//         >
//           {btnText.confirm || "Confirm"}
//         </button>
//         <button
//           className="btn btn-secondary btn-sm"
//           type="button"
//           onClick={() => {
//             onReject && onReject();
//             onClose();
//           }}
//         >
//           {btnText.reject || "Reject"}
//         </button>
//       </Modal.Footer>
//     </Modal>
//   );
// };

// ConfirmationModal.propTypes = {
//   title: PropTypes.string,
//   onConfirm: PropTypes.func.isRequired,
//   onReject: PropTypes.func,
//   onClose: PropTypes.func.isRequired,
//   show: PropTypes.bool.isRequired,
//   btnText: PropTypes.exact({
//     confirm: PropTypes.string,
//     reject: PropTypes.string,
//   }),
// };
// export default ConfirmationModal;

import React, { useRef } from "react";
import { Modal } from "react-bootstrap";
import { useReactToPrint } from "react-to-print";

import PrintLayout from "./PrintLayout";

const BillModal = (props) => {
  const handlePrint = useReactToPrint({
    content: () => componentRef.current,
    pageStyle: "",
  });
  const { open, handleClose, data } = props;

  const componentRef = useRef();

  return (
    <Modal show={open} onHide={handleClose} dialogClassName="custom__modal">
      <Modal.Header closeButton>
        <button
          onClick={() => handlePrint()}
          className="btn btn-outline-primary px-4 d-flex align-items-center ml-4"
        >
          <i className="mdi mdi-printer"></i> Print
        </button>
        <button
          onClick={() => alert("requires further detail")}
          className="btn btn-outline-primary px-4 d-flex align-items-center ml-4"
        >
          <i className="mdi mdi-email"></i> E-mail
        </button>
      </Modal.Header>
      <Modal.Body>
        <PrintLayout data={data} ref={componentRef} />
      </Modal.Body>
    </Modal>
  );
};

export default BillModal;

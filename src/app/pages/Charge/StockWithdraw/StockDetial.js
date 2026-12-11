import React from "react";
import { Form, Modal } from "react-bootstrap";

import Table from "app/components/Table";

function StockDetailsModal(props) {
  const { show, handleClose, data } = props;
  console.log({ data });

  const column = [
    { title: "SN", type: "index" },
    {
      title: "Company",
      field: "companySymbol",
      sort: { direction: "ASC" },
    },
    { title: "Available Quantity", type: "amount", field: "quantity" },
    { title: "LTP", type: "amount", field: "rate" },
    { title: "Amount", type: "amount", field: "amount" },
  ];

  const tableData = React.useMemo(() => {
    return data?.stocks?.map((x) => {
      return {
        ...x,
        companySymbol: x.companyDto?.stockSymbol,
      };
    });
  }, [data.stocks]);

  return (
    <Modal
      dialogClassName="custom__broker__modal"
      show={show}
      onHide={handleClose}
    >
      <Form>
        <Modal.Header closeButton>
          <Modal.Title>Stock Details</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <Table columns={column} data={tableData} />
        </Modal.Body>
        <Modal.Footer></Modal.Footer>
      </Form>
    </Modal>
  );
}

export default StockDetailsModal;

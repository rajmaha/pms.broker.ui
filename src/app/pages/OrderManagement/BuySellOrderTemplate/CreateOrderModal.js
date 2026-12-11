import React from "react";
import { Form, Modal } from "react-bootstrap";
import { useForm } from "react-hook-form";
import { useDispatch } from "react-redux";

import { getTodaysDate } from "app/utils";

import { FormLayout } from "app/components/Layout";
import Table from "app/components/Table";
import UploadExcelButton from "app/components/UploadExcelButton";

import {
  buyPriceTypeOptions,
  orderTypeOptions,
  priceTypeOptions,
  sellPriceTypeOptions,
} from "common/selectOptions";

import { __danger__orderExcelFormatter } from "common/static/excelFormatter";
import { creteOrder } from "api/orders";

const CreateOrderModal = ({
  show,
  handleClose,
  data = {},
  direction,
  onCreated,
}) => {
  const { selectedEditedData } = data;
  const { doesntHaveEnoughCash } = data;
  // const orderType = data.orderType;
  // console.log({ orderType });

  console.log({ data });
  const dispatch = useDispatch();
  const { register, handleSubmit, control, watch, setValue, reset } = useForm();

  const [orderDataObj, setOrderDataObj] = React.useState(selectedEditedData);

  // const [excelData, setExcelData] = React.useState(null);
  // const [excelErrorModal, setExcelErrorModal] = React.useState({
  //   open: false,
  //   data: null,
  // });

  const formData = {
    row1: [
      {
        label: "Portfolio Account",
        name: "portfolioAccountId",
        required: true,
        type: "component",
        componentName: "portfolioAccountSelect",
      },
      {
        label: "Company",
        name: "companyId",
        required: true,
        type: "component",
        componentName: "companySelect",
      },
      {
        label: "Price Type",
        name: "priceType",
        type: "select",
        options: direction === 1 ? sellPriceTypeOptions : buyPriceTypeOptions,
        required: true,
      },
      {
        label: "Rate",
        name: "rate",
        type: "number",
        required: watch("priceType")?.label !== "Best Price",
        disabled: watch("priceType")?.label === "Best Price",
      },

      {
        label: "Order Type",
        name: "orderType",
        type: "text",
        defaultValue: "Absolute",
        disabled: true,
      },
      {
        label: `Quantity to be Placed ${
          watch("orderType")?.label === "Percentage" ? "(%)" : ""
        }`,
        name: "quantity",
        type: "amount",
        required: true,
      },
    ],
  };

  const idCount = React.useRef(1);
  const onAdd = async (data, e) => {
    console.log(data, "al;jdlfkjds");
    const newOrderData1 = {
      [-idCount.current]: {
        id: -idCount.current, // negative because id obtained from the data on the data props can coincide if kept positive. while the id from the data  on data props is assumed to be positive.
        portfolioAccountNumber: data.portfolioAccountId?.portfolioAccountNumber,
        clientName: data.portfolioAccountId?.label,
        companyId: data.companyId?.value,
        stockSymbol: data.companyId?.stockSymbol,
        companyName: data.companyId?.name,
        priceType: data.priceType?.value,
        priceTypeLabel: data.priceType?.label,
        rate: data.rate,
        orderType: 2,
        orderTypeLabel: "Absolute",
        quantity: data.quantity,
      },
    };

    const newOrderData = {
      [-idCount.current]: {
        id: -idCount.current, // negative because id obtained from the data on the data props can coincide if kept positive. while the id from the data  on data props is assumed to be positive.
        portfolioAccountNumber: selectedEditedData.portfolioAccountNumber,
        clientName: selectedEditedData.portfolioAccountId?.label,
        companyId: selectedEditedData.companyId?.value,
        stockSymbol: selectedEditedData.companyId?.stockSymbol,
        companyName: selectedEditedData.companyId?.name,
        priceType: selectedEditedData.priceType?.value,
        priceTypeLabel: selectedEditedData.priceType?.label,
        rate: selectedEditedData.rate,
        orderType: selectedEditedData.orderType?.value,
        orderTypeLabel: selectedEditedData.orderType?.label,
        quantity: selectedEditedData.quantity,
      },
    };

    idCount.current++;

    setOrderDataObj({ ...orderDataObj, ...newOrderData, ...newOrderData1 });

    reset();
  };

  const columns = [
    { title: "SN", type: "index" },
    { title: "Client", field: "clientNameRender" },
    { title: "Stock Symbol", field: "stock" },
    { title: "Price Type", field: "priceTypeLabel" },
    { title: "Rate", field: "rate", type: "amount" },
    { title: "Order Type", field: "orderTypeLabel" },
    {
      title: "Quantity To be Placed",
      field: "quantityToBePlaced",
      type: "amount",
    },
    {
      title: "Action",
      type: "action",
      actions: [
        {
          title: "delete",
          icon: "delete",
          onClick: (rowData) => {
            console.log({ rowData });
            const arr = Object.values(orderDataObj)?.filter(
              (x) => x?.id !== rowData?.id
            );

            setOrderDataObj({ ...arr });
          },
        },
      ],
    },
  ];

  const orderData = React.useMemo(() => {
    const arr = Object.values(orderDataObj);
    console.log(arr);
    return arr.map((e, i) => {
      // debugger;
      const pId = e?.portfolioAccountId;
      // const cName = e.className;
      let priceTypeLabel = priceTypeOptions.find(
        (x) => +x.value === +e.priceType
      )?.label;
      return {
        ...e,
        clientNameRender: () => (
          <span
            className={`${
              doesntHaveEnoughCash[pId] ? "text-danger" : "text-dark"
            }`}
          >
            {e.clientName?.match(/\((.*)\)/) !== null
              ? e.clientName
              : e.clientName + "(" + e.portfolioAccountNumber + ")"}
          </span>
        ),
        priceTypeLabel: priceTypeLabel,

        orderTypeLabel: e.orderTypeLabel
          ? e.orderTypeLabel
          : e.orderType === 1
          ? "Percentage"
          : "Absolute",
        quantityToBePlaced: e.quantityToBePlaced
          ? e.quantityToBePlaced
          : e.quantity,

        stock: { value: e.stockSymbol, tooltip: e.companyName },
      };
    });
  }, [orderDataObj, doesntHaveEnoughCash]);

  const hasError = Object.values(orderData).some(
    (e) => (e.priceTypeLabel !== "Best Price" && !e.rate) || !e.quantity
  );

  const onSubmit = () => {
    if (!Object.values(orderData).length) {
      alert("Please add the values");
      return;
    }

    if (hasError) {
      alert("Please add the values");
      return;
    } //added from the clientStockDetails kB
    console.log({ orderData });
    const submitData = orderData.map((e) => ({
      // ...e,
      orderDate: new Date(),
      quantity: e.quantityToBePlaced ? +e.quantityToBePlaced : +e.quantity,
      // quantityToBePlaced: e.quantityToBePlaced,
      rate: e.rate,
      orderDirection: direction,
      priceType: e.priceType,
      companyId: e.companyId,
      portfolioAccountNumber: e.portfolioAccountNumber,
      orderType: e.orderType,
    }));
    dispatch(creteOrder(submitData))
      .then((res) => {
        handleClose();
        onCreated();
      })
      .catch((err) => console.error(err));
  };

  const onExcelUpload = async (row) => {
    const { selectedEditedData } = await dispatch(
      __danger__orderExcelFormatter(row)
    );
    // setExcelData(data);
    // setExcelErrorModal({ open: !!error.length, data: error });
    console.log({ selectedEditedData });

    const newOrderData = selectedEditedData?.reduce(
      (obj, curr) => {
        const data = {
          ...obj,
          [-idCount.current]: {
            id: -idCount.current, // negative because id obtained from the data on the data props can coincide if kept positive. while the id from the data  on data props is assumed to be positive.
            portfolioAccountNumber: curr.portfolioAccountId,
            clientName: curr.clientName,
            companyId: curr?.companyId,
            stockSymbol: curr?.stockSymbol,
            companyName: curr.companyName,
            priceType: curr.priceType,
            priceTypeLabel: curr.priceTypeLabel,
            rate: curr.rate,
            orderType: curr?.orderType,
            orderTypeLabel: curr?.orderTypeLabel,
            quantity: curr?.quantity,
          },
        };
        idCount.current++;
        console.log(data, "hereris the data");

        return data;
      },
      { ...orderDataObj }
    );

    setOrderDataObj({ ...newOrderData });
  };

  // const newId= -idCount.current+1

  return (
    <Modal
      show={show}
      onHide={handleClose}
      dialogClassName="custom__broker__modal"
    >
      <Form onSubmit={handleSubmit(onAdd)}>
        <Modal.Header closeButton>
          <Modal.Title>Create Order</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <div className="mb-4">
            <UploadExcelButton onUpload={onExcelUpload} />
          </div>

          <FormLayout
            useFormProps={{ register, control, watch, setValue }}
            data={formData}
          />
          <div className="d-flex justify-content-end">
            <button
              className="btn btn-primary btn-sm"
              type="submit"
              onClick={handleSubmit(onAdd)}
            >
              Add Order
            </button>
          </div>

          <Table columns={columns} data={orderData} authId="NO_AUTH" />
        </Modal.Body>

        <Modal.Footer>
          <button
            className="btn btn-primary btn-sm"
            type="button"
            onClick={() => onSubmit()}
          >
            Submit For Approval
          </button>
        </Modal.Footer>
      </Form>
    </Modal>
  );
};

export default CreateOrderModal;

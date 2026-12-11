import React from "react";
import { Form, Modal } from "react-bootstrap";
import { useForm, Controller } from "react-hook-form";
import { useDispatch } from "react-redux";
import DatePicker from "app/components/DatePicker";
import RefundableAmfForm from "./RefundableAmfForm";
import { getTodaysDate } from "app/utils";
import { fetchStockWithdrawCharges } from "api/portfolioTransactions";

import { FormLayout } from "app/components/Layout";
import Table from "app/components/Table";
import UploadExcelButton from "app/components/UploadExcelButton";
import FormInput from "app/components/FormInput";

import {
  buyPriceTypeOptions,
  orderTypeOptions,
  sellPriceTypeOptions,
} from "common/selectOptions";

import { __danger__orderExcelFormatter } from "common/static/excelFormatter";
import { creteOrder } from "api/orders";

const CreateOrderModal = ({
  selected,
  onExit,
  show,
  handleClose,
  data = {},
  direction,
  onCreated,
}) => {
  // const orderType = data.orderType;

  const dispatch = useDispatch();
  const { register, handleSubmit, control, watch, setValue, reset } = useForm();

  const date = watch("withdrawalData");

  const [orderDataObj, setOrderDataObj] = React.useState(
    Object.values(data).map((x, i) => {
      return {
        ...x,
        id: i,
      };
    })
  );
  const [defaultStockCharges, setDefaultStockCharges] = React.useState();
  const [transactionDate, setTransactionDate] = React.useState();
  const portfolioAccountId = orderDataObj[0]?.portfolioAccountId;
  // console.log(data[1].portfolioAccountId);
  const onCalculate = (data) => {
    setTransactionDate(data.withdrawalData || new Date());
    const postData = {
      portfolioAccountId,
      transactionDate: data.withdrawalData || new Date(),
      amount: data.stockValue,
    };
    dispatch(
      fetchStockWithdrawCharges({
        ...postData,
      })
    ).then((res) => {
      setDefaultStockCharges(res);
    });
  };
  const portfoliAccountId = Object.values(data)?.reduce(Object)
    ?.portfolioAccountId;

  const columns = [
    { title: "SN", type: "index" },
    { title: "Company", field: "companyName" },
    { title: "Available Quantity", field: "availableQuantity" },
    { title: "LTP", field: "ltp" },
    { title: "Amount", field: "amount", type: "amount" },

    {
      title: "Action",
      type: "action",
      actions: [
        {
          title: "delete",
          icon: "delete",
          onClick: (rowData) => {
            // console.log(rowData.id);
            let newOrder = orderDataObj?.filter((x) => +x?.id !== +rowData.id);
            setOrderDataObj(newOrder);
          },
        },
      ],
    },
  ];
  const orderData = React.useMemo(() => {
    // const arr = Object.values(orderDataObj);
    return orderDataObj?.map((e) => {
      return {
        ...e,
        // u: i,
        amount: e.ltp * e.availableQuantity,
      };
    });
  }, [orderDataObj]);
  console.log({ orderDataObj });

  const stockValue = React.useMemo(() => {
    // const arr = Object.values(orderDataObj);
    return orderDataObj?.map((e) => {
      return {
        amount: e.ltp * e.availableQuantity,
      };
    });
  }, [orderDataObj]);
  let initialValue = 0;

  const amount = stockValue.reduce((a, b) => +a + b.amount, initialValue);

  return (
    <Modal
      show={show}
      onHide={handleClose}
      dialogClassName="custom__broker__modal"
    >
      <Form onSubmit={handleSubmit()}>
        <Modal.Header closeButton>
          <Modal.Title>Stock Withdraw</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <div className="row">
            <div className="col-lg-4 col-md-6 col-sm-12">
              <Controller
                name="withdrawalData"
                as={React.forwardRef(({ onChange, value, name }, ref) => (
                  <DatePicker
                    name={name || "withdrawalData"}
                    value={value}
                    onChange={(e) => onChange(e)}
                    ref={ref}
                    required
                  />
                ))}
                control={control}
              />
            </div>
            <div className="col-lg-4 col-md-6 col-sm-12">
              <FormInput
                readOnly
                register={register}
                name="stockValue"
                label="Stock Value"
                type="number"
                step="any"
                value={amount}
              />
            </div>
          </div>
          <div className="row">
            <div className="col-md-12">
              <button
                type="submit"
                title="Fetch"
                onClick={handleSubmit(onCalculate)}
                className="btn btn-primary btn-sm "
              >
                Calculate
              </button>
            </div>
          </div>
          <hr />
          <RefundableAmfForm
            defaultExitFee={defaultStockCharges?.exitFee}
            defaultRefundableAmf={defaultStockCharges?.refundAmc}
            portfolioAccountId={portfoliAccountId}
            date={transactionDate}
            handleClose={handleClose}
            data={orderData}
            onExited={onExit}
            emptySelect={selected}
            newDate={date}
          />

          <Table
            columns={columns}
            data={orderData}
            authId="NO_AUTH"
            uniqueId="id"
          />
        </Modal.Body>

        <Modal.Footer></Modal.Footer>
      </Form>
    </Modal>
  );
};

export default CreateOrderModal;

import React from "react";
import { Form, Modal } from "react-bootstrap";
import { useDispatch } from "react-redux";
import { Controller, useForm } from "react-hook-form";

import FormInput from "app/components/FormInput";
import { fetchPortfolioTransactionsExitCharge } from "api/portfolioTransactions";
import DatePicker from "app/components/DatePicker";
import { getTodaysDate, noOfDaysBetweenDates } from "app/utils";

import RefundableAmfForm from "./RefundableAmfForm";

const PreMatureExitModal = ({ handleClose, data, onExited }) => {
  const [defaultData, setDefaultData] = React.useState({
    exitFee: "",
    refundableAmf: "",
  });

  const { portfolioAccount } = data;

  const dispatch = useDispatch();
  const { register, handleSubmit, control, watch } = useForm();

  const onSubmit = async (datas) => {
    dispatch(
      fetchPortfolioTransactionsExitCharge({
        portfolioAccountId: portfolioAccount?.id,
        ...datas,
      })
    ).then((res) => {
      const refundableAmf = res.data?.cashTransactionDTO?.amount;
      setDefaultData({
        exitFee: res.data?.portfolioTransactionChargesDTOs[0]?.chargeAmount,
        refundableAmf: refundableAmf?.toFixed(4),
      });
    });
  };

  const date = watch("transactionDate")
    ? new Date(watch("transactionDate")).toLocaleDateString()
    : new Date(getTodaysDate()).toLocaleDateString();

  const datediff = noOfDaysBetweenDates(date, data.maturityDate);

  return (
    <Modal
      dialogClassName="custom__broker__modal"
      show={true}
      onHide={handleClose}
    >
      <Modal.Header closeButton>
        <Modal.Title>Pre-mature Exit</Modal.Title>
      </Modal.Header>
      <Modal.Body>
        <Form onSubmit={handleSubmit(onSubmit)}>
          <div className="row">
            <div className="col-lg-4 col-md-6 col-sm-12">
              <Controller
                name="transactionDate"
                as={React.forwardRef(({ onChange, value, name }, ref) => (
                  <DatePicker
                    name={name || "transactionDate"}
                    value={value}
                    onChange={(e) => onChange(e)}
                    ref={ref}
                    required
                  />
                ))}
                defaultValue={getTodaysDate()}
                control={control}
              />
            </div>
            <div className="col-lg-4 col-md-6 col-sm-12">
              <FormInput
                readOnly
                register={register}
                name="priorExitPeriod"
                label="Prior Exit Period(days)"
                type="number"
                step="any"
                value={datediff}
              />
            </div>
          </div>
          <div className="row">
            <div className="col-md-12">
              <button
                type="submit"
                title="Fetch"
                onClick={handleSubmit(onSubmit)}
                className="btn btn-primary btn-sm "
              >
                Calculate
              </button>
            </div>
          </div>
        </Form>

        <hr />
        <RefundableAmfForm
          defaultExitFee={defaultData.exitFee}
          defaultRefundableAmf={defaultData.refundableAmf}
          portfolioAccountId={portfolioAccount?.id}
          date={date}
          handleClose={handleClose}
          onExited={onExited}
        />
      </Modal.Body>

      <Modal.Body></Modal.Body>
    </Modal>
  );
};

export default PreMatureExitModal;

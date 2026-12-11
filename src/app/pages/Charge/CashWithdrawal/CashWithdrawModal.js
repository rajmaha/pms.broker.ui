import React, { useState } from "react";
import { Form, Modal } from "react-bootstrap";
import { useDispatch } from "react-redux";
import { Controller, useForm } from "react-hook-form";
import FormInput from "app/components/FormInput";
import { fetchCashWithdrawCharge } from "api/portfolioTransactions";
import DatePicker from "app/components/DatePicker";
import { getTodaysDate } from "app/utils";

import { postPortfolioTransactionsCashWithdraw } from "api/portfolioTransactions";
import { removeEmptyFields } from "app/utils";

const CashWithdrawModal = ({ show, handleClose, data, onSuccess }) => {
  const [defaultWithdrawalCharge, setDefaultWithdrawalCharge] = useState();
  const portfolioAccountId = data.portfolioAccountId;

  const dispatch = useDispatch();
  const {
    register,
    errors,
    handleSubmit,
    control,
    setValue,
    watch,
  } = useForm();

  const onCalculate = (data) => {
    const postData = {
      portfolioAccountId,
      transactionDate: data.transactionDate,
      amount: data.withdrawalAmount,
    };
    dispatch(
      fetchCashWithdrawCharge({
        ...postData,
      })
    ).then((res) => {
      setDefaultWithdrawalCharge(res);
    });
  };
  let calculatedWithdrawalCharge =
    +watch("withdrawalCharge") === 0
      ? defaultWithdrawalCharge?.exitFee
      : watch("withdrawalCharge");

  const onSave = (data) => {
    const postData = {
      portfolioAccountId,
      transactionDate,
      withdrawalAmount,
      refundableAmount: data.refundableAmount,
      withdrawalCharge:
        +watch("withdrawalCharge") === 0
          ? defaultWithdrawalCharge?.exitFee
          : watch("withdrawalCharge"),
      waiver: data.waiver,
    };

    dispatch(
      postPortfolioTransactionsCashWithdraw(removeEmptyFields(postData))
    ).then((res) => {
      onSuccess();
      handleClose();
    });
  };

  const transactionDate = watch("transactionDate");
  const withdrawalAmount = watch("withdrawalAmount");

  const chargeAfterWaiver =
    +calculatedWithdrawalCharge - +(watch("waiver") ?? 0);

  console.log(defaultWithdrawalCharge);
  return (
    <Modal
      dialogClassName="custom__broker__modal"
      show={show}
      onHide={handleClose}
    >
      <Modal.Header closeButton>
        <Modal.Title>
          Cash Withdrawal <small>[{data.clientName}]</small>
        </Modal.Title>
      </Modal.Header>
      <Modal.Body>
        <Form onSubmit={handleSubmit(onSave)}>
          <div className="row">
            <div className="col-lg-4 col-md-6 col-sm-12">
              <Controller
                name="transactionDate"
                as={React.forwardRef(({ onChange, value, name }, ref) => (
                  <DatePicker
                    name={name || "transactionDate"}
                    value={value}
                    onChange={(e) => onChange(e)}
                    {...data}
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
                register={register}
                required
                name="withdrawalAmount"
                label="Withdrawal Amount"
                error={errors.withdrawalAmount && true}
                helperText={errors.withdrawalAmount && "Required"}
                type="amount"
                step="any"
                watch={watch}
                setValue={setValue}
              />
            </div>
          </div>
          <div className="row">
            <div className="col lg-4 col-md-6 col-lg-12">
              <button
                title="Fetch"
                className="btn btn-primary btn-sm float-right"
                type="button"
                onClick={handleSubmit(onCalculate)}
              >
                Calculate <i className="mdi mdi-arrow-right ml-1" />
              </button>
            </div>
          </div>
          <div className="row">
            <div className="col-lg-4 col-md-6 col-sm-12">
              <FormInput
                name="withdrawalCharge"
                label="Withdrawal Charge"
                register={register}
                type="amount"
                step="any"
                watch={watch}
                setValue={setValue}
                value={data.defaultWithdrawalCharge}
                //readOnly
                defaultValue={defaultWithdrawalCharge?.exitFee}
                // key={defaultWithdrawalCharge}
              />
            </div>
            <div className="col-lg-4 col-md-6 col-sm-12">
              <FormInput
                register={register}
                name="waiver"
                label="Waiver"
                registerProps={{
                  max: defaultWithdrawalCharge - 1,
                }}
                error={errors.waiver && true}
                helperText={
                  errors.waiver
                    ? errors.waiver.type === "max"
                      ? `Waiver amount should be less than ${watch(
                          "withdrawalCharge"
                        )}`
                      : "Required"
                    : ""
                }
                type="amount"
                watch={watch}
                setValue={setValue}
              />
            </div>
            <div className="col-lg-4 col-md-6 col-sm-12">
              <FormInput
                disabled
                register={register}
                name="chargeAfterWaiver"
                label="Charge after waiver"
                type="amount"
                watch={watch}
                setValue={setValue}
                value={isNaN(chargeAfterWaiver) ? 0 : chargeAfterWaiver}
              />
            </div>
            <div className="col-lg-4 col-md-6 col-sm-12">
              <FormInput
                register={register}
                name="refundableAmount"
                label="Refundable Amount"
                registerProps={{
                  max: chargeAfterWaiver - 1,
                }}
                error={errors.refundableAmount && true}
                helperText={
                  errors.refundableAmount
                    ? errors.refundableAmount.type === "max"
                      ? `Refundable amount should be less than ${chargeAfterWaiver}`
                      : "Required"
                    : ""
                }
                type="amount"
                watch={watch}
                setValue={setValue}
                defaultValue={defaultWithdrawalCharge?.refundAmc}
              />
            </div>
          </div>
          <div className="row">
            <div className="col lg-4 col-md-6 col-lg-12">
              <button
                type="submit"
                title="Fetch"
                className="btn btn-primary btn-sm float-right"
                onClick={handleSubmit(onSave)}
              >
                Save <i className="mdi mdi-arrow-right ml-1" />
              </button>
            </div>
          </div>
        </Form>
        {/* <br />
        <WithdrawForm
          defaultWithdrawalCharge={defaultWithdrawalCharge}
          portfolioAccountId={portfolioAccountId}
          withdrawalAmount={withdrawalAmount}
          transactionDate={transactionDate}
          handleClose={handleClose}

        /> */}
      </Modal.Body>
    </Modal>
  );
};

export default CashWithdrawModal;

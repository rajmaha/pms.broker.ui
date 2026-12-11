import React from "react";
import { Form } from "react-bootstrap";

import { useDispatch } from "react-redux";
import FormInput from "app/components/FormInput";
import { useForm } from "react-hook-form";
import { postStockWithdraw } from "api/portfolioTransactions";
// import ShareTransferRadio from "./ShareTransferRadio";
import { toBoolean } from "app/utils";
import { componentId } from "app/authorization";

const RefundableAmfForm = ({
  defaultExitFee,
  defaultRefundableAmf,
  portfolioAccountId,
  date,
  handleClose,
  onExited,
  data,
  emptySelect,
  newDate,
}) => {
  const { register, errors, handleSubmit, setValue, watch } = useForm();
  const dispatch = useDispatch();
  console.log({ newDate });
  // console.log({ data });
  const stock = Object.values(data).map((o) => {
    return {
      amount: o.ltp * o.availableQuantity,
      rate: o.ltp,
      quantity: o.availableQuantity,
      companyId: o.companyId,
    };
  });

  const onSave = (data) => {
    // debugger;
    const postData = {
      portfolioAccountId,
      // isShareTransfer: toBoolean(data.isShareTransfer),
      wavier: +data.wavierAmount,
      refundableAmount: +data.refundableAmf,
      transactionDate: new Date(date) ? new Date(date) : newDate,
      withdrawalCharge: data?.withdrawalfee,
      stocks: stock,
    };
    dispatch(postStockWithdraw(postData)).then((res) => {
      handleClose();
      onExited();
      emptySelect();
    });
  };
  // console.log({ defaultRefundableAmf });

  const feeAfterWaiver = watch("withdrawalfee") - (watch("wavierAmount") ?? 0);

  return (
    <Form onSubmit={handleSubmit(onSave)}>
      <div className="row">
        <div className="col-lg-3 col-md-6 col-sm-12">
          <FormInput
            register={register}
            required
            name="withdrawalfee"
            label="Withdrawal Fee"
            error={errors.exitFee && true}
            helperText={errors.exitFee && "Required"}
            type="amount"
            step="any"
            defaultValue={defaultExitFee}
            watch={watch}
            setValue={setValue || defaultExitFee}
            //readOnly
          />
        </div>
        <div className="col-lg-3 col-md-6 col-sm-12">
          <FormInput
            register={register}
            name="wavierAmount"
            label="Waiver"
            error={errors.wavierAmount && true}
            type="amount"
            step="any"
            watch={watch}
            registerProps={{
              max: defaultExitFee - 1,
            }}
            setValue={setValue}
            helperText={
              errors.wavierAmount
                ? errors.wavierAmount.type === "max"
                  ? `Waiver amount should be less than ${watch(
                      "withdrawalfee"
                    )}`
                  : "Required"
                : ""
            }
          />
        </div>
        <div className="col-lg-3 col-md-6 col-sm-12">
          <FormInput
            disabled
            register={register}
            name="feeAfterWaiver"
            label="Fee after waiver"
            type="amount"
            watch={watch}
            setValue={setValue}
            value={feeAfterWaiver}
          />
        </div>
        <div className="col-lg-3 col-md-6 col-sm-12">
          <FormInput
            register={register}
            name="refundableAmf"
            label="Refundable Amf"
            defaultValue={defaultRefundableAmf}
            type="amount"
            registerProps={{
              max: feeAfterWaiver + 1,
            }}
            error={errors.refundableAmf && true}
            helperText={
              errors.refundableAmf
                ? errors.refundableAmf.type === "max"
                  ? `Refundable Amf should be Less than ${feeAfterWaiver}`
                  : "Required"
                : ""
            }
            step="any"
            watch={watch}
            setValue={setValue}
          />
        </div>
      </div>
      <div className="row">
        <div className="col-md-12">
          <button
            type="submit"
            title="Fetch"
            onClick={handleSubmit(onSave)}
            className="btn btn-primary btn-sm "
          >
            Save
          </button>
        </div>
      </div>
    </Form>
  );
};

export default RefundableAmfForm;

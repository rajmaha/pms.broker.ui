import React from "react";
import { Form } from "react-bootstrap";

import { useDispatch } from "react-redux";
import FormInput from "app/components/FormInput";
import { useForm } from "react-hook-form";
import { submitChargeExit } from "api/portfolioTransactions";
import ShareTransferRadio from "./ShareTransferRadio";
import { toBoolean } from "app/utils";
import { addDays } from "date-fns";

const RefundableAmfForm = ({
  defaultExitFee,
  defaultRefundableAmf,
  portfolioAccountId,
  date,
  handleClose,
  onExited,
}) => {
  const { register, errors, handleSubmit, setValue, watch } = useForm();
  const dispatch = useDispatch();
  const [exitFee, setExitFee] = React.useState(defaultExitFee);
  React.useEffect(() => {
    setExitFee(defaultExitFee);
  }, [defaultExitFee]);

  const onSave = (data) => {
    const postData = {
      portfolioAccountId,
      isShareTransfer: toBoolean(data.isShareTransfer),
      wavierAmount: +data.wavierAmount,
      amcRefund: +data.refundableAmf,
      exitDate: addDays(new Date(date), 1).toJSON(),
      exitFee: data?.exitFee,
    };
    dispatch(submitChargeExit(postData)).then((res) => {
      handleClose();
      onExited();
    });
  };

  const feeAfterWaiver = watch("exitFee") - (watch("wavierAmount") ?? 0);

  return (
    <Form onSubmit={handleSubmit(onSave)}>
      <div className="row">
        <div className="col-lg-3 col-md-6 col-sm-12">
          <FormInput
            register={register}
            required
            name="exitFee"
            label="Exit Fee"
            error={errors.exitFee && true}
            onChange={(e) => setExitFee(e)}
            helperText={errors.exitFee && "Required"}
            type="amount"
            step="any"
            defaultValue={exitFee}
            watch={watch}
            setValue={setValue}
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
              max: exitFee - 1,
            }}
            setValue={setValue}
            helperText={
              errors.wavierAmount
                ? errors.wavierAmount.type === "max"
                  ? `Waiver amount should be less than ${watch("exitFee")}`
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
        <ShareTransferRadio
          name="isShareTransfer"
          register={register}
          errorMsg={errors.isShareTransfer ? "Required" : ""}
        />
      </div>
      <div className="row">
        <div className="col-md-12">
          <button
            type="submit"
            title="Fetch"
            onClick={handleSubmit(onSave)}
            className="btn btn-primary btn-sm"
          >
            Save
          </button>
        </div>
      </div>
    </Form>
  );
};

export default RefundableAmfForm;

import React from "react";
import { Form, Modal } from "react-bootstrap";

import { useDispatch } from "react-redux";
import { Controller, useForm } from "react-hook-form";

import DatePicker from "app/components/DatePicker";
import { getTodaysDate, toBoolean } from "app/utils";

import { submitChargeExit } from "api/portfolioTransactions";
import ShareTransferRadio from "./ShareTransferRadio";

const MatureExitModal = ({ show, handleClose, data, onExited }) => {
  const { register, errors, handleSubmit, control } = useForm();
  const dispatch = useDispatch();

  const {
    portfolioAccount: { id: portfolioAccountId },
  } = data;

  const onSave = (data) => {
    const postData = {
      portfolioAccountId,
      exitDate: data.transactionDate,
      exitFee: 0,
      isShareTransfer: toBoolean(data.isShareTransfer),
      waiverAmount: 0,
      amcRefund: 0,
    };
    dispatch(submitChargeExit(postData)).then(() => {
      handleClose();
      onExited();
    });
  };

  return (
    <Modal show={show} onHide={handleClose}>
      <Form onSubmit={handleSubmit(onSave)}>
        <Modal.Header closeButton>
          <Modal.Title>Mature Exit</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <div className="row">
            <div className=" col-sm-12">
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
            <ShareTransferRadio
              name="isShareTransfer"
              register={register}
              errorMsg={errors.isShareTransfer ? "Required" : ""}
            />
          </div>
        </Modal.Body>

        <Modal.Footer>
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
        </Modal.Footer>
      </Form>
    </Modal>
  );
};

export default MatureExitModal;

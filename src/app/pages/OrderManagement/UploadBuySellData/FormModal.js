import React, { useEffect } from "react";
import { Modal, Form } from "react-bootstrap";
import { useForm, Controller } from "react-hook-form";
import FormInput from "app/components/FormInput";
import DatePicker from "app/components/DatePicker";
import BrokerSelect from "app/components/BrokerSelect";
import { dateFormatter } from "app/utils";
import { useDispatch } from "react-redux";
import { editExcelData } from "api/excelImport";

const FormModal = ({
  show,
  handleClose,
  onEdit,
  data: editData = { isEmpty: true },
}) => {
  const {
    register,
    errors,
    handleSubmit,
    control,
    setValue,
    watch,
  } = useForm();

  const transactionNumber = editData.transactionNumber;
  const clientCode = editData.clientCode;
  const clientName = editData.clientName;

  const dispatch = useDispatch();
  const onSubmit = async ({ ...data }) => {
    data.clientId = data.clientId?.value;
    data.brokerNumber = data.brokerNumber?.brokerNo;

    dispatch(
      editExcelData(editData.id, {
        transactionNumber,
        ...data,
        clientCode,
        clientName,
      })
    ).then(() => {
      handleClose();
      onEdit();
    });
  };

  useEffect(() => {
    setValue("amount", watch("rate") * watch("quantity"));
  }, [setValue, watch]);

  return (
    <Modal
      show={show}
      onHide={handleClose}
      dialogClassName="custom__broker__modal"
    >
      <Form onSubmit={handleSubmit(onSubmit)}>
        <Modal.Header closeButton>
          <Modal.Title>Edit Data {transactionNumber ?? "-"}</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <div className="row">
            <div className="col-lg-4 col-md-6 col-sm-12">
              <FormInput
                register={register}
                required
                name="clientName"
                error={errors.clientName && true}
                helperText={errors.clientName && "Required"}
                label="Client Name"
                defaultValue={clientName ?? ""}
                readOnly
              />
            </div>
            <div className="col-lg-4 col-md-6 col-sm-12">
              <FormInput
                register={register}
                required
                name="clientCode"
                error={errors.clientCode && true}
                helperText={errors.clientCode && "Required"}
                label="Client Code"
                defaultValue={clientCode ?? ""}
                readOnly
              />
            </div>
            <div className="col-lg-4 col-md-6 col-sm-12">
              <FormInput
                register={register}
                required
                name="stockSymbol"
                error={errors.stockSymbol && true}
                helperText={errors.stockSymbol && "Required"}
                label="Stock Symbol"
                defaultValue={editData.stockSymbol ?? ""}
              />
            </div>
            <div className="col-lg-4 col-md-6 col-sm-12">
              <Controller
                name={"dateBS"}
                as={React.forwardRef(({ onChange, value, name }, ref) => (
                  <DatePicker
                    name={name}
                    value={value}
                    onChange={(e) => onChange(e)}
                    ref={ref}
                    defaultValue={dateFormatter(editData?.date) ?? ""}
                  />
                ))}
                control={control}
              />
            </div>
            <div className="col-lg-4 col-md-6 col-sm-12">
              <FormInput
                register={register}
                required
                name="shareType"
                error={errors.shareType && true}
                helperText={errors.shareType && "Required"}
                label="Share Type"
                defaultValue={editData.shareType ?? ""}
              />
            </div>
            <div className="col-lg-4 col-md-6 col-sm-12">
              <FormInput
                register={register}
                required
                name="quantity"
                type="number"
                step="any"
                error={errors.quantity && true}
                helperText={errors.quantity && "Required"}
                label="Quantity"
                defaultValue={editData.quantity ?? ""}
              />
            </div>
            <div className="col-lg-4 col-md-6 col-sm-12">
              <FormInput
                register={register}
                required
                name="rate"
                type="number"
                step="any"
                error={errors.rate && true}
                helperText={errors.rate && "Required"}
                label="Rate"
                defaultValue={editData.rate ?? ""}
              />
            </div>
            <div className="col-lg-4 col-md-6 col-sm-12">
              <FormInput
                register={register}
                required
                name="amount"
                type="number"
                step="any"
                error={errors.amount && true}
                helperText={errors.amount && "Required"}
                label="Amount"
                readOnly
              />
            </div>
            <div className="col-lg-4 col-md-6 col-sm-12">
              <FormInput
                register={register}
                required
                name="commissionAmount"
                type="number"
                step="any"
                error={errors.commissionAmount && true}
                helperText={errors.commissionAmount && "Required"}
                label="Commission Amount"
                defaultValue={editData.commissionAmount ?? ""}
              />
            </div>
            <div className="col-lg-4 col-md-6 col-sm-12">
              <FormInput
                register={register}
                name="coQty"
                type="number"
                step="any"
                required
                error={errors.coQty && true}
                helperText={errors.coQty && "Required"}
                label="Co Qty"
                defaultValue={editData.coQty ?? ""}
              />
            </div>

            <div className="col-lg-4 col-md-6 col-sm-12">
              <BrokerSelect
                register={register}
                reactHookForm
                control={control}
                name="brokerNumber"
                setValue={setValue}
                defaultName="brokerNo"
                defaultValue={editData.brokerNumber}
              />
            </div>
          </div>
        </Modal.Body>
        <Modal.Footer>
          <button className="btn btn-primary btn-sm" type="submit">
            Edit
          </button>
          <button
            className="btn btn-secondary btn-sm"
            type="reset"
            onClick={handleClose}
          >
            Cancel
          </button>
        </Modal.Footer>
      </Form>
    </Modal>
  );
};

export default FormModal;

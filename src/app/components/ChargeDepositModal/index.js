import React, { useEffect } from "react";
import { Form, Modal } from "react-bootstrap";
import { useDispatch } from "react-redux";
import { useForm, Controller } from "react-hook-form";

import DatePicker from "app/components/DatePicker";
import CustomSelect from "app/components/customSelect";
import { getBankName } from "api/bankAccount";

import { depositChargeToBank } from "api/receipt";
import { fetchOfficialAccount } from "api/officialAccount";
import { addWithDrawalPayment } from "api/payment";
import { dateFormatter } from "app/utils";
import { depositWithDrawalChargeToBank } from "api/billPayment";

const FormModal = (props) => {
  const dispatch = useDispatch();
  const {
    show,
    handleClose,
    id,
    onSubmit,
    date,
    accountNumber,
    isClientBankDeposit,
    data: deta,
  } = props;
  const { handleSubmit, control, errors } = useForm();

  const [offcialAccounts, setOfficialAccounts] = React.useState([]);
  const [bankData, setBankData] = React.useState();
  // const [defaultDate, setDefaultDate] = React.useState(new Date());
  useEffect(() => {
    if (isClientBankDeposit || deta.isClientBankDeposit) {
      dispatch(getBankName(deta.portfolioAccountId)).then((res) => {
        console.log({ res });
        setBankData(res);
      });
    } else setBankData([]);
  }, [dispatch, deta.portfolioAccountId]);
  console.log({ deta });

  useEffect(() => {
    dispatch(fetchOfficialAccount({ pageSize: 100 })).then((res) => {
      const data = res.contents;
      const formattedData = data.map((e) => ({
        label: e.accountNumber,
        value: e.id,
      }));
      setOfficialAccounts(formattedData);
    });
  }, [dispatch]);

  const submit = async (data, e) => {
    console.log({ data });
    const submitData = {
      depositDate:
        data?.depositDate === undefined
          ? dateFormatter(new Date())
          : dateFormatter(data?.depositDate),
      id,
      isClientBankDeposit,
      bankAccountId: data?.bankAccountId?.value,
    };
    const submitDataClientDeposit = {
      transactionId: deta?.transactionId || deta?.id,
      OfficialBankAccountID: offcialAccounts[0]?.value,
      portfolioAccountId: deta?.portfolioAccountId,
      amount: deta?.amount,
      depositDate:
        data?.depositDate === undefined
          ? dateFormatter(new Date())
          : dateFormatter(data?.depositDate),
    };

    if (onSubmit) {
      onSubmit(submitData, submitDataClientDeposit);
    } else {
      if (isClientBankDeposit || deta.isClientBankDeposit) {
        dispatch(addWithDrawalPayment(submitDataClientDeposit)).then((res) => {
          handleClose();
        });
      }
      if (!isClientBankDeposit || !deta.isClientBankDeposit) {
        dispatch(depositWithDrawalChargeToBank(submitData)).then((res) => {
          handleClose();
        });
      }
    }
  };
  console.log({ deta });
  console.log({ isClientBankDeposit });
  console.log({ bankData });
  // const accountNo = bankData?.map((e) => e.accountNo)[0];
  return (
    <Modal show={show} onHide={handleClose}>
      <Form onSubmit={handleSubmit(submit)}>
        <Modal.Header closeButton>
          <Modal.Title>Bank Deposit</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <div className="row">
            <div className="col-sm-12">
              <Controller
                name={"depositDate"}
                as={React.forwardRef(({ onChange, value, name }, ref) => (
                  <DatePicker
                    name={name}
                    value={date}
                    // defaultValue={new Date()}
                    onChange={(e) => onChange(e)}
                    ref={ref}
                    label="Deposit Date"
                    required
                    disabled={date ? true : false}
                    readOnlyBS={date ? true : false}
                  />
                ))}
                // defaultValue={editData.transactionDate ?? getTodaysDate()}
                control={control}
              />
            </div>
            <div className="col-sm-12">
              <Form.Group>
                <Form.Label>Deposit to Bank</Form.Label>
                <Form.Control
                  size="sm"
                  type="text"
                  value={
                    deta?.portfolioProduct?.bankName || bankData?.length > 0
                      ? bankData?.map((e) => e.bank)?.map((e) => e.bankName)
                      : "Nabil Bank Ltd."
                  }
                  disabled
                />
              </Form.Group>
            </div>

            {accountNumber ? (
              <div className="col-sm-12">
                <Form.Label htmlFor="exampleSelectGender">
                  Account Number <span className="text-danger">*</span>
                </Form.Label>
                <Form.Group>
                  <Controller
                    name={"bankAccountId"}
                    render={({ onChange, ...rest }) => (
                      <CustomSelect
                        name="bankAccountId"
                        className={errors.bankAccountId && "select__error"}
                        onChange={(e) => {
                          onChange(e);
                        }}
                        options={offcialAccounts}
                        // value={accountNumber}
                        defaultValue={[{ label: accountNumber }]}
                        isDisabled={true}

                        // disabled
                      />
                    )}
                    control={control}
                    placeholder={
                      errors.bankAccountId
                        ? "Please Select Account Number"
                        : "Select Account Number"
                    }
                    rules={{ required: true }}
                    // isDisabled={false}
                  />
                  {errors.bankAccountId && (
                    <div className="error-msg">Required</div>
                  )}
                </Form.Group>
              </div>
            ) : bankData?.length > 0 ? (
              <div className="col-sm-12">
                <Form.Group>
                  <Form.Label>Account Number</Form.Label>
                  <Form.Control
                    size="sm"
                    type="text"
                    value={bankData.map((e) => e.accountNo)}
                    disabled
                  />
                </Form.Group>
              </div>
            ) : (
              <div className="col-sm-12">
                <Form.Label htmlFor="exampleSelectGender">
                  Account Number <span className="text-danger">*</span>
                </Form.Label>
                <Form.Group>
                  <Controller
                    name={"bankAccountId"}
                    render={({ onChange, ...rest }) => (
                      <CustomSelect
                        name="bankAccountId"
                        className={errors.bankAccountId && "select__error"}
                        onChange={(e) => {
                          onChange(e);
                        }}
                        options={offcialAccounts}
                        // value={accountNumber}
                      />
                    )}
                    control={control}
                    placeholder={
                      errors.bankAccountId
                        ? "Please Select Account Number"
                        : "Select Account Number"
                    }
                    rules={{ required: true }}
                  />
                  {errors.bankAccountId && (
                    <div className="error-msg">Required</div>
                  )}
                </Form.Group>
              </div>
            )}
          </div>
        </Modal.Body>
        <Modal.Footer>
          {!accountNumber && (
            <button className={`btn btn-primary btn-sm`} type="submit">
              Deposit To Bank
            </button>
          )}
        </Modal.Footer>
      </Form>
    </Modal>
  );
};

export default FormModal;

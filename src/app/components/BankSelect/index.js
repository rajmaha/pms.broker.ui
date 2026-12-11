import React, { useEffect, useMemo } from "react";
import { useDispatch, useSelector } from "react-redux";
import CustomSelect from "app/components/customSelect";
import { Form } from "react-bootstrap";
import { Controller } from "react-hook-form";
import { fetchBankData } from "app/store/data";

const BankSelect = ({
  onChange,
  value,
  reactHookForm,
  control,
  name,
  setValue,
  error,
  defaultValue,
  defaultLabel,
  required,
  label,
  ...props
}) => {
  const dispatch = useDispatch();

  // const defaultValue
  const { banks } = useSelector((state) => state.getData);

  const { bfiBank } = useSelector((state) => state.getBfiBank);

  const bankNbfiMapper = React.useMemo(
    () =>
      bfiBank.reduce((obj, current) => {
        return { ...obj, [current.bankId]: current.id };
      }, {}),
    [bfiBank]
  );

  //Fetch Data from api if not fetched;
  useEffect(() => {
    if (!banks) {
      dispatch(fetchBankData());
    }
  }, [banks, dispatch]);

  //Format Data for select options
  const options = useMemo(() => {
    return banks?.map((e) => {
      return {
        ...e,
        label: e.bankName,
        value: e.id,
        bfiId: bankNbfiMapper[e.id],
        // bfiId:
      };
    });
  }, [bankNbfiMapper, banks]);

  useEffect(() => {
    if (setValue && defaultValue) {
      setValue(
        name,
        options?.find((e) => e.value === defaultValue)
      );
    }
  }, [options, name, setValue, defaultValue]);

  useEffect(() => {
    if (setValue && defaultLabel) {
      setValue(
        name,
        options?.find((e) => e.label === defaultLabel)
      );
    }
  }, [options, name, setValue, defaultLabel]);

  if (reactHookForm) {
    if (!control) throw new Error("Control field is required");

    return (
      <Form.Group>
        <Form.Label htmlFor="exampleSelectGender">
          {label || "Bank"}
          {required ? <span className="text-danger">*</span> : null}
        </Form.Label>
        <Controller
          control={control}
          name={name || "bankId"}
          as={<CustomSelect className={error && "select__error"} />}
          placeholder={
            error ? `Please Select ${label || `Bank`}` : "Select Bank"
          }
          options={options}
          rules={{ required }}
          {...props}
        />
      </Form.Group>
    );
  }
  return (
    <CustomSelect
      className={error && "select__error"}
      options={options}
      onChange={onChange}
      value={options?.find((e) => e.value === value)} //formatting the value as required by react-select based on the value prop provided;
      {...props}
      placeholder={error ? `Please Select ${label || `Bank`}` : "Select Bank"}
      required={required}
      defaultValue={options?.find((e) => e.value === defaultValue)}
    />
  );
};

export default BankSelect;

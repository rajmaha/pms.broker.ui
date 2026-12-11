import React, { useState, useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Controller } from "react-hook-form";
import { Form } from "react-bootstrap";

import { fetchTransactionType } from "app/store/admin/setup/transactionType/transactionTypeActions";

import CustomSelect from "../customSelect";
import MultiSelectProps from "../MultiSelectProps";
const TransactionTypeSelect = (props) => {
  const {
    required,
    error = false,
    name = "chargeTransactionTypeId",
    defaultValue,
    isMulti,
    setValue,
    label = "Transaction Type",
    ...otherProps
  } = props;
  const [transactionTypeOptions, setTransactionTypeOptions] = useState([]);

  const dispatch = useDispatch();

  useEffect(() => {
    fetchTransactionType(dispatch);
  }, [dispatch]);

  const transactionTypes = useSelector((state) => state.getTransactionTypes);

  React.useEffect(() => {
    if (transactionTypes) {
      const new_options = transactionTypes.map((x) => ({
        ...x,
        value: x.id,
        label: x.name,
      }));

      setTransactionTypeOptions(new_options);
    }
  }, [transactionTypes]);

  const defaultValueRef = React.useRef(defaultValue);

  useEffect(() => {
    defaultValueRef.current = defaultValue;
  }, [defaultValue]);
  React.useEffect(() => {
    const defaultValue = defaultValueRef.current;

    if (setValue && defaultValue) {
      if (Array.isArray(defaultValue)) {
        const defaultTransactionType = defaultValue.map((value) =>
          transactionTypeOptions.find((e) => e.value === value)
        );
        setValue(name, defaultTransactionType);
      } else
        setValue(
          name,
          transactionTypeOptions.find((e) => e.value === defaultValue)
        );
    }
  }, [defaultValueRef, name, setValue, transactionTypeOptions]);

  return (
    <Form.Group>
      <Form.Label htmlFor="exampleSelectGender">
        {label} {required && <span className="text-danger">*</span>}
      </Form.Label>
      <Controller
        name={name}
        as={<CustomSelect className={error && "select__error"} />}
        placeholder={
          error ? "Please Select a Transaction Type" : "Select Transaction Type"
        }
        defaultValue={null}
        options={transactionTypeOptions}
        rules={{ required }}
        {...(isMulti && MultiSelectProps)}
        {...otherProps}
        // isMulti
        // hideSelectedOptions={false}
        // closeMenuOnSelect={false}
        // components={{ ValueContainer }}
      />
    </Form.Group>
  );
};

export default TransactionTypeSelect;

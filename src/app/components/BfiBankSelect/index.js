import React, { useEffect, useMemo } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Form } from "react-bootstrap";
import { Controller } from "react-hook-form";

import CustomSelect from "app/components/customSelect";
import { getBfiBank } from "app/store/bfiBank/bfiActions";

const BfiBankSelect = (props) => {
  const {
    required,
    error = false,
    name = "bfiId",
    defaultValue,
    defaultLabel,
    setValue,
    label = "Bfi Bank",
    ...otherProps
  } = props;
  const dispatch = useDispatch();
  const { bfiBank } = useSelector((state) => state.getBfiBank);

  //Fetch Data from api if not fetched;
//Added length of bfibank to dependency array


  useEffect(() => {
    if (!bfiBank.length) dispatch(getBfiBank());
  }, [dispatch, bfiBank.length]);

  //Format Data for select options
  const options = useMemo(
    () =>
      bfiBank.map((e) => {
        return {
          ...e,
          label: e.bank.bankName,
          value: e.id,
        };
      }),
    [bfiBank]
  );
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

  return (
    <Form.Group>
      <Form.Label htmlFor="exampleSelectGender">
        {label} {required && <span className="text-danger">*</span>}
      </Form.Label>
      <Controller
        name={name}
        as={<CustomSelect className={error && "select__error"} />}
        placeholder={error ? "Please Select Bfi bank" : "Select Bfi Bank"}
        defaultValue={null}
        options={options}
        rules={{ required }}
        {...otherProps}
        // isMulti
        // hideSelectedOptions={false}
        // closeMenuOnSelect={false}
        // components={{ ValueContainer }}
      />
    </Form.Group>
  );
};
export default BfiBankSelect;

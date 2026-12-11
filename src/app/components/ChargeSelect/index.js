import React, { useState, useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { performChargeFetchAction } from "app/store/admin/setup/charge/chargeActions";
import { Controller } from "react-hook-form";
import CustomSelect from "../customSelect";
import MultiSelectProps from "../MultiSelectProps";
import { Form } from "react-bootstrap";

const ChargeSelect = (props) => {
  const {
    required,
    error = false,
    name = "chargeId",
    control,
    defaultValue,
    setValue,
    isMulti,
    label = "Charge",
  } = props;
  const [chargeOptions, setChargeOptions] = useState([]);

  const dispatch = useDispatch();

  useEffect(() => {
    performChargeFetchAction(dispatch, { pageSize: 1000, pageNumber: 1 });
  }, [dispatch]);

  const { charges } = useSelector((state) => state.getCharges);

  useEffect(() => {
    const new_options =
      charges?.contents?.map((x) => ({
        value: x.chargeId,
        label: x.chargeName,
        type: x.chargeType,
      })) ?? [];

    setChargeOptions(new_options);
  }, [charges]);

  useEffect(() => {
    if (Array.isArray(defaultValue)) {
      const defaultCharge = defaultValue.map((value) =>
        chargeOptions.find((c) => c.value === value)
      );
      setValue(name ?? "chargeId", defaultCharge);
    }
  }, [chargeOptions, defaultValue, name, setValue]);

  if (!control) throw new Error("Control field is required");

  return (
    <Form.Group>
      <Form.Label htmlFor="exampleSelectGender">
        {label} {required && <span className="text-danger">*</span>}
      </Form.Label>
      <Controller
        name={name}
        as={<CustomSelect className={error && "select__error"} />}
        placeholder={
          error ? "Please Select a Charge Type" : "Select Charge Type"
        }
        defaultValue={
          chargeOptions.find((e) => e.value === defaultValue) ?? null
        }
        options={chargeOptions}
        rules={{ required }}
        control={control}
        {...(isMulti && MultiSelectProps)}
        // isMulti
        // hideSelectedOptions={false}
        // closeMenuOnSelect={false}
        // components={{ ValueContainer }}
      />
    </Form.Group>
  );
};

export default ChargeSelect;

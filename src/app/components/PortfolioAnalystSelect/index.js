import React, { useState, useEffect } from "react";
import CustomSelect from "../customSelect";
import { useDispatch } from "react-redux";

import { Controller } from "react-hook-form";
import { Form } from "react-bootstrap";
import { fetchUserByType, fetchUserById } from "api/userRoles";
import { CONSTANT } from "common/static";
const PortfolioAnalystSelect = (props) => {
  const {
    required,
    error = false,
    name = "analystId",
    control,
    defaultValue,
    helperText,
    label,
    setValue,
    ...otherProps
  } = props;
  const dispatch = useDispatch();
  const [PortfolioAnalystOptions, setPortfolioAnalystOptions] = useState([]);

  useEffect(() => {
    const fetchPortfolioAnalystManager = async () => {
      dispatch(fetchUserById(CONSTANT.PORTFOLIO_ANALYST_ID)).then((res) => {
        const new_options = res?.contents?.map((x) => ({
          value: x.userId,
          label: x.fullName,
        }));
        setPortfolioAnalystOptions(new_options);
      });
    };
    fetchPortfolioAnalystManager();
  }, [dispatch]);

  useEffect(() => {
    if (defaultValue) {
      setValue(
        name,
        PortfolioAnalystOptions.find((e) => e.value === defaultValue)
      );
    }
  }, [defaultValue, name, PortfolioAnalystOptions, setValue]);

  if (!control) throw new Error("Control field is required");

  return (
    <Form.Group>
      <Form.Label htmlFor="exampleSelectGender">
        {label || "Portfolio Analyst"}{" "}
        {required && <span className="text-danger">*</span>}
      </Form.Label>
      <Controller
        name={name}
        as={<CustomSelect className={error && "select__error"} />}
        placeholder={error ? "Please Select Portfolio Analyst" : "Select... "}
        options={PortfolioAnalystOptions}
        rules={{ required }}
        control={control}
        {...otherProps}
      />
      {helperText && (
        <Form.Control.Feedback type="invalid">
          {helperText}
        </Form.Control.Feedback>
      )}
    </Form.Group>
  );
};

export default PortfolioAnalystSelect;

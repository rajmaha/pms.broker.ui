import React, { useState, useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { performPortfolioProductFetchAction } from "app/store/admin/setup/product/productActions";
import { Controller } from "react-hook-form";
import CustomSelect from "../customSelect";
import MultiSelectProps from "../MultiSelectProps";
import { Form } from "react-bootstrap";
const PortfolioAccountDropDown = (props) => {
  const {
    required,
    error = false,
    name = "portfolioProductId",
    defaultValue,
    setValue,
    isMulti,
    onChange: onChangeFromProps,
    helperText,
    ...otherProps
  } = props;
  const [options, setOptions] = useState([]);

  const dispatch = useDispatch();

  const { portfolioProducts } = useSelector((state) => state.getProducts);

  useEffect(() => {
    performPortfolioProductFetchAction(dispatch, {
      pageSize: 500,
      pageNumber: 1,
    });
  }, [dispatch]);

  useEffect(() => {
    const new_options = portfolioProducts?.map((x) => ({
      ...x,
      value: x.id,
      label: x.productName,
    }));
    setOptions(new_options);
  }, [portfolioProducts]);

  React.useEffect(() => {
    if (setValue && defaultValue) {
      if (Array.isArray(defaultValue)) {
        const defaultTransactionType = defaultValue.map((value) =>
          options.find((e) => e.value === value)
        );
        setValue(name, defaultTransactionType);
      } else {
        const defaultTransactionType = options.find(
          (e) => e.value === defaultValue
        );
        setValue(name, defaultTransactionType);
      }
    }
  }, [defaultValue, name, options, setValue]);
  //TODO loading

  return (
    <>
      <Controller
        name={name}
        render={({ onChange, name, ...rest }) => (
          <CustomSelect
            name={name}
            className={error && "select__error"}
            onChange={(e) => {
              onChangeFromProps && onChangeFromProps(e);
              onChange(e);
            }}
            options={options}
            {...(isMulti && MultiSelectProps)}
            {...rest}
            {...otherProps}
          />
        )}
        placeholder={error ? "Please Select a Product" : "Select Product"}
        rules={{ required }}
        {...otherProps}
      />
      {helperText && (
        <Form.Control.Feedback type="invalid">
          {helperText}
        </Form.Control.Feedback>
      )}
    </>
  );
};

export default PortfolioAccountDropDown;

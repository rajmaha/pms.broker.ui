import React, { useState, useEffect } from "react";
import CustomSelect from "../customSelect";
import { useDispatch } from "react-redux";
import { Controller } from "react-hook-form";
import { Form } from "react-bootstrap";
import { fetchClients } from "api/client";
import { sortOptionByLabel } from "app/utils";
const ClientNameSelect = (props) => {
  const {
    required,
    error = false,
    name = "brokerName",
    subLabel = "contactNumber",
    defaultValue,
    defaultName,
    setValue,
    helperText,
    onChange: onChangeFromProps,
    ...otherProps
  } = props;
  const dispatch = useDispatch();
  const [clientOptions, setClientOptions] = useState();
  const [data, setData] = useState();
  const dataFormatter = (data) =>
    data?.map((e) => {
      return {
        ...e,
        value: e.brokerId,
        label: e.brokerName,
        // accountNumber: e.clientId,
      };
    });

  useEffect(() => {
    dispatch(fetchClients()).then((res) => {
      const new_options = res.map((x) => ({
        ...x,
        value: x.clientId,
        label: x.clientName + (x[subLabel] ? " (" + x[subLabel] + ")" : " "),
      }));

      setClientOptions(new_options);
    });
  }, [dispatch, subLabel]);

  useEffect(() => {
    if (setValue && defaultValue)
      if (defaultName) {
        const temp = clientOptions?.find(
          (e) => e[defaultName] === defaultValue
        );
        setValue(name, temp);
      } else {
        const temp = clientOptions?.find((e) => e.value === defaultValue);
        setValue(name, temp);
      }
  }, [clientOptions, defaultValue, defaultName, name, setValue]);

  const promiseOptions = (inputValue) => {
    // debugger;
    const islengthMultipleOfThree = !(inputValue.length % 1);

    if (inputValue.length === 1 || islengthMultipleOfThree) {
      return new Promise((resolve) => {
        dispatch(fetchClients({ name: inputValue })).then((res) => {
          setData(sortOptionByLabel(dataFormatter(res)));
          resolve(sortOptionByLabel(dataFormatter(res)));
        });
      });
    }

    return new Promise((resolve) => {
      // debugger;
      resolve(
        data?.filter((e) => {
          const regex = new RegExp(inputValue, "gi");
          return regex.test(e.name) || regex.test(e.stockSymbol);
        })
      );
    });
  };

  return (
    <>
      <Controller
        name={name}
        render={({ onChange, ...rest }) => (
          <CustomSelect
            async
            name={name}
            className={error && "select__error"}
            onChange={(e) => {
              onChangeFromProps && onChangeFromProps(e);
              onChange(e);
            }}
            loadOptions={promiseOptions}
            {...rest}
            {...otherProps}
          />
        )}
        placeholder={error ? "Please Select Client" : "Select Client"}
        defaultValue={
          clientOptions?.find((e) => e.value === defaultValue) ?? null
        } //formatting the value as required by react-select based on the value prop provided;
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

export default ClientNameSelect;

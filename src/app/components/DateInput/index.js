//**********caveats*************
// There are several known issues with this component. So please consider studying other successfull implementations within the project
// 1. The value of nepali calendar can't be cleared. Though a workaround has been implemented by changing the color of text to emulate date clearance. However The value can be cleared.
// 2. You need to pass in value and an onChange prop to change that value. The component is a controlled component.
// 3. The Default value is set immediately after the component mounts by calling the onChange props. The default value is always Todays Date
// 4. If you don't want a default Value pass in noDefault props
// 5. To empty the value you need to pass in the value as an empty string "" // This limitation can be removed (TODO)

import React, { useState, useEffect } from "react";
import { Form } from "react-bootstrap";
import DatePicker from "react-datepicker";
import { NepaliDatePicker } from "nepali-datepicker-reactjs";
import { BSToAD, ADToBS } from "bikram-sambat-js";
import "./index.scss";
import getTodaysDate from "./getTodaysDate";
import PropTypes from "prop-types";
import { dateFormatter } from "app/utils";

//Regardless of calendar type chosen the returned date string is always in AD format
const DateInput = React.forwardRef((props, ref) => {
  const {
    label,
    value,
    name,
    noDefault,
    placeholder,
    onChange,
    required = false,
    className,
    error = false,
    errorMsg,
    wrapperClassName,
    wrapperStyle = {},
    labelClassName,
    defaultValue,
    labelStyle = {},
    ...otherProps
  } = props;
  const today = getTodaysDate();
  const [dateType, setDateType] = useState("AD");
  const [dateValue, setDateValue] = useState(today);

  let placeholderText = "YYYY-MM-DD";
  if (noDefault) {
    if (!placeholder) {
      placeholderText = "YYYY-MM-DD";
    } else {
      placeholderText = placeholder;
    }
  }
  //Sending the default Value to parent component if value isn't present
  useEffect(() => {
    if (!noDefault) {
      if (!value)
        value ??
          (onChange &&
            onChange({
              currentTarget: { name, value: today },
              value: today,
            }));
      if (defaultValue) {
        onChange &&
          onChange({
            currentTarget: { name, value: defaultValue },
            value: defaultValue,
          });
      }
    }
    //eslint-disable-next-line
  }, []);

  //had to do this... if anything better please edit :p
  //if value in the picker component is set as value || today then when cleared instead of showing blank it rather defaults back to today

  useEffect(() => {
    if (value) {
      setDateValue(dateFormatter(value));
    } else {
      setDateValue("");
    }
  }, [value]);

  useEffect(() => {
    if (defaultValue) {
      setDateValue(dateFormatter(defaultValue));
    }
  }, [defaultValue]);

  const isAd = dateType === "AD";
  const labelClass = labelClassName
    ? `d-flex justify-content-between ${labelClassName ?? ""}`
    : "d-flex justify-content-between";
  const wrapperClass = wrapperClassName ? `h-100 ${wrapperClassName}` : "h-100";
  return (
    <Form.Group className={wrapperClass} style={{ ...wrapperStyle }}>
      <Form.Label className={labelClass} style={{ ...labelStyle }}>
        <label className="m-0 mr-2">
          {label || "Date"}
          {required && <span className="text-danger">*</span>}
        </label>
        <div className="d-flex">
          <label className="m-0 mr-2 pointer">
            <input
              type="radio"
              className="mr-1"
              checked={!isAd}
              value={!isAd}
              onChange={() => setDateType("BS")}
            />
            BS
          </label>
          <label className=" pointer m-0">
            <input
              type="radio"
              className="mr-1"
              checked={isAd}
              value={isAd}
              onChange={() => setDateType("AD")}
            />
            AD
          </label>
        </div>
      </Form.Label>

      {isAd ? (
        <DatePicker
          wrapperClassName="form-control-sm p-0 w-100"
          className={`form-control form-control-sm ${className} ${
            error ? "is-invalid" : ""
          }`}
          peekNextMonth
          showMonthDropdown
          showYearDropdown
          dropdownMode="select"
          dateFormat="yyyy-mm-dd"
          placeholderText={placeholderText}
          value={dateValue}
          required={required}
          selected={new Date(dateValue || today)}
          onChange={(date) => {
            onChange &&
              onChange(
                date ? adOutputFormatter(date, name) : sendEmptyData(name)
              );
          }}
          {...otherProps}
          isClearable={!error}
        />
      ) : (
        <div className="nepali__date__picker__container">
          <NepaliDatePicker
            inputClassName={`form-control form-control-sm ${
              value === "" || value === undefined ? "text-secondary" : ""
            } ${className} ${error ? "is-invalid" : ""}`}
            className=""
            required={required}
            value={dateValue ? ADToBS(dateValue) : ""}
            onChange={(date) => {
              onChange &&
                onChange(
                  date ? bsOutputFormatter(date, name) : sendEmptyData(name)
                );
            }}
            options={{ valueLocale: "en" }}
            placeholder={placeholderText}
            {...otherProps}
          />
          {!error && (
            <button
              className="nepali__date__picker__input__button"
              onClick={(e) => {
                e.preventDefault();
                onChange("");
              }}
            ></button>
          )}
        </div>
      )}
      {error && errorMsg && <div className="error-msg">{errorMsg}</div>}
    </Form.Group>
  );
});

DateInput.propTypes = {
  name: PropTypes.string,
  value: PropTypes.string.isRequired,
  label: PropTypes.string,
  noDefault: PropTypes.bool,
  placeholder: PropTypes.string,
  onChange: PropTypes.func,
  required: PropTypes.bool,
  className: PropTypes.string,
  error: PropTypes.bool,
  errorMsg: PropTypes.string,
  wrapperClassName: PropTypes.string,
  wrapperStyle: PropTypes.object,
  labelClassName: PropTypes.string,
  labelStyle: PropTypes.object,
};

/**
 * @param {dateString} date - Ad Date String Obtained from the DatePicker
 * @param {string} name - The name props passed along the component
 * @return {object} {currentTarget:{name,value},value} - like the return event value of HTML
 */
function adOutputFormatter(date, name) {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, 0);
  const day = String(date.getDate()).padStart(2, 0);

  const value = `${year}-${month}-${day}`;
  //Returned like this because most date components are already using e.currentTarget to get the Data
  return { currentTarget: { value, name }, value };
}

/**
 * @returns {object} returns empty value
 */
function sendEmptyData(name) {
  return { currentTarget: { name, value: "" }, value: "" };
}
/**
 *
 * @param {dateString} date - BS Date String Obtained from the DatePicker
 * @param {string} name - The name props passed along the component
 * @return {object} {currentTarget:{name,value},value} - like the return event value of HTML
 */
function bsOutputFormatter(date, name) {
  const value = BSToAD(date);

  //Returned like this because most date components are already using e.currentTarget to get the Data
  return { currentTarget: { value, name }, value };
}

export default DateInput;

import FormInput from "app/components/FormInput";
import { ADToBS } from "bikram-sambat-js";
import * as React from "react";
import { Form } from "react-bootstrap";

const DateSwitch = React.forwardRef((props, ref) => {
  const {
    register,
    value,
    label,
    labelStyle,
    typeChange,
    wrapperClassName,
    wrapperStyle = {},
    labelClassName,
    required,
    getDateType,
    ...rest
  } = props;

  const [dateType, setDateType] = React.useState(typeChange || "AD");
  const isAd = dateType === "AD";

  React.useEffect(() => {
    setDateType(typeChange);
  }, [typeChange]);

  const labelClass = labelClassName
    ? `d-flex justify-content-between align-items-center ${
        labelClassName ?? ""
      }`
    : "d-flex justify-content-between align-items-center ";
  const wrapperClass = wrapperClassName ? `h-100 ${wrapperClassName}` : "h-100";
  return (
    <Form.Group className={wrapperClass} ref={ref} style={{ ...wrapperStyle }}>
      <Form.Label className={labelClass} style={{ ...labelStyle }}>
        <label className="m-0 mr-2">
          {label || "Date"}
          {required && <span className="text-danger">*</span>}
        </label>
        <div className="d-flex">
          <label className="m-0 mr-2 pointer" style={{ fontSize: "0.8rem" }}>
            <input
              type="radio"
              className="mr-1"
              style={{ fontSize: "0.8rem" }}
              checked={!isAd}
              value={!isAd}
              onChange={() => {
                setDateType("BS");
                getDateType && getDateType("BS");
              }}
            />
            BS
          </label>
          <label className=" pointer m-0" style={{ fontSize: "0.8rem" }}>
            <input
              type="radio"
              className="mr-1"
              checked={isAd}
              value={isAd}
              onChange={() => {
                setDateType("AD");
                getDateType && getDateType("AD");
              }}
            />
            AD
          </label>
        </div>
      </Form.Label>
      {isAd ? (
        <FormInput
          // ref={ref}
          register={register}
          name="expiryDate"
          type="text"
          value={value?.split("T")[0]}
          required
          {...rest}
        />
      ) : (
        <FormInput
          // ref={ref}
          register={register}
          name="expiryDate"
          type="text"
          value={ADToBS(value)}
          required
          {...rest}
        />
      )}
    </Form.Group>
  );
});

export default DateSwitch;

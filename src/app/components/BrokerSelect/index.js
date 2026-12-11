import React, { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { performBrokerFetchAction } from "app/store/admin/setup/broker/brokerActions";
import { Form } from "react-bootstrap";
import CustomSelect from "../customSelect";
import { Controller } from "react-hook-form";

const BrokerSelect = (props) => {
  const {
    onChange,
    value,
    defaultValue,
    defaultName,
    name = "brokerId",
    label = "Brokers",
    required = false,
    reactHookForm = false,
    error = false,
    className,
    setValue,
    ...otherProps
  } = props;
  const { fullName, brokerId } = useSelector((state) => state.getAuth.profile);
  const { brokers } = useSelector((state) => state.getBrokers);

  const dispatch = useDispatch();
  useEffect(() => {
    // if Data isn't already fetched
    if (!Object.values(brokers).length)
      dispatch(performBrokerFetchAction({ pageNumber: 1, pageSize: 500 }));
  }, [brokers, dispatch]);

  // if (!brokers.length) return <div>Brokers Loading...</div>;

  const defaultValueRef = React.useRef(defaultValue);

  const formattedOptions = brokers?.map((e) => {
    return {
      label: `${e.brokerName} (${e.brokerNo})`,
      value: e.brokerId,
      brokerNo: e.brokerNo,
    };
  });
  useEffect(() => {
    defaultValueRef.current = defaultValue;
  }, [defaultValue]);
  React.useEffect(() => {
    const defaultValue = defaultValueRef.current;
    if (setValue && defaultValue) {
      setValue(
        name,
        //eslint-disable-next-line
        formattedOptions.find((e) => e[defaultName ?? "value"] == defaultValue)
      );
    }
  }, [defaultValueRef, name, setValue, formattedOptions, defaultName]);
  const getBroker = brokers.find((el) => el.brokerId === brokerId);
  const brokerName = getBroker?.brokerName;
  //If reactHookForm value is set then display BrokerSelect suitable for react-hook-form
  if (reactHookForm) {
    if (formattedOptions)
      return (
        <>
          {brokerId && (
            <Form.Group>
              <Form.Label htmlFor="exampleSelectGender">
                {label || "Brokers"}{" "}
                {required && <span className="text-danger">*</span>}
              </Form.Label>
              <Controller
                name={name || "brokerId"}
                as={<CustomSelect className={className && "select__error"} />}
                placeholder={error ? "Please Select Broker  " : "Select Broker"}
                defaultValue={{ label: brokerName }}
                isDisabled
                options={formattedOptions}
                rules={{ required }}
                {...otherProps}
              />
            </Form.Group>
          )}

          {!brokerId && (
            <Form.Group>
              <Form.Label htmlFor="exampleSelectGender">
                {label || "Brokers"}{" "}
                {required && <span className="text-danger">*</span>}
              </Form.Label>
              <Controller
                name={name || "brokerId"}
                as={<CustomSelect className={className && "select__error"} />}
                placeholder={error ? "Please Select Broker  " : "Select Broker"}
                defaultValue={
                  formattedOptions?.find(
                    (e) => +e.brokerNo === +defaultValue
                  ) ?? null
                }
                options={formattedOptions}
                rules={{ required }}
                {...otherProps}
              />
            </Form.Group>
          )}
        </>
      );
  }
  return (
    <div>
      <Form.Group>
        <label htmlFor="exampleInputUsername1">
          {label} {required && <span className="text-danger">*</span>}
        </label>
        <select
          className={className || "form-control"}
          name={name || "brokerId"}
          value={value}
          onChange={onChange}
          required={required}
          {...otherProps}
        >
          <option value={null}>Select Broker</option>
          {brokers.map((e) => (
            <option value={e.brokerId} key={e.brokerId}>
              {e.brokerName} ({e.brokerNo})
            </option>
          ))}
        </select>
      </Form.Group>
    </div>
  );
};

export default BrokerSelect;

import React from "react";
import { Form, Badge } from "react-bootstrap";

import {
  buyPriceTypeOptions,
  orderTypeOptions,
  sellPriceTypeOptions,
} from "common/selectOptions";

const Select = ({ value, onChange, options = [] }) => {
  const selectOptions = [...options];
  return (
    <select
      defaultValue={""}
      onChange={(e) => {
        onChange(selectOptions[e.currentTarget.value]);
      }}
    >
      {selectOptions.map((e, i) => (
        <option value={i} name={e.label} key={e.value}>
          {e.label}
        </option>
      ))}
    </select>
  );
};

const StatusBadge = ({ status }) => {
  const { variant, label } = (() => {
    if (status === 1) {
      return { variant: "warning", label: "Review Pending" };
    }
    if (status === 2) {
      return { variant: "danger", label: "Rejected" };
    }
    if (status === 3) {
      return { variant: "primary", label: "Approved" };
    }
    if (status === 4) {
      return { variant: "primary", label: "Ordered" };
    }
  })();
  return <Badge variant={variant}>{label}</Badge>;
};

const PriceTypeSelect = ({ onChange, direction, value, defaultValue }) => {
  const options = direction === 1 ? sellPriceTypeOptions : buyPriceTypeOptions;
  return (
    <select
      value={value ?? defaultValue}
      defaultValue={defaultValue}
      onChange={(evt) => {
        const data = options.find((e) => +e.value === +evt.currentTarget.value);
        onChange(data);
      }}
    >
      {options
        .sort((a, b) => b.label.localeCompare(a.label))
        .map((e, i) => (
          <option value={e.value} name={e.label} key={e.value}>
            {e.label}
          </option>
        ))}
    </select>
  );
};
const OrderTypeSelect = ({ onChange, value, defaultValue, disabled }) => {
  return (
    <select
      value={value ?? defaultValue}
      defaultValue={defaultValue}
      disabled={disabled}
      onChange={(evt) => {
        const data = orderTypeOptions.find(
          (e) => +e.value === +evt.currentTarget.value
        );
        onChange(data);
      }}
    >
      {orderTypeOptions.map((e, i) => (
        <option value={e.value} name={e.label} key={e.value}>
          {e.label}
        </option>
      ))}
      {/* {orderTypeOptions.label} */}
    </select>
  );
};

const EditableRender = React.forwardRef((props, ref) => {
  const {
    onChange,
    value,
    placeholder = "Amount",
    onContextMenu,
    helperText,
    error,
    ...otherProps
  } = props || {};
  return (
    <Form.Group>
      <Form.Control
        type="text"
        ref={ref}
        placeholder={placeholder}
        value={value}
        onChange={(e) => onChange(e.currentTarget.value)}
        size="xs"
        onContextMenu={(e) => {
          e.preventDefault();
          onContextMenu && onContextMenu();
        }}
        {...otherProps}
      />
      {helperText && error && (
        <div className={`${error ? "error-msg" : ""}`}>{helperText}</div>
      )}
    </Form.Group>
  );
});

export {
  StatusBadge,
  EditableRender,
  PriceTypeSelect,
  OrderTypeSelect,
  Select,
};

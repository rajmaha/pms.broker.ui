import React from "react";
import PropTypes from "prop-types";
import { default as ReactSelect } from "react-select";

const MySelect = (props) => {
  const customStyles = {
    option: (provided, state) => ({
      ...provided,
      fontSize: 12,
      textAlign: "left",
    }),
    singleValue: (provided, state) => ({
      ...provided,
      fontSize: 12,
    }),
    placeholder: (provided, state) => ({
      ...provided,
      fontSize: 12,
    }),
    control: (provided, state) => ({
      ...provided,
      padding: "2px",
      border: `1px solid ${props.error ? "#f11c1c" : "#b3b3b3"}`,
    }),
    menu: (provided, state) => ({
      ...provided,
      zIndex: 2,
    }),
    container: (provided, state) => ({
      ...provided,
      maxHeight: 4200,
    }),
  };
  if (props.allowSelectAll) {
    return (
      <ReactSelect
        {...props}
        styles={customStyles}
        options={[props.allOption, ...props.options]}
        onChange={(selected, event) => {
          if (selected !== null && selected.length > 0) {
            if (selected[selected.length - 1].value === props.allOption.value) {
              return props.onChange([props.allOption, ...props.options]);
            }
            let result = [];
            if (selected.length === props.options.length) {
              if (selected.includes(props.allOption)) {
                result = selected.filter(
                  (option) => option.value !== props.allOption.value
                );
              } else if (event.action === "select-option") {
                result = [props.allOption, ...props.options];
              }
              return props.onChange(result);
            }
          }

          return props.onChange(selected);
        }}
      />
    );
  }

  return <ReactSelect {...props} />;
};

MySelect.propTypes = {
  options: PropTypes.array,
  value: PropTypes.any,
  onChange: PropTypes.func,
  allowSelectAll: PropTypes.bool,
  allOption: PropTypes.shape({
    label: PropTypes.string,
    value: PropTypes.string,
  }),
};

MySelect.defaultProps = {
  allOption: {
    label: "Select all",
    value: "*",
  },
};

export default MySelect;

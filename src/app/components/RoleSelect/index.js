import React, { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { performRoleFetchAction } from "app/store/admin/setup/role/roleActions";
import { Controller } from "react-hook-form";
import CustomSelect from "../customSelect";

const PortfolioAccountDropDown = (props) => {
  const {
    required,
    error = false,
    name = "roleId",
    control,
    defaultData,
    setValue,
    defaultValue,
    onChanged,
    ...rest
  } = props;
  let initialValue = {};

  const dispatch = useDispatch();
  const { roles } = useSelector((state) => state.getRoles);
  React.useEffect(() => {
    //If the value isn't already fetched and populated
    if (!roles.length)
      performRoleFetchAction(dispatch, { pageSize: 1000, pageNumber: 1 });
  }, [roles, dispatch]);

  useEffect(() => {
    if (roles.length && defaultValue) setValue("roleId", initialValue);
    //eslint-disable-next-line
  }, [roles, setValue]);

  if (!control) throw new Error("Control field is required");

  const options = roles.map((e) => {
    return {
      value: e.id,
      label: e.name,
    };
  });

  // Added another prop for condition check
  if (defaultValue && defaultData) {
    initialValue = options.find((e) => e.label === defaultValue);
  } else if (defaultValue) {
    initialValue = options[0];
  }
  return (
    <>
      {onChanged ? (
        <Controller
          name={name}
          render={({ onChange }) => (
            <CustomSelect
              className={error && "select__error"}
              defaultValue={defaultValue ? initialValue : null}
              onChange={(e) => onChanged && onChanged(e)}
              options={options}
              {...rest}
            />
          )}
          placeholder={error ? "Please Select Role" : "Select Role"}
          defaultValue={defaultValue ? initialValue : null}
          options={options}
          rules={{ required }}
          control={control}
          {...rest}
        />
      ) : (
        <Controller
          name={name}
          as={
            <CustomSelect
              className={error && "select__error"}
              defaultValue={defaultValue ? initialValue : null}
            />
          }
          placeholder={error ? "Please Select Role" : "Select Role"}
          defaultValue={defaultValue ? initialValue : null}
          options={options}
          rules={{ required }}
          control={control}
        />
      )}
    </>
  );
};

export default PortfolioAccountDropDown;

import React, { useState, useEffect } from "react";
import CustomSelect from "../customSelect";
import { useDispatch } from "react-redux";

import { Controller } from "react-hook-form";
import { Form } from "react-bootstrap";
import { CONSTANT } from "common/static";
import { fetchUserByType, fetchUserById } from "api/userRoles";
const ResourceManagerSelect = (props) => {
  const {
    required,
    error = false,
    name = "resourceManagerId",
    control,
    defaultValue,
    helperText,
    label,
    setValue,
    ...otherProps
  } = props;
  const dispatch = useDispatch();
  const [resourceManagerOptions, setResourceManagerOptions] = useState([]);

  useEffect(() => {
    const fetchResourceManager = async () => {
      // dispatch(fetchUserByType("resource manager")).then((res) => {
      dispatch(fetchUserById(CONSTANT.RESOURCE_MANAGER_ID)).then((res) => {
        const new_options = res?.contents?.map((x) => ({
          value: x.userId,
          label: x.fullName,
        }));
        setResourceManagerOptions(new_options);
      });
    };
    fetchResourceManager();
  }, [dispatch]);

  useEffect(() => {
    if (defaultValue) {
      setValue(
        name,
        resourceManagerOptions.find((e) => e.value === defaultValue)
      );
    }
  }, [defaultValue, name, resourceManagerOptions, setValue]);

  if (!control) throw new Error("Control field is required");

  return (
    <Form.Group>
      <Form.Label htmlFor="exampleSelectGender">
        {label || "RM"} {required && <span className="text-danger">*</span>}
      </Form.Label>
      <Controller
        name={name}
        as={<CustomSelect className={error && "select__error"} />}
        placeholder={
          error ? "Please Select Relationship Manager" : "Select... "
        }
        options={resourceManagerOptions}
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

export default ResourceManagerSelect;

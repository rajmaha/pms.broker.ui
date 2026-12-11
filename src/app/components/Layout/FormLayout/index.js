import React from "react";
import { Form } from "react-bootstrap";
import FormInput from "app/components/FormInput";
import CustomSelect from "app/components/customSelect";
import DateInput from "app/components/DateInput";
import DatePicker from "app/components/DatePicker";
import { Controller } from "react-hook-form";
import OptionedSelectForm from "./OptionedSelectForm";

// {label,name,type,render}
const FormLayout = ({ data, useFormProps }) => {
  const { register, control, watch, setValue, errors } = useFormProps;

  // const className = (type) =>
  //   type === "radio"
  //     ? `col-lg-12 col-md-12 col-sm-12 mt-4`
  //     : `col-lg-3 col-md-4 col-sm-12 mt-4`;
  return (
    <>
      {Object.values(data).map((row, i) => {
        return (
          <div className="row" key={i}>
            {row.map(({ render, ...e }) => {
              if (render === false) return null;

              return (
                <div className="col-lg-3 col-md-4 col-sm-3 mb-2" key={e.name}>
                  <SelectiveRenderer
                    data={e}
                    register={register}
                    control={control}
                    watch={watch}
                    errors={errors}
                    setValue={setValue}
                  />
                </div>
              );
            })}
          </div>
        );
      })}
    </>
  );
};

function SelectiveRenderer({
  data: dataProps,
  register,
  control,
  watch,
  setValue,
}) {
  const data = { ...dataProps };
  if (!data.type && data.options) data.type = "select";
  switch (data.type) {
    case "select":
      return (
        <Form.Group>
          <Form.Label htmlFor="exampleSelectGender">
            {data.label || "Select"}
          </Form.Label>
          <Controller
            name={data.name}
            as={<CustomSelect />}
            defaultValue={data.defaultValue || null}
            options={data.options}
            control={control}
            {...data}
            rules={{ required: data.required ?? false }}
          />
        </Form.Group>
      );

    case "date":
      return (
        <Controller
          name={data.name}
          as={React.forwardRef(({ onChange, value, name }, ref) => (
            <DatePicker
              name={name}
              value={value}
              onChange={(e) => onChange(e)}
              ref={ref}
              label={data.label}
              required={data.required ?? false}
            />
          ))}
          {...data}
          rules={{ required: data.required ?? false }}
          control={control}
        />
      );
    case "component":
      return (
        <OptionedSelectForm
          name={data.name}
          componentName={data.componentName}
          register={register}
          label={data.label}
          control={control}
          key={data.name}
          defaultValue={data.defaultValue}
          {...data}
        />
      );

    default:
      return (
        <FormInput
          register={register}
          name={data.name}
          label={data.label}
          watch={watch}
          setValue={setValue}
          {...data}
        />
      );
  }
}

export default FormLayout;

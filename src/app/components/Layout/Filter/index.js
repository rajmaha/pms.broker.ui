import React from "react";
import { Form } from "react-bootstrap";
import { useForm, Controller } from "react-hook-form";
import PropTypes from "prop-types";

import FormInput from "app/components/FormInput";
import CustomSelect from "app/components/customSelect";
import { formatDate } from "app/utils";
import DatePicker from "app/components/DatePicker";
import RangePicker from "app/components/DateRangePicker";

import CustomOptionedSelect, { componentNames } from "./CustomOptionedSelect";
import PeriodPicker from "app/components/PeriodPicker";

const FilterButtons = ({ handleClear }) => {
  return (
    <>
      <button type="submit" className="btn btn-primary btn-sm mr-2">
        Search
      </button>

      <button
        type="reset"
        className="btn btn-secondary btn-sm mr-2"
        onClick={handleClear}
      >
        Clear
      </button>
    </>
  );
};
const FilterLayout = ({
  data,
  onSubmit,
  onClear,
  onChangeSelect,
  onChange = () => {},
  onDownload = false,
}) => {
  const {
    register,
    control,
    handleSubmit,
    setValue,
    reset,
    setError,
    clearErrors,
  } = useForm();

  const [dateRange, setDateRange] = React.useState({});
  const [period, setPeriod] = React.useState({});
  const [dateType, setDateType] = React.useState("AD");

  const handleClear = (e) => {
    let _resetAll = {};
    data.forEach((e) => {
      _resetAll = { ..._resetAll, [e.name]: null };
    });
    reset(_resetAll);

    setDateRange({});
    setPeriod({});
    onClear && onClear(e);
  };

  //This function has a lot of mutation. Please be aware before editing
  const handleFilterSubmit = ({ ...filterData }) => {
    //Only send the value for each data field
    data.forEach(({ name, multiName, type }) => {
      //Select component returns {label and value} both as object so clipping out only value
      if (type === "select") {
        filterData[name] = filterData[name]?.value;
      } else if (multiName) {
        //initially only used for clientName select
        if (Array.isArray(multiName)) {
          let _temp = {};
          multiName.forEach((e) => {
            _temp[e] = filterData[name][e];
          });
          filterData = { ...filterData, ..._temp };
        }
      } else if (filterData[name]?.constructor?.name === "Object") {
        filterData[name] = filterData[name]?.value || filterData[name];
      }
    });
    onSubmit && onSubmit({ ...filterData, ...dateRange, ...period });
  };

  /*
  Make use of this function if you have to download excel file according to Filter data
  all you have to do is pass a function with 
        PropsName --> onDownload
        PropsName must be a callback and its parameter receives filterData from here
  that makes request to the se
*/
  //This function has a lot of mutation. Please be aware before editing
  const handleExcelDownload = ({ ...filterData }) => {
    //Only send the value for each data field
    data.forEach(({ name, multiName, type }) => {
      //Select component returns {label and value} both as object so clipping out only value
      if (type === "select") {
        filterData[name] = filterData[name]?.value;
      } else if (multiName) {
        //initially only used for clientName select
        if (Array.isArray(multiName)) {
          let _temp = {};
          multiName.forEach((e) => {
            _temp[e] = filterData[name][e];
          });
          filterData = { ...filterData, ..._temp };
        }
      } else if (filterData[name]?.constructor?.name === "Object") {
        filterData[name] = filterData[name]?.value || filterData[name];
      }
    });
    onDownload && onDownload({ ...filterData, ...dateRange, ...period });
  };
  // --------------------------------------------------------------------------

  return (
    <Form className="mt-2 w-100" onSubmit={handleSubmit(handleFilterSubmit)}>
      {data.length <= 3 ? (
        <div className="row align-items-center">
          {data.map((e) => (
            <div className={`col-lg-3 col-md-6 col-sm-12`} key={e.name}>
              <SelectiveRenderer
                data={e}
                setDateType={setDateType}
                dateType={dateType}
                register={register}
                control={control}
                setValue={setValue}
                setError={setError}
                clearErrors={clearErrors}
                onChangeSelect={(e) => {
                  onChangeSelect && onChangeSelect({ e, name: e.name });
                }}
                setRange={(range) => {
                  setDateRange({ ...dateRange, ...range });
                }}
                rangeValue={dateRange}
                periodValue={period}
                setPeriod={(selectedPeriod) =>
                  setPeriod({ ...period, ...selectedPeriod })
                }
              />
            </div>
          ))}
          <div className="col mt-3">
            <FilterButtons handleClear={handleClear} />
          </div>
        </div>
      ) : (
        <>
          <div className="row align-items-center">
            {data.map((e) => (
              <div className={`col-lg-3 col-md-6 col-sm-12`} key={e.name}>
                <SelectiveRenderer
                  setDateType={setDateType}
                  dateType={dateType}
                  data={e}
                  register={register}
                  control={control}
                  setValue={setValue}
                  setError={setError}
                  clearErrors={clearErrors}
                  onChangeSelect={(e) => onChangeSelect && onChangeSelect(e)}
                  setRange={(range) => {
                    setDateRange({ ...dateRange, ...range });
                  }}
                  rangeValue={dateRange}
                  onChange={onChange}
                  periodValue={period}
                  setPeriod={(selectedPeriod) =>
                    setPeriod({ ...period, ...selectedPeriod })
                  }
                />
              </div>
            ))}
          </div>

          <div className="row justify-content-end">
            <div className="text-right">
              <FilterButtons handleClear={handleClear} />
              {/* --------------------- Excel Download button Rendering here */}
              {onDownload && (
                <>
                  <br />
                  <br />
                  <label
                    className="btn btn-primary btn-sm font-weight-bold m-0 float-right"
                    htmlFor="file-upload"
                    onClick={handleSubmit(handleExcelDownload)}
                  >
                    <i className="mdi mdi-file-excel"></i>
                    export excel
                  </label>
                </>
              )}
            </div>
          </div>
        </>
      )}
    </Form>
  );
};

function SelectiveRenderer({
  data,
  register,
  control,
  setValue,
  setPeriod,
  rangeValue,
  periodValue,
  dateType,
  setDateType,
  setRange,
  setError,
  clearErrors,
  onChangeSelect,
  onChange,
}) {
  const { name, label, onChange: onChangeFromProps, ...rest } = data;

  switch (data.type) {
    case "select":
      return (
        <Form.Group>
          <Form.Label htmlFor="exampleSelectGender">
            {label || "Select"}
          </Form.Label>
          <Controller
            render={({ onChange, ...rest }) => (
              <CustomSelect
                name={name}
                onChange={(e) => {
                  onChangeFromProps && onChangeFromProps(e);
                  onChange(e);
                  onChangeSelect && onChangeSelect({ val: e, name: data.name });
                }}
                options={data.options}
                {...rest}
              />
            )}
            name={name}
            defaultValue={data.defaultValue || null}
            options={data.options}
            control={control}
            {...rest}
          />
        </Form.Group>
      );

    case "date":
      return (
        <Controller
          name={name}
          as={React.forwardRef(({ onChange, value, name }, ref) => {
            return (
              <DatePicker
                name={name}
                value={value}
                typeChange={dateType}
                getDateType={setDateType}
                onChange={(e) => {
                  onChangeSelect({ val: formatDate(e), name });
                  onChange(formatDate(e));
                }}
                label={label}
                {...rest}
                ref={ref}
              />
            );
          })}
          defaultValue={
            data.showDefaultValue ? data?.defaultValue || new Date() : null
          }
          control={control}
        />
      );
    case "component":
      return (
        <CustomOptionedSelect
          name={name}
          componentName={data.componentName}
          register={register}
          label={label}
          control={control}
          key={name}
          defaultValue={data.defaultValue}
          {...rest}
        />
      );
    case "dateRange":
      return (
        <RangePicker
          //default  Value
          from={rangeValue[name?.from ?? "from"]}
          to={rangeValue[name?.to ?? "to"]}
          onChange={(date) => {
            setRange({
              [name?.from ?? "from"]: date.from,
              [name?.to ?? "to"]: date.to || date.from,
            });
          }}
          label={label}
          {...rest}
          // peekNext
        />
      );
    case "periodPicker":
      return (
        <Form.Group>
          <Form.Label htmlFor="exampleSelectGender">
            {label || "Period"}
          </Form.Label>
          <div className="row">
            <PeriodPicker
              onChange={(data) => {
                const selectedPeriod = {
                  [name?.periodType ?? "periodType"]: data.period,
                  [name?.quadrant ?? "quadrant"]: data.quarter,
                  [name?.month ?? "month"]: data.month,
                  [name?.year ?? "periodYear"]: data.year ?? data.fiscalYear,
                };
                setPeriod(selectedPeriod);
              }}
              value={{
                period: periodValue[name?.periodType ?? "periodType"],
                quarter: periodValue[name?.quadrant ?? "quadrant"],
                month: periodValue[name?.month ?? "month"],
                fiscalYear: periodValue[name?.year ?? "periodYear"],
                year: periodValue[name?.year ?? "periodYear"],
              }}
              {...rest}
            />
          </div>
        </Form.Group>
      );
    default:
      return (
        <FormInput
          onChange={(e) => {
            onChange({ val: e, name: data.name });
          }}
          register={register}
          name={name}
          label={label}
          {...rest}
        />
      );
  }
}

FilterLayout.propTypes = {
  onSubmit: PropTypes.func.isRequired,
  onClear: PropTypes.func.isRequired,
  data: PropTypes.arrayOf(
    PropTypes.shape({
      name: PropTypes.oneOfType([
        PropTypes.string,
        PropTypes.shape({ from: PropTypes.string, to: PropTypes.string }),
      ]).isRequired,
      label: PropTypes.string,
      type: PropTypes.oneOf([
        "text",
        "select",
        "component",
        "date",
        "dateRange",
        "number",
      ]).isRequired,
      placeholder: PropTypes.string,
      options: PropTypes.arrayOf(
        PropTypes.shape({
          value: PropTypes.any,
          label: PropTypes.string,
        })
      ),
    })
  ),
};
export default FilterLayout;
export { componentNames };

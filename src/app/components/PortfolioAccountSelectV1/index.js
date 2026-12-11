import React, { useState } from "react";
import { Controller } from "react-hook-form";
import { useDispatch } from "react-redux";
import { sortOptionByLabel } from "app/utils";
import CustomSelect from "app/components/customSelect";

import { fetchPortfolioAccountLists } from "api/portfolioAccounts";
import MultiSelectProps from "../MultiSelectProps";
// import { debounce } from "app/utils";

const dataFormatter = (data) =>
  data?.map((e) => {
    return {
      ...e,
      value: e.portfolioAccountId,
      label: `${e.name} (${e.portfolioAccountNumber})`,
      accountNumber: e.portfolioAccountNumber,
    };
  });

// const onChanged = (input) => {
//   console.log("inpuut", input);
// };
// function debounce(cb, timeout = 700) {
//   let timer;
//   return (...args) => {
//     console.log("clearing timer");
//     clearTimeout(timer);
//     timer = setTimeout(() => {
//       cb.apply(this, args);
//     }, timeout);
//   };
// }

const PortfolioaccountSelect = ({
  onChange,
  value,
  control,
  name = "clientName",
  setValue,
  error,
  defaultValue,
  defaultSelected,
  required,
  label,
  isMulti,
  ...props
}) => {
  const defaultSelectedRef = React.useRef(defaultSelected);
  const dispatch = useDispatch();
  //TODO
  const [data, setData] = useState();

  const promiseOptions = (inputValue) => {
    const islengthMultipleOfThree = !(inputValue.length % 1);

    if (inputValue.length === 1 || islengthMultipleOfThree) {
      return new Promise((resolve) => {
        dispatch(fetchPortfolioAccountLists({ name: inputValue })).then(
          (res) => {
            setData(sortOptionByLabel(dataFormatter(res)));
            resolve(sortOptionByLabel(dataFormatter(res)));
          }
        );
      });
    }

    return new Promise((resolve) => {
      resolve(
        data?.filter((e) => {
          const regex = new RegExp(inputValue, "gi");
          return regex.test(e.name) || regex.test(e.stockSymbol);
        })
      );
    });
  };

  // useEffect(() => {
  //   if (defaultValue && setValue) {
  //   }
  // }, [defaultValue]);

  return (
    <>
      <Controller
        control={control}
        name={name}
        render={({ onChange, ...rest }) => (
          <CustomSelect
            async
            className={error && "select_error"}
            loadOptions={promiseOptions}
            {...rest}
          />
        )}
        placeholder={error ? "Please Select Client" : "Select Client"}
        rules={{ required }}
        defaultValue={defaultValue ?? defaultSelectedRef.current}
        {...(isMulti && MultiSelectProps)}
        {...props}
      />
      {error && <div className="error-msg">{error}</div>}
    </>
  );
};
export default PortfolioaccountSelect;

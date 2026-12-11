import React, { useState } from "react";
import { Controller } from "react-hook-form";
import { useDispatch, useSelector } from "react-redux";
import { sortOptionByLabel } from "app/utils";
import CustomSelect from "app/components/customSelect";

import { fetchPortfolioAccountSelf } from "api/portfolioAccounts";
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

const PortfolioaccountSelectSelf = ({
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
  const {
    profile: { clientId },
  } = useSelector((state) => state.getAuth);
  //TODO
  const [data, setData] = useState();

  const promiseOptions = (inputValue) => {
    const islengthMultipleOfThree = !(inputValue.length % 1);

    if (inputValue.length === 1 || islengthMultipleOfThree) {
      return new Promise((resolve) => {
        dispatch(fetchPortfolioAccountSelf(clientId)).then((res) => {
          setData(sortOptionByLabel(dataFormatter(res)));
          resolve(sortOptionByLabel(dataFormatter(res)));
        });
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
        as={<CustomSelect async className={error && "select_error"} />}
        placeholder={
          error ? "Select Portfolio Account" : "Select Portfolio Account"
        }
        loadOptions={promiseOptions}
        rules={{ required }}
        defaultValue={defaultValue ?? defaultSelectedRef.current}
        {...(isMulti && MultiSelectProps)}
        {...props}
      />
      {error && <div className="error-msg">{error}</div>}
    </>
  );
};
export default PortfolioaccountSelectSelf;

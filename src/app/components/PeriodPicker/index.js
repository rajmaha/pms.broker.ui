import React, { useState, useRef, useEffect } from "react";
import { InputGroup, FormControl } from "react-bootstrap";
import { useDispatch, useSelector } from "react-redux";
import { createPopper } from "@popperjs/core";

import ColumnRender from "./ColumnRender";
import ClearButton from "./ClearButton";
import { getFiscalYearList } from "app/store/fiscalYear";

const monthOptions = [
  { label: "January", value: 1 },
  { label: "February", value: 2 },
  { label: "March", value: 3 },
  { label: "April", value: 4 },
  { label: "May", value: 5 },
  { label: "June", value: 6 },
  { label: "July", value: 7 },
  { label: "August", value: 8 },
  { label: "September", value: 9 },
  { label: "October", value: 10 },
  { label: "November", value: 11 },
  { label: "December", value: 12 },
];
const monthLabel = monthOptions?.reduce((obj, { label, value }) => {
  return { ...obj, [value]: [label] };
}, {});

const periodOptions = [
  { label: "Monthly", value: 1 },
  { label: "Quarterly", value: 2 },
  { label: "Annually", value: 3 },
];

const periodLabel = {
  1: "Monthly",
  2: "Quarterly",
  3: "Annually",
};

const yearOptions = (() => {
  const date = new Date();
  const year = date.getFullYear();
  let dateOptions = [];
  for (let i = year - 20; i < year + 10; i++) {
    dateOptions.push({ label: i, value: i });
  }
  return dateOptions;
})();
const yearLabel = yearOptions?.reduce((obj, { label, value }) => {
  return { ...obj, [value]: [label] };
}, {});

const quarterOptions = [
  { label: "Q1", value: 1 },
  { label: "Q2", value: 2 },
  { label: "Q3", value: 3 },
  { label: "Q4", value: 4 },
];
const quarterLabel = quarterOptions?.reduce((obj, { label, value }) => {
  return { ...obj, [value]: [label] };
}, {});

function useVisible(initialIsVisible) {
  const [isVisible, setIsVisible] = useState(initialIsVisible);
  const ref = useRef(null);

  const handleClickOutside = (event) => {
    if (ref.current && !ref.current.contains(event.target)) {
      setIsVisible(false);
    }
  };

  useEffect(() => {
    document.addEventListener("click", handleClickOutside, true);
    return () => {
      document.removeEventListener("click", handleClickOutside, true);
    };
  }, []);

  // const setVisib= React.useCallback((data)=>setIsVisible(data))
  return { ref, isVisible, setIsVisible };
}

//not for nested object
const isObjEqual = (obj1, obj2) => {
  const keys1 = Object.keys(obj1);
  const keys2 = Object.keys(obj2);
  if (keys1?.length !== keys2?.length) return false;
  return !Object.keys(obj1).some((e) => obj1[e] !== obj2[e]);
};
const PeriodPicker = ({
  required,
  value = null,
  onChange,
  placeholder = "Period",
  error = null,
  setError,
}) => {
  //available states = period,fiscalYear,year,quarter,month
  const [selected, setSelected] = useState({});
  const { ref: popupRef, isVisible, setIsVisible } = useVisible(false);

  const dispatch = useDispatch();

  const fiscalYear = useSelector((state) => state?.getFiscalYear?.fiscalYear);

  const [changed, setChanged] = useState(false);

  const fiscalYearOptions = React.useMemo(
    () =>
      fiscalYear?.map((e) => {
        return { label: e.name, value: e.id };
      }),
    [fiscalYear]
  );
  const fiscalYearLabel = React.useMemo(
    () =>
      fiscalYearOptions?.reduce((obj, { label, value }) => {
        return { ...obj, [value]: [label] };
      }, {}),
    [fiscalYearOptions]
  );

  React.useEffect(() => {
    dispatch(getFiscalYearList());
  }, [dispatch]);

  const inputRef = React.useRef();
  React.useEffect(() => {
    if (isVisible) {
      const input = inputRef.current;
      const tooltip = popupRef.current;

      createPopper(input, tooltip, {
        placement: "bottom-start",
        modifiers: [
          {
            name: "offset",
            options: {
              offset: [0, 8],
            },
          },
        ],
      });
    }
  });

  const yearConfig = {
    title: "Year",
    name: "year",
    options: yearOptions,
  };
  const fiscalYearConfig = {
    title: "Fiscal Year",
    name: "fiscalYear",
    options: fiscalYearOptions,
  };
  const quarterConfig = {
    title: "Quarter",
    name: "quarter",
    options: quarterOptions,
  };
  const monthConfig = { title: "Month", name: "month", options: monthOptions };

  const periodVariantConfig = {
    Quarterly: [fiscalYearConfig, quarterConfig],
    Monthly: [yearConfig, monthConfig],
    Annually: [yearConfig],
  };

  const errorMsg = (() => {
    switch (periodLabel?.[selected.period]) {
      case "Quarterly":
        if (!(selected.fiscalYear && selected.quarter)) {
          return "For Quarterly period,Fiscal Year and Quater must be selected";
        } else return false;
      case "Monthly":
        if (!(selected.year && selected.month)) {
          return "For Monthly period, Year and Month must be selected";
        } else return false;
      case "Annually":
        if (!selected.year) {
          return "For Annual period,Year  must be selected";
        } else return false;

      default:
        return false;
    }
  })();

  React.useEffect(() => {
    if (changed && !errorMsg) {
      setIsVisible(false);
    }
    if (errorMsg) setError && setError(errorMsg);
  }, [changed, errorMsg, setError, setIsVisible]);

  useEffect(() => {
    if (!isObjEqual(value, selected)) setSelected(value);
  }, [value, selected]);

  const defaultValue = `${periodLabel?.[selected.period] ?? ""} ${
    yearLabel?.[selected.year] ?? ""
  } ${fiscalYearLabel?.[selected.fiscalYear] ?? ""} ${
    quarterLabel?.[selected.quarter] ?? ""
  } ${monthLabel?.[selected.month] ?? ""}`;

  const onClick = ({ name, value }) => {
    const newData = (() => {
      if (name === "period") {
        return { [name]: value };
      } else {
        return { ...selected, period: selected.period ?? 2, [name]: value };
      }
    })();
    setChanged(true);
    setSelected(newData);
    onChange && onChange(newData);
  };
  return (
    <div className="col-md-12">
      <InputGroup>
        <FormControl
          size="sm"
          ref={inputRef}
          placeholder={placeholder}
          onClick={() => {
            setChanged(false);
            setIsVisible(true);
          }}
          required={required}
          defaultValue={defaultValue}
          readOnly
          key={defaultValue}
          onKeyPress={(e) => {
            if (e.key === "Enter") {
            }
          }}
          onBlur={() => {}}
        />
        <InputGroup.Append
          style={{
            position: "absolute",
            right: 5,
            top: "50%",
            transform: "translateY(-50%)",
            zIndex: 9,
          }}
        >
          <ClearButton
            onClick={() => {
              setSelected({});
              onChange && onChange({});
            }}
          />
        </InputGroup.Append>
      </InputGroup>
      {errorMsg && (
        <div className="error-msg position-absolute">{errorMsg}</div>
      )}
      {isVisible && (
        <div className="period-picker" role="tooltip" ref={popupRef}>
          <div className="card">
            <div className="d-flex">
              <ColumnRender
                title="Period"
                options={periodOptions}
                selected={selected.period}
                onClick={(value) => onClick({ name: "period", value })}
              />
              {periodVariantConfig[periodLabel[selected.period ?? 2]].map(
                (e) => (
                  <ColumnRender
                    key={e.title}
                    title={e.title}
                    options={e.options}
                    selected={selected[e.name]}
                    onClick={(value) => onClick({ name: e.name, value })}
                  />
                )
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default PeriodPicker;

import React, { useReducer, useEffect } from "react";
import { Dropdown, Form, InputGroup } from "react-bootstrap";

import DatePicker from "app/components/DatePicker";

import { getDateOffset, formatDate, getTodaysDate } from "app/utils";

import ClearButton from "../ClearButton";

const getFormattedDate = (offset) => formatDate(getDateOffset(offset));

const reducer = (state, action) => {
  const { type, payload } = action;

  const { fromDate, toDate } = state;

  const updateFromDate = (offset) => ({
    ...state,
    fromDate: getFormattedDate(offset ?? ""),
    toDate: getTodaysDate(),
    type,
  });
  const updateToDate = (offset) => ({
    ...state,
    toDate: getFormattedDate(offset ?? ""),
    fromDate: getTodaysDate(),
    type,
  });

  switch (type) {
    case "TODAY":
      return updateFromDate();
    case "YESTERDAY":
      return {
        ...state,
        fromDate: getFormattedDate({ date: -1 }),
        toDate: getFormattedDate({ date: -1 }),
      };
    case "T0MMORROW":
      return {
        ...state,
        fromDate: getFormattedDate({ date: 1 }),
        toDate: getFormattedDate({ date: 1 }),
      };
    case "NEXT_MONTH":
      return updateToDate({ month: 1 });
    case "NEXT_WEEK":
      return updateToDate({ date: 7 });
    case "LAST_MONTH":
      return updateFromDate({ month: -1 });
    case "LAST_WEEK":
      return updateFromDate({ date: -7 });
    case "SET_STATE":
      if (fromDate !== payload.fromDate || toDate !== payload.toDate)
        return { ...state, ...payload };
      else return { ...state };
    case "CUSTOM":
      return { ...state, type };
    case "CLEAR_ALL":
      return { fromDate: null, toDate: null, type: null };
    default:
      return { ...state };
  }
};

// const isPeekingNext = (name) =>
//   name === "NEXT_WEEK" || name === "NEXT_MONTH" || name === "T0MMORROW";
// const isPeekingLast = (name) =>
//   name === "YESTERDAY" || name === "LAST_WEEK" || name === "LAST_MONTH";
const convertCamelCaseToUpperSnakeCase = (str) => {
  try {
    return str.replace(/[A-Z]/g, (letter) => `_${letter.toLowerCase()}`);
  } catch (err) {
    console.error(err);
  }
};

const RangePicker = ({
  from,
  to,
  onChange,
  defaultSelected = null,
  peekNext = false,
  peekPrevious = true,
  label = "Date",
}) => {
  const [state, dispatch] = useReducer(reducer, {
    fromDate: from,
    toDate: to,
    type: null,
  });

  useEffect(() => {
    if (defaultSelected) {
      const validTypes = [
        "TODAY",
        "YESTERDAY",
        "T0MMORROW",
        "NEXT_MONTH",
        "NEXT_WEEK",
        "LAST_MONTH",
        "LAST_WEEK",
      ];
      const type =
        convertCamelCaseToUpperSnakeCase(defaultSelected)?.toUpperCase();
      if (!validTypes.includes(type))
        console.warn(`Expected type as one of ${validTypes} but got ${type}`);
      dispatch({
        type,
      });
    }
  }, [defaultSelected]);

  const { fromDate, toDate } = state;
  useEffect(() => {
    dispatch({
      type: "SET_STATE",
      payload: { fromDate: formatDate(from), toDate: formatDate(to) },
    });
  }, [from, to]);

  useEffect(() => {
    onChange && onChange({ from: fromDate, to: toDate });
    // eslint-disable-next-line
  }, [fromDate, toDate]);

  const rangeButtons = [
    { label: "Custom", name: "CUSTOM" },
    { label: "Today", name: "TODAY" },
    { label: "Yesterday", name: "YESTERDAY", render: peekPrevious },
    { label: "Tomorrow", name: "T0MMORROW", render: peekNext },
    { label: "Next Week", name: "NEXT_WEEK", render: peekNext },
    { label: "Next Month", name: "NEXT_MONTH", render: peekNext },
    { label: "Last Week", name: "LAST_WEEK", render: peekPrevious },
    { label: "Last Month", name: "LAST_MONTH", render: peekPrevious },
  ];

  const isDateRangeInvalid = new Date(fromDate) > new Date(toDate);
  const invalidRangeMsg = "To date must be greater than From date";

  return (
    <Form.Group>
      <Form.Label>{label}</Form.Label>
      <Dropdown className="custom-input-dropdown">
        <Dropdown.Toggle variant="success" id="dropdown-basic input-dropdown">
          <InputGroup>
            <Form.Control
              placeholder="Select Date"
              style={{ background: "#fff" }}
              readOnly
              defaultValue={
                fromDate
                  ? `${fromDate?.replaceAll("-", "/")}-${toDate?.replaceAll(
                      "-",
                      "/"
                    )}`
                  : ""
              }
              isInvalid={isDateRangeInvalid}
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
                onClick={(e) => {
                  e.stopPropagation();
                  dispatch({ type: "CLEAR_ALL" });
                }}
              />
            </InputGroup.Append>
          </InputGroup>
        </Dropdown.Toggle>
        <Dropdown.Menu className="p-2">
          <DropDownComponents
            state={state}
            dispatch={dispatch}
            rangeButtons={rangeButtons}
          />
        </Dropdown.Menu>
        {!!isDateRangeInvalid && (
          <p className="error-msg position-absolute">{invalidRangeMsg}</p>
        )}
      </Dropdown>
    </Form.Group>
  );
};

function DropDownComponents({ state, dispatch, rangeButtons }) {
  const { fromDate, toDate, type } = state;
  const isCustom = type === "CUSTOM";
  const [dateType, setDateType] = React.useState("AD");

  function RangeButton({ data }) {
    return (
      <button
        key={data.name}
        className={`btn btn-secondary btn-sm ${
          state.type === data.name ? "bg-primary text-white" : ""
        }`}
        type="button"
        onClick={() => dispatch({ type: data.name })}
      >
        {data.label}
      </button>
    );
  }
  return (
    <div>
      {isCustom && (
        <div className={`datePicker-dropdown  d-flex`}>
          <DatePicker
            onChange={(e) => {
              dispatch({
                type: "SET_STATE",
                payload: { fromDate: formatDate(e) },
              });
            }}
            label={"From"}
            value={fromDate}
            typeChange={dateType}
            getDateType={setDateType}
          />
          <div className="divider" />
          <DatePicker
            onChange={(e) => {
              dispatch({
                type: "SET_STATE",
                payload: { toDate: formatDate(e) },
              });
            }}
            label={"To"}
            value={toDate}
            typeChange={dateType}
            getDateType={setDateType}
          />
        </div>
      )}
      <div className="date-buttons">
        {rangeButtons.map((e) => {
          if (e.render === false) return null;
          if (e.label === "Custom")
            return <RangeButton data={e} key={e.name} />;
          return (
            <Dropdown.Item className="p-0" key={e.name}>
              <RangeButton data={e} />
            </Dropdown.Item>
          );
        })}
      </div>
    </div>
  );
}

export default RangePicker;

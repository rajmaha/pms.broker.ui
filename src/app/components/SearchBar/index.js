import React from "react";
import { FormControl, InputGroup } from "react-bootstrap";
import ClearButton from "app/components/ClearButton";

function debounce(cb, timeout = 300) {
  let timer;
  return (...args) => {
    clearTimeout(timer);
    timer = setTimeout(() => {
      cb.apply(this, args);
    }, timeout);
  };
}
const SearchBar = ({ placeholder = "Search", onChange }) => {
  const [searchKey, setSearchKey] = React.useState();
  const search = debounce((e) => onChange(e?.target?.value ?? ""));

  return (
    <InputGroup>
      <FormControl
        type="text"
        size="xs"
        placeholder={placeholder}
        className="mr-sm-2"
        style={{
          height: 32,
          minHeight: 32,
          borderRadius: 10,
          padding: "1px 8px",
          paddingLeft: 24,
          fontSize: "0.8rem",
        }}
        value={searchKey}
        onChange={(e) => {
          setSearchKey(e.currentTarget.value);
          search(e);
        }}
      />
      <InputGroup.Append
        style={{
          position: "absolute",
          left: 8,
          top: "50%",
          transform: "translateY(-50%)",
        }}
      >
        <i
          style={{ fontSize: "1rem", color: "#757575" }}
          className={`mdi mdi-magnify action__link mr-0`}
        ></i>
      </InputGroup.Append>
      {!!searchKey && (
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
              setSearchKey("");
              onChange("");
              search("");
            }}
          />
        </InputGroup.Append>
      )}
    </InputGroup>
  );
};

export default SearchBar;

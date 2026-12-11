import React from "react";
import { Dropdown, DropdownButton, Button } from "react-bootstrap";

const CustomDateFilter = () => {
  const items = [
    { title: "Today" },
    { title: "Yesterday" },
    { title: "This Week" },
    { title: "This Month" },
    { title: "Past Month" },
  ];
  return (
    <DropdownButton
      id="dropdown-basic-button"
      title={
        <>
          <i className="mdi mdi-calendar-clock"></i>Any Date
        </>
      }
      size="lg"
    >
      {/* <Dropdown.Item> */}
      <div className="d-flex">
        <div className="col-md-5">
          <input type="date" />
        </div>
        <div className="col-md-2 justify-items-center text-center">-</div>
        <div className="col-md-5">
          <input type="date" />
        </div>
      </div>
      {/* </Dropdown.Item> */}
      {items.map((e) => (
        <Dropdown.Item>
          <Button variant="outline-primary" className="w-100">
            {e.title}
          </Button>{" "}
        </Dropdown.Item>
      ))}
    </DropdownButton>
  );
};

export default CustomDateFilter;

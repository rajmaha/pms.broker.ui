import React from "react";
import { useHistory } from "react-router-dom";

//TODO Styles
const Stepper = ({ steps, onClick, active, onClear = false, style = {} }) => {
  const history = useHistory();
  const stepBack = () => {
    history.push("/app/manage-client");
  };
  return (
    <div
      className="container-top-bar d-flex mt-4"
      style={{
        backgroundColor: "#f3f3f3",
        // zIndex: 99,
        // position: "fixed",
        // top: 72,
      }}
    >
      <div className="mb-0">
        <ul className="breadcrumbs">
          <li
            className="first"
            onClick={() => {
              stepBack();
              onClear && onClear();
            }}
          >
            <p className="mdi mdi-arrow-left"></p>
          </li>
          {steps.map((o, i) => {
            return (
              <li
                key={i}
                id={`institution-kyc-${i}`}
                className={`pointer ${steps.length - i === 1 ? "last " : ""}${
                  i === active ? "active " : ""
                }`}
                onClick={() => onClick(i)}
              >
                <p>{o}</p>
              </li>
            );
          })}
        </ul>
      </div>
    </div>
  );
};

export default Stepper;

import React from "react";
import { Form, FormCheck } from "react-bootstrap";

const options = [
  { label: "Yes", value: true },
  { label: "No", value: false },
];

const ShareTransferRadio = ({ register, name, errorMsg }) => {
  return (
    <div className="col-lg-12 col-md-12 col-sm-12">
      <div className="p-3 my-3 rounded" style={{ background: "aliceBlue" }}>
        <div className=" w-50 ">
          <label htmlFor="exampleSelectGender">
            Share Transfer
            <span className="text-danger">*</span>
          </label>
          <div className="row">
            <Form.Group className="col-lg-12 col-sm-12">
              <div className="row m-0">
                {options.map(({ label, value }) => {
                  return (
                    <Form.Check className="col-4 col-sm-6 col-lg-4" key={value}>
                      <FormCheck.Label>
                        <FormCheck.Input
                          type="radio"
                          name={name}
                          ref={(e) => {
                            register(e, {
                              required: {
                                value: true,
                                message: "Required",
                              },
                            });
                          }}
                          value={value}
                          // defaultChecked={defaultValue}
                        />
                        {label}
                        <i className="input-helper"></i>
                      </FormCheck.Label>
                    </Form.Check>
                  );
                })}
              </div>
              {errorMsg && <div className="error-msg">{errorMsg}</div>}
            </Form.Group>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ShareTransferRadio;

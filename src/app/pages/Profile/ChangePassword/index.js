import React from "react";
import { Wrapper } from "app/components/Layout";
import { Form } from "react-bootstrap";
import { useForm } from "react-hook-form";
import FormInput from "app/components/FormInput";
import { changePassword } from "api/users";
import { useDispatch } from "react-redux";

const ChangePassword = () => {
  const dispatch = useDispatch();
  const { register, handleSubmit, errors, watch } = useForm();

  const onSubmit = (data) => {
    dispatch(changePassword(data)).then((res) => console.info(res));
  };
  return (
    <Wrapper>
      <Form
        onSubmit={handleSubmit(onSubmit)}
        className="col-lg-6 col-md-6 col-sm-6"
      >
        <div className="col-lg-12 col-md-12 col-sm-12">
          <FormInput
            label="Current Password"
            name="currentPassword"
            type="password"
            autoComplete="true"
            register={register}
            spanAstric={true}
            required
            error={errors.password && true}
            validate={(value) => value.length > 6}
            helperText={
              errors.currentPassword
                ? errors.currentPassword.type === "validate"
                  ? "Password should be longer than 6 digits"
                  : errors.currentPassword.type === "pattern"
                  ? "what?"
                  : "Password is required"
                : ""
            }
          />
        </div>
        <div className="col-lg-12 col-md-12 col-sm-12">
          <FormInput
            label="New Password"
            name="newPassword"
            type="password"
            register={register}
            autoComplete="true"
            spanAstric={true}
            required
            error={errors.password && true}
            validate={(value) => value.length > 6}
            helperText={
              errors.newPassword
                ? errors.newPassword.type === "validate"
                  ? "Password should be longer than 6 digits"
                  : errors.newPassword.type === "pattern"
                  ? "what?"
                  : "Password is required"
                : ""
            }
          />
        </div>
        <div className="col-lg-12 col-md-12 col-sm-12">
          <FormInput
            label="Confirm Password"
            name="confirmPassword"
            type="password"
            register={register}
            spanAstric={true}
            autoComplete="true"
            required
            validate={(value) => value === watch("newPassword")}
            error={errors.confirmPassword && true}
            helperText={
              errors.confirmPassword
                ? errors.confirmPassword.type === "validate"
                  ? "Passwords Do Not Match"
                  : "Required"
                : ""
            }
          />
        </div>
        <div className="col-lg-12 col-md-12 col-sm-12 mt-4">
          <button className="btn btn-primary btn-sm mr-1" type="submit">
            Change
          </button>
          <button
            className="btn btn-secondary btn-sm"
            type="button"
            // onClick={handleClose}
          >
            Cancel
          </button>
        </div>
      </Form>
    </Wrapper>
  );
};
export default ChangePassword;

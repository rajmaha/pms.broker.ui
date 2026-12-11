import React from "react";
import { Form } from "react-bootstrap";
import { useHistory } from "react-router-dom";
import { useForm } from "react-hook-form";
import { useDispatch } from "react-redux";

import FormInput from "app/components/FormInput";
import { login } from "app/store/auth/authAction";
import FullPageLoader from "app/shared/loaders/FullPageLoader";
import logo from "assets/images/logo.JPG";
import { apIverifyCode } from "app/store/auth/authAction";
const Login = (props) => {
  const { register, handleSubmit, errors } = useForm();
  const dispatch = useDispatch();
  const history = useHistory();
  const [verificationCode, setVerificationCode] = React.useState(null);
  const [didVerified, setDidVerifed] = React.useState(true);
  const [username, setUsername] = React.useState("");
  const [password, setPassword] = React.useState("");

  const performLogin = async (data) => {
    const { loginName, password } = data;

    try {
      dispatch(login(loginName, password))
        .then((res) => {
          if (res?.success) setDidVerifed(false);
        })
        .catch((err) => console.log(err));
    } catch (err) {}
  };

  const verifyCode = () => {
    try {
      dispatch(
        apIverifyCode({
          otp: verificationCode,
          loginName: username,
          password: password,
        })
      ).then((res) => {
        history.push("/app/dashboard");
      });
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <div>
      <FullPageLoader style={{ top: 0 }} />
      <div
        className="row w-100 align-items-center justify-content-center mx-0"
        style={{ height: "100vh" }}
      >
        {didVerified ? (
          <div
            className="card text-left py-3 pb-5 px-4 px-sm-3"
            style={{
              maxWidth: 350,
              boxShadow: "0px 0px 8px 6px rgb(0 0 0 / 5%)",
            }}
          >
            <div className="brand-logo mb-4 text-center">
              <img
                src={logo}
                alt="logo"
                style={{ maxWidth: 300, maxHeight: 140 }}
              />
            </div>
            <div className="text-center">
              <h4 className="font-weight-bold text-gray">
                Hello! let's get started
              </h4>
              <h6 className="font-weight-light text-gray">
                Sign in to continue.
              </h6>
            </div>
            <Form className="pt-3" onSubmit={handleSubmit(performLogin)}>
              <FormInput
                name="loginName"
                placeholder="User Name"
                register={register}
                required
                error={errors.loginName && true}
                autoFocus
                helperText={errors.loginName && "Required"}
                autoComplete="username"
                onChange={(e) => setUsername(e?.target?.value)}
                className="username"
              />

              <FormInput
                name="password"
                placeholder="Password"
                register={register}
                required
                error={errors.password && true}
                helperText={errors.password && "Required"}
                type="password"
                autoComplete="current-password"
                onChange={(e) => setPassword(e?.target?.value)}
                className="password"
              />

              <div className="mt-5">
                <button
                  type="submit"
                  className="btn btn-block btn-primary btn-sm font-weight-medium auth-form-btn btn-login"
                >
                  SIGN IN
                </button>
              </div>
            </Form>
            <p className="mt-4 text-center mb-1 ">
              <span className="text-muted text-center text-white text-sm-left d-block d-sm-inline-block">
                © {new Date().getFullYear()}
                <br />
              </span>
            </p>
          </div>
        ) : (
          <div>
            <div
              className="card text-left py-3 pb-5 px-4 px-sm-3 mt-3"
              style={{
                maxWidth: 350,
                boxShadow: "0px 0px 8px 6px rgb(0 0 0 / 5%)",
              }}
            >
              <div className="text-center">
                <h4 className="font-weight-normal text-gray">
                  An email with a verification code has been sent to your email.
                </h4>
                <h6 className="font-weight-light text-gray">
                  Enter verification code to continue.
                </h6>
                <Form onSubmit={handleSubmit(verifyCode)}>
                  <div className="row">
                    <div className="col-lg-10 mt-3 m-auto pt-3">
                      <FormInput
                        name="otp"
                        placeholder="Verification Code"
                        register={register}
                        type="number"
                        required
                        error={errors.otp && true}
                        autoFocus
                        className="p-3 verification-code-input"
                        helperText={
                          errors.otp && "Verification Code is Required"
                        }
                        onChange={(code) =>
                          setVerificationCode(code.target.value)
                        }
                        // onKeyPress ={(e) => verifyCodes(e)}
                      />
                    </div>
                    <div className="col-lg-10 mt-3 m-auto">
                      <button
                        className="btn btn-primary w-100 p-3 verify-code-btn"
                        // onClick={() => verifyCode()}
                      >
                        Continue
                      </button>
                    </div>
                  </div>
                </Form>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Login;

import React, { lazy } from "react";
import { Form } from "react-bootstrap";
import { Controller } from "react-hook-form";

const BrokerSelect = lazy(() => import("app/components/BrokerSelect"));
const ClientNameSelect = lazy(() => import("app/components/ClientNameSelect"));
const PortfolioProductSelect = lazy(() =>
  import("app/components/PortfolioProductSelect")
);
const PortfolioAccountSelect = lazy(() =>
  import("app/components/PortfolioAccountSelect")
);
const RoleSelect = lazy(() => import("app/components/RoleSelect"));
const TransactionTypeSelect = lazy(() =>
  import("app/components/TransactionTypeSelect")
);
const ChargeSelect = lazy(() => import("app/components/ChargeSelect"));

const BankSelect = lazy(() => import("app/components/BankSelect"));
const BfiBankSelect = lazy(() => import("app/components/BfiBankSelect"));
const CompanySelect = lazy(() => import("app/components/CompanySelect"));

const CustomOptionedSelectRenderer = ({
  componentName,
  name,
  register,
  control,
  label,
  defaultValue,
  ...otherProps
}) => {
  if (!register) {
    throw new Error("Please Pass in register of useForm");
  }
  if (!control) {
    throw new Error("Please pass in control of useForm");
  }

  switch (componentName) {
    case "brokerSelect":
      return (
        <BrokerSelect
          register={register}
          reactHookForm
          control={control}
          label={label}
          name={name}
        />
      );
    case "chargeSelect":
      return (
        <ChargeSelect
          register={register}
          control={control}
          label={label || "Charge"}
          name={name || "chargeId"}
        />
      );
    case "clientNameSelect":
      return (
        <Form.Group>
          <Form.Label htmlFor="exampleSelectGender">
            {label || "Client Name"}
          </Form.Label>
          <ClientNameSelect
            register={register}
            control={control}
            name={name || "clientId"}
          />
        </Form.Group>
      );
    case "portfolioProductSelect":
      return (
        <Form.Group>
          <Form.Label htmlFor="exampleSelectGender">
            {label || "Portfolio Product"}
          </Form.Label>
          <PortfolioProductSelect
            register={register}
            control={control}
            name={name || "portfolioProductId"}
            {...otherProps}
          />
        </Form.Group>
      );
    case "portfolioAccountSelect":
      return (
        <Form.Group>
          <Form.Label htmlFor="exampleSelectGender">
            {label || "Client Name"}{" "}
            <span className="text-danger">
              {otherProps.required ? "*" : ""}
            </span>
          </Form.Label>
          <PortfolioAccountSelect
            register={register}
            control={control}
            name={name || "portfolioAccountId"}
            defaultValue={defaultValue}
            {...otherProps}
          />
        </Form.Group>
      );
    case "roleSelect":
      return (
        <Form.Group>
          <Form.Label htmlFor="exampleSelectGender">
            {label || "Role"}
          </Form.Label>
          <RoleSelect
            register={register}
            control={control}
            name={name || "roleId"}
            defaultValue={defaultValue}
          />
        </Form.Group>
      );
    case "transactionTypeSelect":
      return (
        <Form.Group>
          <TransactionTypeSelect
            register={register}
            control={control}
            name={name || "transactionTypeId"}
            defaultValue={defaultValue}
          />
        </Form.Group>
      );
    case "bankSelect":
      return (
        <Form.Group>
          <Form.Label htmlFor="exampleSelectGender">
            {label || "Bank"}
          </Form.Label>

          <Controller
            register={register}
            control={control}
            name={name || "bankId"}
            as={<BankSelect />}
          />
        </Form.Group>
      );
    case "bfiBankSelect":
      return (
        <Form.Group>
          <Form.Label htmlFor="exampleSelectGender">
            {label || "BFI Bank"}
          </Form.Label>

          <Controller
            register={register}
            control={control}
            name={name || "bfiBankId"}
            as={<BfiBankSelect />}
          />
        </Form.Group>
      );
    case "companySelect":
      return (
        <CompanySelect
          label={label || "Stock Symbol"}
          control={control}
          name={name || "CompanyId"}
          defaultValue={defaultValue}
          {...otherProps}
        />
      );
    default:
      throw new Error(
        "Please Add more component in Filter Layout if more components are needed"
      );
  }
};

export default CustomOptionedSelectRenderer;

import React, { lazy } from "react";
import { Form } from "react-bootstrap";

import ClientNameSelect from "app/components/ClientNameSelect";
const BrokerSelect = lazy(() => import("app/components/BrokerSelect"));
// const ClientNameSelect = lazy(() => import("app/components/ClientNameSelect"));
const PortfolioProductSelect = lazy(() =>
  import("app/components/PortfolioProductSelect")
);
const PortfolioAccountSelect = lazy(() =>
  import("app/components/PortfolioAccountSelect")
);
const PortfolioAccountSelectSelf = lazy(() =>
  import("app/components/PortfolioAccountSelectSelf")
);
const RoleSelect = lazy(() => import("app/components/RoleSelect"));
const TransactionTypeSelect = lazy(() =>
  import("app/components/TransactionTypeSelect")
);
const ChargeSelect = lazy(() => import("app/components/ChargeSelect"));

const BankSelect = lazy(() => import("app/components/BankSelect"));
const BfiBankSelect = lazy(() => import("app/components/BfiBankSelect"));
const CompanySelect = lazy(() => import("app/components/CompanySelect"));
const ResourceManagerSelect = lazy(() =>
  import("app/components/ResourceManagerSelect")
);
const ResourceAnalystSelect = lazy(() =>
  import("app/components/ResourceManagerSelect/PortfolioAnalyst")
);

const componentNames = {
  brokerSelect: "brokerSelect",
  chargeSelect: "chargeSelect",
  clientNameSelect: "clientNameSelect",
  portfolioProductSelect: "portfolioProductSelect",
  portfolioAccountSelect: "portfolioAccountSelect",
  portfolioAccountSelectSelf: "portfolioAccountSelectSelf",
  roleSelect: "roleSelect",
  transactionTypeSelect: "transactionTypeSelect",
  bankSelect: "bankSelect",
  bfiBankSelect: "bfiBankSelect",
  companySelect: "companySelect",
  resourceManagerSelect: "resourceManagerSelect",
  resourceAnalystSelect: "resourceAnalaystSelect",
  feeNameSelect: "feeNameSelect",
};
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
    case componentNames.brokerSelect:
      return (
        <BrokerSelect
          register={register}
          reactHookForm
          control={control}
          label={label}
          name={name}
        />
      );
    case componentNames.chargeSelect:
      return (
        <ChargeSelect
          register={register}
          control={control}
          label={label || "Charge"}
          name={name || "chargeId"}
        />
      );
    case componentNames.clientNameSelect:
      return (
        <Form.Group>
          <Form.Label htmlFor="exampleSelectGender">
            {label || "Client Name"}
          </Form.Label>
          <ClientNameSelect
            register={register}
            control={control}
            name={name || "clientId"}
            defaultValue={defaultValue}
          />
        </Form.Group>
      );
    case componentNames.portfolioProductSelect:
      return (
        <Form.Group>
          <Form.Label htmlFor="exampleSelectGender">
            {label || "Portfolio Product"}
          </Form.Label>
          <PortfolioProductSelect
            register={register}
            control={control}
            name={name || "portfolioProductId"}
          />
        </Form.Group>
      );
    case componentNames.portfolioAccountSelect:
      return (
        <Form.Group>
          <Form.Label htmlFor="exampleSelectGender">
            {label || "Client Name"}
          </Form.Label>
          <PortfolioAccountSelect
            register={register}
            control={control}
            name={name || "portfolioAccountId"}
            defaultValue={defaultValue}
          />
        </Form.Group>
      );
    case componentNames.companySelect:
      return (
        <CompanySelect
          label={label || "Stock Symbol"}
          register={register}
          control={control}
          name={name || "CompanyId"}
          defaultValue={defaultValue}
          // {...otherProps}
        />
      );
    case componentNames.portfolioAccountSelectSelf:
      return (
        <Form.Group>
          <Form.Label htmlFor="exampleSelectGender">
            {label || "Client Name"}
          </Form.Label>
          <PortfolioAccountSelectSelf
            register={register}
            control={control}
            name={name || "portfolioAccountId"}
            defaultValue={defaultValue}
          />
        </Form.Group>
      );
    case componentNames.roleSelect:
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
    case componentNames.transactionTypeSelect:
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
    case componentNames.bankSelect:
      return (
        <Form.Group>
          <BankSelect
            register={register}
            control={control}
            name={name || "bankId"}
            label={label}
            defaultValue={defaultValue}
            reactHookForm
          />
        </Form.Group>
      );
    case componentNames.bfiBankSelect:
      return (
        <Form.Group>
          <BfiBankSelect
            register={register}
            control={control}
            name={name || "bfiBankId"}
            defaultValue={defaultValue}
          />
        </Form.Group>
      );
    case componentNames.resourceManagerSelect:
      return (
        <ResourceManagerSelect
          control={control}
          register={register}
          label={label || "RM"}
          name={name || "resourceManagerId"}
          {...otherProps}
        />
      );
    case componentNames.resourceAnalystSelect:
      return (
        <ResourceAnalystSelect
          control={control}
          register={register}
          label={label || "RM"}
          name={name || "resourceManagerId"}
          {...otherProps}
        />
      );

    default:
      throw new Error(
        `Please Add more component in Filter Layout if more components are needed for label= ${label}`
      );
  }
};

export { componentNames };
export default CustomOptionedSelectRenderer;

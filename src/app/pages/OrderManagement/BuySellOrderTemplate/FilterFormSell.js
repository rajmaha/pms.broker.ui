import React from "react";
import Filter, { componentNames } from "app/components/Layout/Filter";
import { orderStatusOptions } from "common/selectOptions";

const FilterFormSell = ({ setFilterFormData, activeTabIndex = 1 }) => {
  const clientStockDetailsFilter = [
    {
      type: "component",
      name: "clientId",
      label: "Client Name",
      componentName: componentNames.clientNameSelect,
    },
    {
      type: "component",
      name: "companyId",
      label: "Stock",
      componentName: componentNames.companySelect,
    },
    {
      type: "number",
      name: "stockPercent",
      label: "Stock Percent",
      // componentName: "quantityPercent",
    },
    {
      type: "component",
      name: "productId",
      label: "Product",
      componentName: "portfolioProductSelect",
    },
  ];
  const orderListFilter = [
    {
      type: "component",
      name: "clientId",
      label: "Client Name",
      componentName: componentNames.clientNameSelect,
    },
    {
      type: "component",
      name: "companyId",
      label: "Stock",
      componentName: componentNames.companySelect,
    },
    {
      type: "component",
      name: "productId",
      label: "Product",
      componentName: "portfolioProductSelect",
    },
    {
      name: { from: "dateFrom", to: "dateTo" },
      type: "dateRange",
      label: "Ordered Date",
    },
    {
      type: "select",
      name: "orderStatus",
      label: "Status",
      options: orderStatusOptions.filter(
        (e) => e.label === "Review Pending" || e.label === "Rejected"
      ),
    },
  ];
  const approvedFilter = [
    {
      type: "component",
      name: "clientId",
      label: "Client Name",
      componentName: componentNames.clientNameSelect,
    },
    {
      type: "component",
      name: "companyId",
      label: "Stock",
      componentName: componentNames.companySelect,
    },
    {
      type: "component",
      name: "productId",
      label: "Product",
      componentName: "portfolioProductSelect",
    },
    {
      name: { from: "dateFrom", to: "dateTo" },
      type: "dateRange",
      label: "Ordered Date",
    },
  ];

  const filterBasedOnTabIndex = [
    null,
    clientStockDetailsFilter,
    orderListFilter,
    approvedFilter,
  ];
  const data = filterBasedOnTabIndex[activeTabIndex];

  const onSubmit = (data) => {
    setFilterFormData(data);
  };
  const onClear = (data) => {
    setFilterFormData({});
  };
  return <Filter data={data} onSubmit={onSubmit} onClear={onClear} />;
};
export default FilterFormSell;

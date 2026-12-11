import React from "react";
import { useDispatch, useSelector } from "react-redux";

import Filter, { componentNames } from "app/components/Layout/Filter";

import { fetchTransactionType } from "app/store/admin/setup/transactionType/transactionTypeActions";

const isWithdrawalType = (e) =>
  e.name === "InvestmentWithdraw" || e.name === "ProfitWithdraw";

const FilterForm = ({ setFilterFormData, activeTab }) => {
  const [transactionTypeOptions, setTransactionTypeOptions] = React.useState(
    []
  );

  const dispatch = useDispatch();

  React.useEffect(() => {
    if (activeTab !== 1) fetchTransactionType(dispatch);
  }, [dispatch, activeTab]);

  const transactionTypes = useSelector((state) => state.getTransactionTypes);

  React.useEffect(() => {
    if (transactionTypes) {
      const new_options = transactionTypes
        ?.filter((e) => isWithdrawalType(e))
        .map((x) => ({
          ...x,
          value: x.id,
          label: x.name,
        }));

      setTransactionTypeOptions(new_options);
    }
  }, [transactionTypes]);
  const ListFilterdata = [
    {
      type: "component",
      name: "portfolioAccountId",
      label: "Client",
      componentName: componentNames.portfolioAccountSelect,
    },
    {
      type: "component",
      name: "portfolioProductId",
      label: "Portfolio Product",
      componentName: componentNames.portfolioProductSelect,
    },
  ];
  const approveNUnApproveFilterData = [
    {
      type: "component",
      name: "portfolioAccountId",
      label: "Client",
      componentName: componentNames.portfolioAccountSelect,
    },
    {
      type: "component",
      name: "portfolioProductId",
      label: "Portfolio Product",
      componentName: componentNames.portfolioProductSelect,
    },
    {
      type: "select",
      name: "transactionTypeId",
      label: "Transaction Type",
      options: transactionTypeOptions,
    },
    {
      name: { from: "from", to: "to" },
      label: "Cash Withdraw Date",
      type: "dateRange",
    },
  ];
  const data = activeTab === 1 ? ListFilterdata : approveNUnApproveFilterData;
  const onSubmit = (data) => {
    setFilterFormData(data);
  };
  const onClear = (data) => {
    setFilterFormData({});
  };
  return <Filter data={data} onSubmit={onSubmit} onClear={onClear} />;
};
export default FilterForm;

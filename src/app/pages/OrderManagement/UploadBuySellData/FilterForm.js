import React from "react";
import { buySellOptionsWithAll } from "common/selectOptions";
import { performBrokerFetchAction } from "app/store/admin/setup/broker/brokerActions";

import Filter from "app/components/Layout/Filter";
import { useDispatch, useSelector } from "react-redux";

const FilterForm = ({ onFilter }) => {
  const { brokerId } = useSelector((state) => state.getAuth.profile);

  const dispatch = useDispatch();
  const [brokerOptions, setBrokerOptions] = React.useState([]);
  const [brokerName, setBrokerName] = React.useState();
  const onSubmit = ({ ...data }) => {
    onFilter(data);
  };
  React.useEffect(() => {
    dispatch(performBrokerFetchAction({ pageNumber: 1, pageSize: 500 })).then(
      (res) => {
        // debugger;
        const new_options = res?.contents?.map((x) => ({
          label: x?.brokerName,
          value: x?.brokerId,
        }));
        if (new_options) setBrokerOptions(new_options);
      }
    );
  }, []);
  React.useEffect(() => {
    if (brokerId) {
      setBrokerName(brokerOptions?.find((o) => o.value === brokerId));
    }
  }, [brokerName, brokerOptions]);
  const onClear = () => {
    onFilter({});
  };
  console.log({ brokerName });
  const data = [
    { name: "clientName", label: "Client Name", type: "text" },
    brokerId
      ? {
          name: "brokerId1",
          type: "text",
          label: "Broker",
          defaultValue: brokerName?.label,
          disabled: true,
        }
      : {
          name: "brokerId",
          type: "component",
          componentName: "brokerSelect",
          // defaultValue: { lable: "kajdsfl" },
        },
    { name: "companyName", label: "Stock Symbol", type: "text" },
    { name: "transcationNumber", type: "number", label: "Transaction Number" },
    {
      name: "transactionNature",
      label: "Buy/Sell Data",
      options: buySellOptionsWithAll,
      type: "select",
    },
    // { name: "from", label: "From", type: "date" },
    // { name: "to", label: "To ", type: "date" },
    { name: { from: "from", to: "to" }, label: "Date", type: "dateRange" },
  ];
  return <Filter data={data} onSubmit={onSubmit} onClear={onClear} />;
};

export default FilterForm;

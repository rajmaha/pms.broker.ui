import React from "react";
import Filter, { componentNames } from "app/components/Layout/Filter";
import { useDispatch, useSelector } from "react-redux";
import { performBrokerFetchAction } from "app/store/admin/setup/broker/brokerActions";
import { orderOptions } from "./helpers";
const FilterForm = ({ setFilterFormData }) => {
  const { brokerId } = useSelector((state) => state.getAuth.profile);
  const dispatch = useDispatch();
  const [brokerOptions, setBrokerOptions] = React.useState([]);
  const [brokerName, setBrokerName] = React.useState();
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
  }, [dispatch]);
  React.useEffect(() => {
    if (brokerId) {
      setBrokerName(brokerOptions?.find((o) => o.value === brokerId));
    }
  }, [brokerName, brokerOptions, brokerId]);

  const data = [
    {
      type: "component",
      name: "clientId",
      label: "Client Name",
      componentName: componentNames.clientNameSelect,
    },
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
        },
    {
      type: "component",
      name: "companyId",
      label: "Stock",
      componentName: componentNames.companySelect,
    },
    {
      type: "select",
      name: "OrderStatus",
      label: "Status",
      options: orderOptions,
    },
    { name: "OrderPlacedDateFrom", type: "date", label: "Date From" },
    { name: "OrderPlacedDateTo", type: "date", label: "Date To" },
  ];

  const onSubmit = (data) => {
    setFilterFormData(data);
  };
  const onClear = (data) => {
    setFilterFormData({});
  };
  return <Filter data={data} onSubmit={onSubmit} onClear={onClear} />;
};
export default FilterForm;

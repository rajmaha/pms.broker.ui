import React from "react";
import Filter, { componentNames } from "app/components/Layout/Filter";
import { useDispatch, useSelector } from "react-redux";
import { performBrokerFetchAction } from "app/store/admin/setup/broker/brokerActions";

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
  }, []);
  React.useEffect(() => {
    if (brokerId) {
      setBrokerName(brokerOptions?.find((o) => o.value === brokerId));
    }
  }, [brokerName, brokerOptions]);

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
          // defaultValue: { lable: "kajdsfl" },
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
      options: [
        {
          label: "Ordered",
          value: 4,
        },
        {
          label: "Completed",
          value: 5,
        },
      ],
    },
    // {
    //   type: "component",
    //   name: "productId",
    //   label: "Product",
    //   componentName: "portfolioProductSelect",
    // },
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

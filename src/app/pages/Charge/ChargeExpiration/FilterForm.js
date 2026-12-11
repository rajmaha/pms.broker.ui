import React, { useEffect, useState } from "react";
import Filter from "app/components/Layout/Filter";
import { useDispatch, useSelector } from "react-redux";
import { performChargeFetchAction } from "app/store/admin/setup/charge/chargeActions";

const FilterForm = ({ setFilterFormData }) => {
  const [chargeOptions, setChargeOptions] = useState([]);
  const dispatch = useDispatch();

  useEffect(() => {
    performChargeFetchAction(dispatch, { pageSize: 1000, pageNumber: 1 });
  }, [dispatch]);

  const { charges } = useSelector((state) => state.getCharges);

  useEffect(() => {
    const new_options =
      charges?.contents
        ?.filter(
          (e) =>
            e.chargeName === "Annual Management Fee (AMF)" ||
            e.chargeName === "De-mat A/c Renewal Fee"
        )
        ?.map((x) => ({
          value: x.chargeId,
          label: x.chargeName,
          type: x.chargeType,
        })) ?? [];

    setChargeOptions(new_options);
  }, [charges]);
  const data = [
    {
      type: "component",
      name: "clientId",
      label: "Client",
      componentName: "clientNameSelect",
    },

    {
      type: "component",
      name: "portfolioProductId",
      label: "Portfolio Product",
      componentName: "portfolioProductSelect",
    },
    {
      type: "select",
      name: "chargeId",
      label: "Charge",
      options: chargeOptions,
    },
    {
      name: { from: "dateFrom", to: "dateTo" },
      label: "Expiration Date",
      type: "dateRange",
      peekPrevious: false,
      peekNext: true,
      // defaultSelected: "nextWeek",
    },
    // {
    //   type: "date",
    //   name: "dateFrom",
    //   label: "Exipration Date From",
    // },
    // {
    //   type: "date",
    //   name: "dateTo",
    //   label: "Expiration Date To",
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

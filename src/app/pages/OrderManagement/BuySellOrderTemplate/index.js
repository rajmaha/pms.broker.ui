import React from "react";

import { Wrapper } from "app/components/Layout";
import TabMenu from "app/components/TabMenu";

import { useQuerySearch } from "app/shared/hooks";

import Approved from "./Approved";
import ClientStockDetails from "./ClientStockDetails";
import FilterForm from "./FilterForm";
import OrderList from "./OrderList";
import ClientStockDetailsSells from "./clientStockSells";
import FilterFormSell from "./FilterFormSell";

const Order = ({ authId, direction = 2, apiSell, apiBuy }) => {
  const { tab } = useQuerySearch();

  const [filterFormData, setFilterFormData] = React.useState({});
  const [activeTabIndex, setActiveTabIndex] = React.useState(tab ?? 1);
  return (
    <Wrapper>
      {apiBuy && (
        <FilterForm
          setFilterFormData={setFilterFormData}
          activeTabIndex={activeTabIndex}
        />
      )}
      {apiSell && (
        <FilterFormSell
          setFilterFormData={setFilterFormData}
          activeTabIndex={activeTabIndex}
        />
      )}
      <TabMenu
        authId={authId}
        onPanelChange={({ index }) => setActiveTabIndex(index)}
        defaultActiveIndex={tab ?? 1}
      >
        <TabMenu.Panel label="Client/Stock Details">
          {apiSell && (
            <ClientStockDetailsSells
              filterFormData={filterFormData}
              authId={authId}
              direction={direction}
              // apiSell={apiSell}
            />
          )}

          {apiBuy && (
            <ClientStockDetails
              filterFormData={filterFormData}
              authId={authId}
              direction={direction}
              // apiSell={apiSell}
            />
          )}
        </TabMenu.Panel>
        <TabMenu.Panel label="Order List">
          <OrderList
            filterFormData={filterFormData}
            authId={authId}
            direction={direction}
          />
        </TabMenu.Panel>
        <TabMenu.Panel label="Approved Orders">
          <Approved
            filterFormData={filterFormData}
            authId={authId}
            direction={direction}
          />
        </TabMenu.Panel>
      </TabMenu>
    </Wrapper>
  );
};

export default Order;

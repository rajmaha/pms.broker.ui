import React from "react";

import TabMenu from "app/components/TabMenu";
import { useQuerySearch } from "app/shared/hooks";

import Approved from "./Approved";
import ApprovalPending from "./ApprovalPending";
import FilterForm from "./FilterForm";
import StockWithdraw from "./StockWithdraw";

const StockWithdrawalList = ({ authId }) => {
  const [filterFormData, setFilterFormData] = React.useState({});
  const { tab } = useQuerySearch();
  const [activeTab, setActiveTab] = React.useState(tab ?? 1);

  return (
    <>
      <FilterForm setFilterFormData={setFilterFormData} activeTab={activeTab} />
      <TabMenu
        defaultActiveIndex={tab ?? 1}
        onPanelChange={({ index }) => setActiveTab(index)}
      >
        <TabMenu.Panel label="Stock WithDrawal">
          <StockWithdraw authId={authId} filterFormData={filterFormData} />
        </TabMenu.Panel>
        <TabMenu.Panel label="Approval Pending">
          <ApprovalPending authId={authId} filterFormData={filterFormData} />
        </TabMenu.Panel>
        <TabMenu.Panel label="Approved">
          <Approved authId={authId} filterFormData={filterFormData} />
        </TabMenu.Panel>
      </TabMenu>
    </>
  );
};

export default StockWithdrawalList;

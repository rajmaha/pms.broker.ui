import React from "react";

import TabMenu from "app/components/TabMenu";
import { useQuerySearch } from "app/shared/hooks";

import Approved from "./Approved";
import ApprovalPending from "./ApprovalPending";
import CashWithdrawal from "./CashWithdrawal";
import FilterForm from "./FilterForm";

const CashWithdrawalList = ({ authId }) => {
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
        <TabMenu.Panel label="Cash WithDrawal">
          <CashWithdrawal authId={authId} filterFormData={filterFormData} />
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

export default CashWithdrawalList;

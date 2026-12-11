import React from "react";

import TabMenu from "app/components/TabMenu";
import { Wrapper } from "app/components/Layout";

import { useQuerySearch } from "app/shared/hooks";

import ExitList from "./ExitList";
import Approved from "./Approved";
import ApprovalPending from "./ApprovalPending";
import FilterForm from "./FilterForm";

const Exit = ({ authId }) => {
  const [filterFormData, setFilterFormData] = React.useState({});

  const { tab } = useQuerySearch();
  const [activePanel, setActivePanel] = React.useState(tab ?? 1);
  return (
    <Wrapper>
      <FilterForm
        setFilterFormData={setFilterFormData}
        activePanel={activePanel}
      />

      <TabMenu
        defaultActiveIndex={tab ?? 1}
        onPanelChange={({ index }) => setActivePanel(index)}
      >
        <TabMenu.Panel label="Exit List">
          <ExitList authId={authId} filterFormData={filterFormData} />
        </TabMenu.Panel>
        <TabMenu.Panel label="Approval Pending">
          <ApprovalPending authId={authId} filterFormData={filterFormData} />
        </TabMenu.Panel>

        <TabMenu.Panel authId={authId} label="Approved">
          <Approved filterFormData={filterFormData} authId={authId} />
        </TabMenu.Panel>
      </TabMenu>
    </Wrapper>
  );
};

export default Exit;

import React, { useState } from "react";

import { Wrapper } from "app/components/Layout";

import FilterForm from "./FilterForm";
// import { componentId } from "app/authorization";

import TabMenu from "app/components/TabMenu";
import { useQuerySearch } from "app/shared/hooks";

import ExpirationList from "./ExpirationList";
import ApprovedList from "./ApprovedList";
import ApprovalPendingExpiredList from "./ApprovalPendingExpiredList";

const ChargeExpiration = ({ authId }) => {
  const [filterFormData, setFilterFormData] = useState({});
  const { tab } = useQuerySearch();

  return (
    <Wrapper>
      <FilterForm setFilterFormData={(data) => setFilterFormData(data)} />
      <TabMenu defaultActiveIndex={tab ?? 1} authId={authId}>
        <TabMenu.Panel label="Expiration List">
          <ExpirationList filterFormData={filterFormData} authId={authId} />
        </TabMenu.Panel>
        <TabMenu.Panel label="Approval Pending Expired List">
          <ApprovalPendingExpiredList
            filterFormData={filterFormData}
            authId={authId}
          />
        </TabMenu.Panel>
        <TabMenu.Panel
          label="Approved Expired List"
          // componentId={componentId.APPROVE}
        >
          <ApprovedList filterFormData={filterFormData} authId={authId} />
        </TabMenu.Panel>
      </TabMenu>
    </Wrapper>
  );
};

export default ChargeExpiration;

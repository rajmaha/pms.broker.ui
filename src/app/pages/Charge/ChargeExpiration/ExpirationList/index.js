import React from "react";

import Table from "app/components/Table";
import { fetchChargeExpirationApi } from "api/charge";
import { getDateOffset } from "app/utils";
import { useFetchApi } from "hooks";

const ExpirationList = ({ authId, filterFormData }) => {
  const { data, changePage, changePageSize, filter } = useFetchApi({
    api: fetchChargeExpirationApi,
    defaultFilterData: filterFormData,
    params: {
      ExpirationType: 1,
      isRenew: false,
      dateFrom: filterFormData?.dateFrom ?? getDateOffset({ date: +2 }),
      dateTo: filterFormData?.dateTo ?? getDateOffset({ date: 7 }),
    },
  });

  React.useEffect(() => {
    filter({
      ...filterFormData,
      ExpirationType: 1,
      isRenew: false,
      dateFrom: filterFormData?.dateFrom ?? getDateOffset({ date: +2 }),
      dateTo: filterFormData?.dateTo ?? getDateOffset({ date: 7 }),
    });
  }, [filter, filterFormData]);

  const columns = [
    { title: "SN", type: "index" },
    { title: "Client Name", field: "clientName" },
    { title: "Portfolio Account Number", field: "portfolioAccountNumber" },
    { title: "Portfolio Product", field: "productName" },
    { title: "Expiration Date", type: "date", field: "expirationDate" },
    { title: "Charge", field: "chargeName" },
    { title: "Remaining Days", field: "remainingDays" },
    { title: "Amount", field: "amount", type: "amount" },
  ];

  const tableData = React.useMemo(() => {
    return data?.contents?.map((e) => {
      return {
        ...e,
      };
    });
  }, [data]);

  return (
    <>
      <span className="small">
        * Contains the List of Charge Expiring on coming days (default 1 week)
      </span>
      <Table
        columns={columns}
        authId={authId}
        data={tableData}
        onPageChange={(n) => changePage(n)}
        totalPage={data?.totalPages}
        totalRecords={data?.totalRecords}
        currentPage={data?.currentPage}
        onPageSizeChange={(n) => changePageSize(n)}
      />
    </>
  );
};

export default ExpirationList;

import React, { useState } from "react";
import { useDispatch } from "react-redux";
import { useHistory } from "react-router";

import { deleteChargeExpiration, fetchChargeExpirationApi } from "api/charge";

import Table from "app/components/Table";
import AddRemarksModal from "app/components/ConfirmationModal/AddRemarksModal";
import ChargeDepositModal from "app/components/ChargeDepositModal";
import Protected, { componentId } from "app/authorization";
import { useFetchApi } from "hooks";

const AMC_DMAT_REPORT_URL = "/app/reports/charge-reports?tab=3";
const ButtonRender = () => {
  const history = useHistory();

  return (
    <div className="row justify-content-end">
      <div className="text-right">
        <button
          className="btn btn-info btn-sm m-2"
          onClick={() => history.push(AMC_DMAT_REPORT_URL)}
        >
          View Reports
        </button>
      </div>
    </div>
  );
};
const modalInit = { open: false, data: null };

const ApprovedList = ({ authId, filterFormData }) => {
  const { data, changePage, changePageSize, getData, filter } = useFetchApi({
    api: fetchChargeExpirationApi,
    defaultFilterData: filterFormData,
    params: {
      // ExpirationType: 2, /** ? for curtian time */
      isRenew: true,
      dateFrom: filterFormData?.dateFrom,
      dateTo: filterFormData?.dateTo,
    },
  });

  React.useEffect(() => {
    filter(filterFormData);
  }, [filter, filterFormData]);

  const dispatch = useDispatch();

  const [deleteModal, setDeleteModal] = useState({ ...modalInit });
  const [depositModal, setDepositModal] = useState({ ...modalInit });

  const columns = [
    { title: "SN", type: "index" },
    { title: "Client Name", field: "clientName" },
    { title: "Portfolio Account Number", field: "portfolioAccountNumber" },
    { title: "Portfolio Product", field: "productName" },
    { title: "Expired Date", type: "date", field: "transactionDate" },
    { title: "Expiration Date", type: "date", field: "expirationDate" },
    { title: "Charge", field: "chargeName" },
    { title: "Remaining Days", field: "remainingDays" },
    { title: "Amount", field: "amount", type: "amount" },
    { title: "Bank Deposit", field: "depositRender" },
    {
      title: "Action",
      type: "action",
      actions: [
        {
          title: "delete",
          icon: "delete",
          onClick: (rowData) => {
            setDeleteModal({ open: true, data: rowData.transactionId + "" });
          },
        },
      ],
    },
  ];

  const tableData = React.useMemo(() => {
    return data?.contents?.map((x) => {
      return {
        ...x,
        depositRender: () => {
          if (!x.amount) return "N/A";
          if (!x.bankDeposit?.length)
            return (
              <Protected authId={authId} componentId={componentId.DEPOSIT}>
                <button
                  className="btn btn-sm btn-primary"
                  onClick={() => setDepositModal({ data: x, open: true })}
                >
                  Deposit to Bank
                </button>
              </Protected>
            );
          else
            return (
              <>
                <p className="tab__space"> Deposit Bank : </p>
                {x.bankDeposit?.[0]?.bankName} <br />
                <p className="tab__space"> Account Number : </p>
                {x.bankDeposit?.[0]?.accountNumber} <br />
                <p className="tab__space"> Deposit date: </p>
                {x.bankDeposit?.[0]?.depositDate} <br />
              </>
            );
        },
      };
    });
  }, [data, authId]);

  return (
    <>
      <span className="small">
        * Contains the List of Approved Charge Expired prior to this day
        (default previous 1 week)
      </span>
      <AddRemarksModal
        show={deleteModal.open}
        onClose={() => setDeleteModal({ ...modalInit })}
        onConfirm={({ remarks }) => {
          dispatch(deleteChargeExpiration(deleteModal?.data, remarks)).then(
            () => {
              setDeleteModal({ ...modalInit });
              getData();
            }
          );
        }}
      />
      {depositModal.open && (
        <ChargeDepositModal
          show={depositModal.open}
          isClientBankDeposit={depositModal?.data?.isClientBankDeposit}
          date={depositModal?.data?.bankDepositDetails?.depositDate}
          handleClose={() => {
            setDepositModal({ ...modalInit });
            getData();
          }}
          id={depositModal.data?.transactionId}
          data={depositModal.data}
          accountNumber={depositModal?.data?.bankDepositDetails?.accountNumber}
        />
      )}
      <ButtonRender />
      <Table
        columns={columns}
        authId={authId}
        data={tableData}
        onPageChange={(n) => changePage(n)}
        totalPage={data?.totalPages}
        totalRecords={data.totalRecords}
        current={data?.currentPage}
        onPageSizeChange={(n) => changePageSize(n)}
      />
    </>
  );
};

export default ApprovedList;

import React, { useState, useCallback } from "react";
import Table from "app/components/Table";
import { useDispatch } from "react-redux";
import { useHistory } from "react-router";

import {
  fetchPerformanceFeeCalculation,
  deletePerformanceFeeCalculation,
} from "api/PerformanceFeeCalculation";
import { CONSTANT } from "common/static";
import { getTodaysDate } from "app/utils";
import Protected, { componentId } from "app/authorization";
import ChargeDepositModal from "app/components/ChargeDepositModal";
import AddRemarksModal from "app/components/ConfirmationModal/AddRemarksModal";

const PERFORMANCE_REPORT_URL = "/app/reports/charge-reports?tab=4";
const ButtonRender = () => {
  const history = useHistory();

  return (
    <div className="row justify-content-end">
      <div className="text-right">
        <button
          className="btn btn-info btn-sm m-2"
          onClick={() => history.push(PERFORMANCE_REPORT_URL)}
        >
          View Reports
        </button>
      </div>
    </div>
  );
};

const modalInit = { open: false, data: null };
const Approved = ({ filterFormData, authId }) => {
  const dispatch = useDispatch();
  const [data, setData] = React.useState({ contents: [] });

  const [pageSize, setPageSize] = useState(CONSTANT.DEFAULT_PAGE_SIZE);
  const [pageNumber, setPageNumber] = useState(1);

  const [deleteModal, setDeleteModal] = useState({ ...modalInit });
  const [depositModal, setDepositModal] = useState({ ...modalInit });

  const getPerformanceFeeCalculation = useCallback(() => {
    dispatch(
      fetchPerformanceFeeCalculation({
        ...filterFormData,
        pageSize,
        pageNumber,
        isApproved: true,
      })
    ).then((res) => setData(res));
  }, [dispatch, filterFormData, pageSize, pageNumber]);

  React.useEffect(() => {
    getPerformanceFeeCalculation();
  }, [getPerformanceFeeCalculation]);

  const columns = [
    { title: "S.N", type: "index" },
    { title: "Client Name", field: "client" },
    { title: "Portfolio Account Number", field: "portfolioAccNo" },
    {
      title: `Portfolio on (${getTodaysDate()})`,
      field: "portfolioValue",
      type: "amount",
    },
    { title: "Performance Fee", field: "pfAmount", type: "amount" },
    { title: "Initial Investment", field: "initialInvestment" },
    { title: "Hurdle Rate", field: "hurdleRate", type: "percent" },
    {
      title: "Portfolio Hurdle Amount",
      field: "hurdleAmount",
      type: "amount",
    },
    { title: "Date", field: "calculatedDate", type: "date" },
    { title: "Bank Deposit", field: "depositRender" },
    {
      title: "Action",
      type: "action",
      actions: [
        {
          title: "Delete",
          icon: "delete",
          onClick: (rowData) => {
            setDeleteModal({ open: true, data: rowData.id });
          },
        },
      ],
    },
  ];

  const tableData = React.useMemo(() => {
    return data.contents?.map((x) => {
      return {
        ...x,
        client: x?.clientName,
        portfolioAccNo: x?.portfolioAccount?.portfolioAccountNumber,
        initialInvestment: x?.portfolioAccount.investmentAmount,
        hurdleRate: x?.portfolioAccount.hurdleRate,
        depositRender: () => {
          if (!x.pfAmount) return "N/A";
          if (!x.bankDepositDetails?.length)
            return (
              <Protected authId={authId} componentId={componentId.DEPOSIT}>
                <button
                  className="btn btn-sm btn-primary"
                  onClick={() => {
                    setDepositModal({ data: x, open: true });
                  }}
                >
                  Deposit to Bank
                </button>
              </Protected>
            );
          else
            return (
              <>
                <p className="tab__space"> Deposit Bank : </p>
                {x.bankDepositDetails?.[0]?.bankName} <br />
                <p className="tab__space"> Account Number : </p>
                {x.bankDepositDetails?.[0]?.accountNumber} <br />
                <p className="tab__space"> Deposit date: </p>
                {x.bankDepositDetails?.[0]?.depositDate} <br />
              </>
            );
        },
      };
    });
  }, [data.contents]);

  return (
    <>
      {deleteModal.open && (
        <AddRemarksModal
          show={deleteModal.open}
          onClose={() => setDeleteModal({ ...modalInit })}
          onConfirm={({ remarks }) => {
            dispatch(
              deletePerformanceFeeCalculation(deleteModal?.data, remarks)
            ).then(() => {
              getPerformanceFeeCalculation();
              setDeleteModal({ ...modalInit });
            });
          }}
        />
      )}
      {depositModal.open && (
        <ChargeDepositModal
          show={depositModal.open}
          handleClose={() => {
            setDepositModal({ ...modalInit });
            getPerformanceFeeCalculation();
          }}
          isClientBankDeposit={depositModal?.data?.isClientBankDeposit}
          data={depositModal?.data}
          id={depositModal.data?.portfolioTransactionId}
          accountNumber={depositModal?.data?.bankDepositDetails?.accountNumber}
        />
      )}
      <ButtonRender />
      <Table
        columns={columns}
        data={tableData}
        uniqueId={"id"}
        authId={authId}
        totalPage={data.totalPages}
        currentPage={data.currentPage}
        totalRecords={data.totalRecords}
        onPageChange={(n) => setPageNumber(n)}
        onPageSizeChange={(n) => setPageSize(n)}
      />
    </>
  );
};

export default Approved;

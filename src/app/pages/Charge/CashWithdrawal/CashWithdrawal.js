import React, { useState, useEffect, useCallback } from "react";
import Table from "app/components/Table";
import { useDispatch } from "react-redux";
import { fetchPortfolioTransactionsBalanceForWithdraw } from "api/portfolioTransactions";
import { CONSTANT } from "common/static";
import CashWithdrawModal from "./CashWithdrawModal";
import * as id from "app/authorization/componentId";
const modalInit = { open: false, data: [] };

const CashWithdrawal = ({ authId, filterFormData }) => {
  const [cashWithdrawModel, setCashWithdrawModel] = useState({
    ...modalInit,
  });
  const [pageSize, setPageSize] = React.useState(CONSTANT.DEFAULT_PAGE_SIZE);
  const [pageNumber, setPageNumber] = useState(1);

  const dispatch = useDispatch();

  const [cashWithdrawListData, setCashWithdrawListData] = useState([]);
  const [totalPage, setTotalPage] = useState();
  const [totalRecords, setTotalRecords] = useState([]);
  const fetchCashWithdrawList = useCallback(
    () =>
      dispatch(
        fetchPortfolioTransactionsBalanceForWithdraw({
          pageSize: pageSize,
          pageNumber: pageNumber,
          ...filterFormData,
        })
      ).then((res) => {
        setCashWithdrawListData(res.contents);
        setTotalPage(res.totalPages);
        setTotalRecords(res.totalRecords);
      }),
    [dispatch, pageNumber, pageSize, filterFormData]
  );
  useEffect(() => {
    fetchCashWithdrawList();
  }, [fetchCashWithdrawList]);

  const date = new Date().toLocaleDateString();

  const columns = [
    { title: "S.N", type: "index" },
    { title: "Client Name", field: "clientName" },
    { title: "Portfolio Account Number", field: "portfolioAccNo" },
    { title: "Portfolio Product", field: "portfolioProduct" },
    { title: "Initial Investment", type: "amount", field: "initialInvestment" },
    { title: "Available Cash Balance", type: "amount", field: "cashBalance" },
    { title: "Growth", type: "amount", field: "growth" },
    {
      title: `Net Portfolio Value on ${date}`,
      type: "amount",
      field: "netPortfolioValue",
    },
    {
      title: "Actions",
      type: "action",
      field: "actionField",
    },
  ];

  const tableData = cashWithdrawListData?.map((indData) => {
    return {
      ...indData,
      portfolioAccountId: indData?.porftolioAccountId,
      clientName: `${indData?.clietName}`,
      portfolioAccNo: indData?.portfolioAccountNo,
      portfolioProduct: indData?.portfolioProductName,
      initialInvestment: indData?.initialDeposit,
      growth: indData?.growth,
      netPortfolioValue: indData?.netPortfolioValue,
      actionField: {
        actions: [
          {
            title: "Withdraw",
            icon: (rowData) => (
              <button
                onClick={() => {
                  setCashWithdrawModel({ open: true, data: rowData });
                }}
                className="btn btn-info px-2 btn-icon"
                data-toggle="tooltip"
                title="Withdraw"
              >
                Withdraw
              </button>
            ),
            componentId: id.CREATE,
          },
        ],
      },
    };
  });

  return (
    <>
      {/* <div className="row">
        <div className="col-md-12 text-right">
          <button
            className="btn btn-primary btn-sm mr-1"
            type="reset"
            onClick={() => history.push(CASH_WITHDRAWAL_REPORT_URL)}
          >
            View Reports
          </button>
        </div>
      </div> */}

      <Table
        columns={columns}
        data={tableData}
        authId={authId}
        totalPage={totalPage}
        totalRecords={totalRecords}
        onPageChange={(n) => setPageNumber(n)}
        onPageSizeChange={(n) => setPageSize(n)}
      />

      {cashWithdrawModel.open && (
        <CashWithdrawModal
          show={cashWithdrawModel.open}
          handleClose={() => setCashWithdrawModel({ ...modalInit })}
          data={cashWithdrawModel.data}
          onSuccess={fetchCashWithdrawList}
        />
      )}
    </>
  );
};

export default CashWithdrawal;

import React, { useState, useEffect, useCallback } from "react";
import Table from "app/components/Table";
import { useDispatch } from "react-redux";
import {
  approveCashWithdraw,
  fetchCashWithdraw,
} from "api/portfolioTransactions";
import { CONSTANT } from "common/static";
import Protected, { componentId } from "app/authorization";

const CashWithdrawal = ({ authId, filterFormData }) => {
  const [selected, setSelected] = React.useState();

  const [pageSize, setPageSize] = React.useState(CONSTANT.DEFAULT_PAGE_SIZE);
  const [pageNumber, setPageNumber] = useState(1);

  const dispatch = useDispatch();

  const [data, setData] = useState({ contents: [] });

  const fetchUnapprovedCashWithdraw = useCallback(
    () =>
      dispatch(
        fetchCashWithdraw({
          pageSize: pageSize,
          pageNumber: pageNumber,
          isApproved: false,
          ...filterFormData,
        })
      ).then((res) => {
        setData(res);
      }),
    [dispatch, pageNumber, pageSize, filterFormData]
  );
  useEffect(() => {
    fetchUnapprovedCashWithdraw();
  }, [fetchUnapprovedCashWithdraw]);

  const columns = [
    { title: "SN", type: "index" },
    { title: "Client Name", field: "clientName" },
    { title: "Portfolio Account Number", field: "portfolioAccNo" },
    { title: "Portfolio Product", field: "protfolioProduct" },
    { title: "Withdrawal Date", type: "date", field: "withdrawalDate" },
    { title: "Withdrawal Type", field: "withdrawalType" },
    { title: "Withdrawal Amount", type: "amount", field: "withDrawalAmount" },
    { title: "Withdrawal Charge", field: "withdrawalCharge", type: "percent" },
    { title: "Waiver Amount", field: "waiver", type: "amount" },
    { title: "Refundable Amount", field: "refundableAmount", type: "amount" },
  ];
  const tableData = React.useMemo(() => {
    return data.contents?.map((x, i) => {
      const { portfolioAccountDTO: portfolio } = x;
      const clientName = portfolio.clientName;
      return {
        ...x,
        clientName,
        portfolioAccNo: portfolio.portfolioAccountNumber,
        protfolioProduct: portfolio.portfolioProductName,
        withdrawalDate: x?.transactionDate,
        withdrawalType: x?.transactionType,
        refundableAmount: x?.refundableAmount,
        withDrawalAmount: x.withdrawalAmount,
        waiver: x.waiverAmount,
        withdrawalCharge: x.withdrawalCharge,
      };
    });
  }, [data]);

  const approve = () => {
    dispatch(approveCashWithdraw(selected)).then((res) => {
      setSelected();
      fetchUnapprovedCashWithdraw();
    });
  };
  const ApproveButton = () => (
    <Protected authId={authId} componentId={componentId.APPROVE}>
      <div className="row">
        <div className="col-md-12 text-right">
          <button
            className="btn btn-primary btn-sm mr-1"
            type="reset"
            onClick={approve}
          >
            Approve
          </button>
        </div>
      </div>
    </Protected>
  );
  return (
    <>
      <ApproveButton />
      <Table
        columns={columns}
        data={tableData}
        authId={authId}
        totalPage={data.totalPages}
        totalRecords={data.totalRecords}
        onPageChange={(n) => setPageNumber(n)}
        onSelect={(n) => setSelected(n)}
        uniqueId="transactionGroupId"
        onPageSizeChange={(n) => setPageSize(n)}
      />
      <ApproveButton />
    </>
  );
};

export default CashWithdrawal;

import React, { useState, useEffect, useCallback } from "react";
import Table from "app/components/Table";
import { useDispatch } from "react-redux";
import {
  deleteStockWithdrawal,
  approveStockWithdraw,
  fetchStockWithdraw,
} from "api/portfolioTransactions";
import { CONSTANT } from "common/static";
import Protected, { componentId } from "app/authorization";
import StockDetailsModal from "./StockDetial";
import AddRemarksModal from "app/components/ConfirmationModal/AddRemarksModal";
const modalInit = { open: false, data: [] };

const StockWithdrawPending = ({ authId, filterFormData }) => {
  const [selected, setSelected] = React.useState();

  const [pageSize, setPageSize] = React.useState(CONSTANT.DEFAULT_PAGE_SIZE);
  const [pageNumber, setPageNumber] = useState(1);
  const [stockDetialModal, setStockDetialModal] = useState({ ...modalInit });
  const [deleteModal, setDeleteModal] = useState({ ...modalInit });

  const dispatch = useDispatch();

  const [data, setData] = useState({ contents: [] });

  const fetchUnapprovedCashWithdraw = useCallback(
    () =>
      dispatch(
        fetchStockWithdraw({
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
    { title: "Portfolio Product", field: "portfolioProduct" },
    { title: "Available Quantity", field: "totalStockQuantity" },

    { title: "Transaction Date", type: "date", field: "transactionDate" },
    { title: "Transaction Type", field: "transactionType" },
    // { title: "Withdrawal Amount", type: "amount", field: "withDrawalAmount" },
    { title: "Withdrawal Charge", field: "withdrawalCharge", type: "percent" },
    { title: "Waiver Amount", field: "waiverAmount", type: "amount" },
    { title: "Refundable Amount", field: "refundableAmount", type: "amount" },
  ];
  const tableData = React.useMemo(() => {
    return data.contents?.map((x, i) => {
      return {
        ...x,
        u: JSON.stringify(x),
        clientName: x?.portfolioAccountDTO?.clientName,
        portfolioAccNo: x?.portfolioAccountDTO?.portfolioAccountNumber,
        totalStockQuantity: () => (
          <span
            className="link"
            onClick={() => {
              setStockDetialModal({ open: true, data: x });
            }}
          >
            {x.totalStockQuantity}
          </span>
        ),
      };
    });
  }, [data]);

  const approve = () => {
    dispatch(approveStockWithdraw(selected)).then((res) => {
      setSelected();
      fetchUnapprovedCashWithdraw();
    });
  };

  const handleDelete = (remarks) => {
    dispatch(deleteStockWithdrawal(selected.join(","), remarks)).then((res) => {
      setSelected();
      fetchUnapprovedCashWithdraw();
      // console.log(res);
    });
    setDeleteModal({ ...modalInit });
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
          <button
            className="btn btn-danger btn-sm mr-1"
            type="reset"
            onClick={() => setDeleteModal({ open: true })}
          >
            Reject
          </button>
        </div>
      </div>
    </Protected>
  );
  // console.log(selected);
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
        selectedRows={selected}
        uniqueId="transactionGroupId"
        onPageSizeChange={(n) => setPageSize(n)}
      />
      {deleteModal && (
        <AddRemarksModal
          show={deleteModal.open}
          onClose={() => setDeleteModal({ ...modalInit })}
          onConfirm={({ remarks }) => handleDelete(remarks)}
        />
      )}
      <ApproveButton />
      {stockDetialModal.open && (
        <StockDetailsModal
          show={stockDetialModal.open}
          handleClose={() => setStockDetialModal({ ...modalInit })}
          data={stockDetialModal.data}
        />
      )}
    </>
  );
};

export default StockWithdrawPending;

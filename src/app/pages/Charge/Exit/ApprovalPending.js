import React, { useState, useEffect, useCallback } from "react";
import { useDispatch } from "react-redux";

import { CONSTANT } from "common/static";
import Table from "app/components/Table";

import Protected, { componentId } from "app/authorization";

import {
  approveExit,
  fetchExitApproval,
  rejectExit,
} from "api/portfolioTransactions";
import AddRemarksModal from "app/components/ConfirmationModal/AddRemarksModal";

const modalInit = { open: false, data: null };
const ExitList = ({ authId, filterFormData }) => {
  const [data, setData] = useState({ contents: [] }); //
  const [pageSize, setPageSize] = useState(CONSTANT.DEFAULT_PAGE_SIZE);
  const [pageNumber, setPageNumber] = useState(1);

  const [selected, setselected] = useState(1);

  const [rejectModal, setRejectModal] = React.useState({ ...modalInit });

  const dispatch = useDispatch();

  const columns = [
    { title: "S.N", type: "index" },
    { title: "Client Name", field: "clientNameRender" },
    { title: "Portfolio Account Number", field: "portfolioAccNo" },
    { title: "Portfolio Product", field: "productName" },
    { title: "Exit Date", type: "date", field: "exitDate" },
    { title: "Exit Type", field: "exitType" },
    { title: "Exit Fee", field: "exitFeeCalculated" },
    { title: "Refundable AMF", type: "amount", field: "amcRefund" },
    { title: "Receivable", field: "receivable", type: "amount" },
    { title: "Payable", field: "payable", type: "amount" },
    { title: "Reject", field: "rejectRender" },
  ];

  const fetchApprovalPendingExit = useCallback(
    () =>
      dispatch(
        fetchExitApproval({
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
    fetchApprovalPendingExit();
  }, [fetchApprovalPendingExit]);

  const approve = () => {
    dispatch(approveExit(selected)).then(() => {
      fetchApprovalPendingExit();
    });
  };

  const tableData = data?.contents.map((e) => {
    const clientNameRender = e?.clientName;
    return {
      ...e,
      clientNameRender,
      portfolioAccNo: e.portfolioAccountNumber,
      receivable: e.portfolioDetails?.netReceivable,
      payable: e.portfolioDetails?.netPayable,
      exitFeeCalculated: e.exitFee - e.wavierAmount,
      rejectRender: () => (
        <>
          <Protected authId={authId} componentId={componentId.APPROVE}>
            <button
              onClick={() => {
                setRejectModal({ open: true, data: e.id });
              }}
              className="btn btn-sm btn-danger px-2 mr-2 text-left"
            >
              Reject
            </button>
          </Protected>
        </>
      ),
    };
  });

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
      {rejectModal.open && (
        <AddRemarksModal
          show={rejectModal.open}
          onClose={() => setRejectModal({ ...modalInit })}
          title="Reject"
          btnText={{ confirm: "Reject", reject: "Cancel" }}
          onConfirm={({ remarks }) => {
            const rejectData = { id: rejectModal.data, remarks };
            dispatch(rejectExit(rejectData)).then(() => {
              setRejectModal({ ...modalInit });
              fetchApprovalPendingExit();
            });
          }}
        />
      )}
      <div className="mt-4">
        <ApproveButton />
        <Table
          title="Approval Pending"
          columns={columns}
          authId={authId}
          data={tableData}
          onPageChange={(n) => setPageNumber(n)}
          totalPage={data.totalPages}
          currentPage={data.currentPage}
          totalRecords={data.totalRecords}
          onPageSizeChange={(n) => setPageSize(n)}
          onSelect={(n) => setselected(n)}
          uniqueId="id"
        />
        <ApproveButton />
      </div>
    </>
  );
};

export default ExitList;

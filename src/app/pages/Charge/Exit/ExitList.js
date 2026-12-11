import React, { useState, useEffect, useCallback } from "react";
import { useDispatch } from "react-redux";

import { CONSTANT } from "common/static";
import Table from "app/components/Table";

import { fetchPortfolioAccountsExpired } from "api/portfolioAccounts";
import Protected, { componentId } from "app/authorization";

import PreMatureExitModal from "./PreMatureExitModal";
import MatureExitModal from "./MatureExitModal";

const modalInit = { open: false, data: null };
const ExitList = ({ authId, filterFormData }) => {
  const [preMatureExitModal, setpreMatureExitModal] = useState({
    ...modalInit,
  });
  const [matureExitModal, setMatureExitModal] = useState({
    ...modalInit,
  });
  const [data, setData] = useState({ contents: [] });
  const [pageSize, setPageSize] = useState(CONSTANT.DEFAULT_PAGE_SIZE);
  const [pageNumber, setPageNumber] = useState(1);

  const dispatch = useDispatch();
  const today = new Date();

  const columns = [
    { title: "S.N", type: "index" },
    { title: "Client Name", field: "clientNameRender" },
    { title: "Portfolio Account Number", field: "portfolioAccNo" },
    { title: "Portfolio Product", field: "portfolioProduct" },
    { title: "Maturity Date", type: "date", field: "maturityDate" },
    { title: "Receivable", field: "receivable", type: "amount" },
    { title: "Payable", field: "payable", type: "amount" },
    { title: "Action", field: "viewRender" },
  ];

  const fetchExpiredPortfolioAccounts = useCallback(
    () =>
      dispatch(
        fetchPortfolioAccountsExpired({
          pageSize: pageSize,
          pageNumber: pageNumber,
          ...filterFormData,
        })
      ).then((res) => {
        setData(res);
      }),
    [dispatch, pageNumber, pageSize, filterFormData]
  );
  useEffect(() => {
    fetchExpiredPortfolioAccounts();
  }, [fetchExpiredPortfolioAccounts]);

  const tableData = data.contents?.map((e) => {
    const clientNameRender = e?.clientName;
    return {
      clientNameRender,
      portfolioAccNo: e.portfolioAccount?.portfolioAccountNumber,
      portfolioProduct: e?.productName,
      maturityDate: e?.maturityDate,
      productId: e?.productId,
      portfolioAccountId: e.portfolioAccount?.id,
      receivable: e.portfolioDetails.netReceivable,
      payable: e.portfolioDetails.netPayable,
      viewRender: () => (
        <>
          {new Date(e.maturityDate) > today ? (
            <Protected authId={authId} componentId={componentId.CREATE}>
              <button
                onClick={() => {
                  setpreMatureExitModal({ open: true, data: e });
                }}
                className="btn btn-sm bg-info px-2 mr-2 text-white"
                style={{ width: 115 }}
              >
                Pre-mature Exit
              </button>
            </Protected>
          ) : (
            <Protected authId={authId} componentId={componentId.CREATE}>
              <button
                onClick={() => {
                  setMatureExitModal({ open: true, data: e });
                }}
                className="btn btn-sm btn-primary px-2 mr-2 text-left"
                style={{ width: 115 }}
              >
                Close
              </button>
            </Protected>
          )}
        </>
      ),
    };
  });

  return (
    <>
      <div className="mt-4">
        <Table
          title="Client List"
          columns={columns}
          authId={authId}
          data={tableData}
          onPageChange={(n) => setPageNumber(n)}
          totalPage={data.totalPages}
          totalRecords={data.totalRecords}
          currentPage={data.currentPage}
          onPageSizeChange={(n) => setPageSize(n)}
        />
      </div>
      {preMatureExitModal.open && (
        <PreMatureExitModal
          show={preMatureExitModal.open}
          handleClose={() => setpreMatureExitModal({ ...modalInit })}
          data={preMatureExitModal.data}
          onExited={() => fetchExpiredPortfolioAccounts()}
        />
      )}
      {matureExitModal.open && (
        <MatureExitModal
          show={matureExitModal.open}
          handleClose={() => setMatureExitModal({ ...modalInit })}
          data={matureExitModal.data}
          onExited={() => fetchExpiredPortfolioAccounts()}
        />
      )}
    </>
  );
};

export default ExitList;

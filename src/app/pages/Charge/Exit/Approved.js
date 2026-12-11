import React, { useState, useEffect, useCallback } from "react";
import { useDispatch } from "react-redux";
import { useHistory } from "react-router";

import { CONSTANT } from "common/static";
import Protected, { componentId } from "app/authorization";
import { convertToBs, formatDate } from "app/utils";
import ActionRenderer from "app/components/Table/ActionRenderer";
import Pagination from "app/components/Table/Pagination";

import { deleteExit, fetchExitApproval } from "api/portfolioTransactions";
import AddRemarksModal from "app/components/ConfirmationModal/AddRemarksModal";
import ChargeDepositModal from "app/components/ChargeDepositModal";

const EXIT_REPORT_URL = "/app/reports/charge-reports?tab=1";
const ButtonRender = () => {
  const history = useHistory();

  return (
    <div className="row justify-content-end">
      <div className="text-right">
        <button
          className="btn btn-info btn-sm m-2"
          onClick={() => history.push(EXIT_REPORT_URL)}
        >
          View Reports
        </button>
      </div>
    </div>
  );
};

const modalInit = { open: false, data: null };
const ExitList = ({ authId, filterFormData }) => {
  const [data, setData] = useState({ contents: [] });
  const [pageSize, setPageSize] = useState(CONSTANT.DEFAULT_PAGE_SIZE);
  const [pageNumber, setPageNumber] = useState(1);

  const [deleteModal, setDeleteModal] = React.useState({ ...modalInit });
  const [depositModal, setDepositModal] = useState({ ...modalInit });

  const dispatch = useDispatch();
  const groupedData = data?.contents?.reduce((obj, value) => {
    // console.log({ value });
    const id = value?.transactionGroupId;
    const type = value?.portfolioProduct;
    if (obj[id]) {
      const prevData = obj[id]?.data;
      return {
        ...obj,
        [id]: { ...obj[id], data: [...prevData, { ...value, type }] },
      };
    }
    const dateAd = formatDate(value?.exitDate);
    return {
      ...obj,
      [id]: {
        dateAd,
        dateBs: convertToBs(dateAd),
        clientName: value?.clientName,
        portfolioAccNo: value.portfolioAccountNumber,
        portfolioProduct: value?.productName,
        data: [{ ...value, type }],
      },
    };
  }, {});
  console.log({ depositModal });

  const columns = [
    { title: "S.N", type: "index" },
    { title: "Client Name", field: "clientNameRender" },
    { title: "Portfolio Account Number", field: "portfolioAccNo" },
    { title: "Portfolio Product", field: "productName" },
    { title: "Exit Date", type: "date", field: "exitDate" },
    { title: "Type", field: "exitType" },
    { title: "Amount", field: "exitFeeCalculated" },
    // { title: "Refundable AMF", type: "amount", field: "amcRefund" },
    { title: "Receivable", field: "receivable", type: "amount" },
    { title: "Payable", field: "payable", type: "amount" },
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
  const deleteAction = {
    title: "Delete",
    icon: "delete",
    onClick: (rowData) => {
      setDeleteModal({ open: true, data: rowData.id });
    },
  };

  const fetchApprovedExit = useCallback(
    () =>
      dispatch(
        fetchExitApproval({
          pageSize: pageSize,
          pageNumber: pageNumber,
          isApproved: true,
          ...filterFormData,
        })
      ).then((res) => {
        setData(res);
      }),
    [dispatch, pageNumber, pageSize, filterFormData]
  );
  useEffect(() => {
    fetchApprovedExit();
  }, [fetchApprovedExit]);

  return (
    <>
      {deleteModal.open && (
        <AddRemarksModal
          show={deleteModal.open}
          onClose={() => {
            setDeleteModal({ ...modalInit });
          }}
          onConfirm={({ remarks }) => {
            dispatch(deleteExit(deleteModal.data, remarks)).then(() => {
              setDeleteModal({ ...modalInit });
              fetchApprovedExit();
            });
          }}
        />
      )}
      {depositModal.open && (
        <ChargeDepositModal
          show={depositModal.open}
          date={depositModal?.data?.billPayments[0]?.depositDate}
          accountNumber={depositModal?.data?.billPayments[0]?.accountNumber}
          handleClose={() => {
            setDepositModal({ ...modalInit });
            fetchApprovedExit();
          }}
          id={depositModal.data?.portfolioTransaction?.id}
          data={depositModal?.data}
          isClientBankDeposit={depositModal?.data?.isClientBankDeposit}
        />
      )}
      <ButtonRender />
      <div className="mt-1">
        <Pagination
          totalPage={data.totalPages}
          onPageChange={(n) => {
            setPageNumber(n);
          }}
          currentPage={pageNumber}
          totalRecords={data.totalRecords}
          onPageSizeChange={(n) => {
            setPageSize && setPageSize(n);
          }}
          pageSize={pageSize}
        />
        <div className="table-responsive mt-3">
          <table className={`custom__table table table-bordered`}>
            <thead>
              <tr>
                {columns?.map(({ type, title, render, ...c }, i) => {
                  if (type === "date") {
                    return (
                      <React.Fragment key={i}>
                        <th
                          scope="col"
                          data-toggle="tooltip"
                          className="pointer"
                          {...c}
                        >
                          {title} AD
                        </th>
                        <th
                          scope="col"
                          data-toggle="tooltip"
                          className="pointer"
                          {...c}
                        >
                          {title} BS
                        </th>
                      </React.Fragment>
                    );
                  }
                  return (
                    <th
                      style={{
                        width: `${
                          type === "action" || type === "index"
                            ? "20px"
                            : "auto"
                        }`,
                      }}
                      {...c}
                      key={i}
                    >
                      {(render && render()) || title}
                    </th>
                  );
                })}
              </tr>
            </thead>
            <tbody>
              {Object.values(groupedData)?.map((e, i) => {
                const length = e.data.length;
                return (
                  <React.Fragment key={i}>
                    <tr>
                      <td rowSpan={length + 1}>{++i}</td>
                      <td rowSpan={length + 1}>{e.clientName}</td>
                      <td rowSpan={length + 1}>{e.portfolioAccNo}</td>
                      <td rowSpan={length + 1}>{e.portfolioProduct}</td>
                      <td rowSpan={length + 1}>{e.dateAd}</td>
                      <td rowSpan={length + 1}>{e.dateBs}</td>
                    </tr>
                    {e.data.map((d, i) => {
                      const bankDeposit = d.billPayments.length ? true : false;
                      return (
                        <tr key={d.transactionNumber}>
                          <td>{d.amountType}</td>
                          {/* <td>{d.transactionType}</td> */}
                          <td>{d.amount}</td>
                          <td>{d?.portfolioDetails?.netReceivable}</td>
                          <td>{d?.portfolioDetails?.netPayable}</td>
                          <td>
                            {!bankDeposit &&
                              (d?.amount !== 0 ? (
                                <Protected
                                  authId={authId}
                                  componentId={componentId.DEPOSIT}
                                >
                                  <button
                                    className="btn btn-sm btn-primary"
                                    onClick={() => {
                                      console.log({ d });

                                      setDepositModal({ data: d, open: true });
                                    }}
                                  >
                                    Deposit to Bank
                                  </button>
                                </Protected>
                              ) : (
                                "N/A"
                              ))}
                            {bankDeposit && (
                              <button
                                className="btn btn-sm btn-warning"
                                onClick={() => {
                                  // console.log({ d });
                                  setDepositModal({ data: d, open: true });
                                }}
                              >
                                Deposited
                              </button>
                            )}
                          </td>
                          {i === 0 && (
                            <td rowSpan={length}>
                              <ActionRenderer
                                action={{
                                  ...deleteAction,
                                  onClick: () => deleteAction.onClick(d),
                                }}
                                data={e}
                                authId={authId}
                              />
                            </td>
                          )}
                        </tr>
                      );
                    })}
                  </React.Fragment>
                );
              })}
            </tbody>
          </table>
        </div>
        <Pagination
          totalPage={data.totalPages}
          totalRecords={data.totalRecords}
          onPageChange={(n) => {
            setPageNumber(n);
          }}
          currentPage={pageNumber}
          onPageSizeChange={(n) => {
            setPageSize && setPageSize(n);
          }}
          pageSize={pageSize}
        />
      </div>
    </>
  );
};

export default ExitList;

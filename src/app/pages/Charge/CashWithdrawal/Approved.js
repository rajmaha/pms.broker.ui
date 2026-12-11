import React, { useState, useEffect, useCallback } from "react";
import { useDispatch } from "react-redux";
import { useHistory } from "react-router";

import Protected, { componentId } from "app/authorization";
import ChargeDepositModal from "app/components/ChargeDepositModal";
import AddRemarksModal from "app/components/ConfirmationModal/AddRemarksModal";
import { convertToBs, formatDate } from "app/utils";
import ActionRenderer from "app/components/Table/ActionRenderer";
import Pagination from "app/components/Table/Pagination";
import { addWithDrawalPayment } from "api/payment";

import {
  fetchCashWithdraw,
  deleteCashWithdraw,
} from "api/portfolioTransactions";
import { CONSTANT } from "common/static";
import { depositWithDrawalChargeToBank } from "api/billPayment";

const CASH_WITHDRAWAL_REPORT_URL = "/app/reports/charge-reports?tab=2";

const modalInit = { open: false, data: null };
const CashWithdrawal = ({ authId, filterFormData }) => {
  const history = useHistory();

  const [pageSize, setPageSize] = React.useState(CONSTANT.DEFAULT_PAGE_SIZE);
  const [pageNumber, setPageNumber] = useState(1);
  // const [editModal, setEditModal] = React.useState({ ...modalInit });

  const dispatch = useDispatch();

  const [data, setData] = useState({ contents: [] });

  const [depositModal, setDepositModal] = useState({ ...modalInit });
  const [deleteModal, setDeleteModal] = useState({ ...modalInit });

  const fetchApprovedCashWithdraw = useCallback(
    () =>
      dispatch(
        fetchCashWithdraw({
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
    fetchApprovedCashWithdraw();
  }, [fetchApprovedCashWithdraw]);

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
    const dateAd = formatDate(value?.transactionDate);
    return {
      ...obj,
      [id]: {
        dateAd,
        dateBs: convertToBs(dateAd),
        clientName: value?.portfolioAccountDTO.clientName,
        portfolioAccNo: value?.portfolioAccountDTO?.portfolioAccountNumber,
        portfolioProduct: value?.portfolioProduct,
        data: [{ ...value, type }],
      },
    };
  }, {});

  const columns = [
    { title: "SN", type: "index" },
    { title: "Client Name", field: "clientName" },
    { title: "Portfolio Account Number", field: "portfolioAccNo" },
    { title: "Withdrawal Date", type: "date", field: "withdrawalDate" },
    { title: "Portfolio Product", field: "protfolioProduct" },
    { title: "Withdrawal Type", field: "withdrawalType" },

    { title: "Amount", field: "amount", type: "amount" },

    { title: "Bank Deposit", field: "depositRender" },
    {
      title: "Action",
      type: "action",
      colSpan: 2,
    },
  ];

  const deleteAction = {
    title: "Delete",
    icon: "delete",
    onClick: (rowData) => {
      setDeleteModal({ open: true, data: rowData.transactionGroupId });
    },
  };

  return (
    <>
      <div className="row">
        <div className="col-md-12 text-right">
          <button
            className="btn btn-info btn-sm mr-1"
            type="reset"
            onClick={() => history.push(CASH_WITHDRAWAL_REPORT_URL)}
          >
            View Reports
          </button>
        </div>
      </div>
      <AddRemarksModal
        show={deleteModal.open}
        onClose={() => setDeleteModal({ ...modalInit })}
        onConfirm={({ remarks }) => {
          dispatch(deleteCashWithdraw(deleteModal?.data, remarks)).then(() => {
            fetchApprovedCashWithdraw();
            setDeleteModal({ ...modalInit });
          });
        }}
      />
      {depositModal.open && (
        <ChargeDepositModal
          show={depositModal.open}
          isClientBankDeposit={depositModal?.data?.isClientBankDeposit}
          date={depositModal?.data?.bankDepositDetails?.depositDate}
          data={depositModal?.data}
          accountNumber={depositModal?.data?.bankDepositDetails?.accountNumber}
          handleClose={() => {
            setDepositModal({ ...modalInit });
            fetchApprovedCashWithdraw();
          }}
          onSubmit={(data, submitDataClientDeposit) => {
            console.log(data, submitDataClientDeposit);
            if (!data?.isClientBankDeposit) {
              dispatch(depositWithDrawalChargeToBank(data)).then((res) => {
                setDepositModal({ ...modalInit });
                fetchApprovedCashWithdraw();
              });
            }
            if (data?.isClientBankDeposit) {
              dispatch(addWithDrawalPayment(submitDataClientDeposit)).then(
                (res) => {
                  setDepositModal({ ...modalInit });
                  fetchApprovedCashWithdraw();
                }
              );
            }
          }}
          id={depositModal.data?.transactionId}
        />
      )}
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
                        type === "action" || type === "index" ? "20px" : "auto"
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
                    <td rowSpan={length + 1}>{e.dateBs}</td>
                    <td rowSpan={length + 1}>{e.dateBs}</td>
                    <td rowSpan={length + 1}>{e.portfolioProduct}</td>
                  </tr>
                  {e.data.map((d, i) => {
                    return (
                      <tr key={d.transactionNumber}>
                        <td>{d.transactionType}</td>
                        <td>{d.amount}</td>

                        <td>
                          {!d.bankDepositDetails &&
                            (d?.amount !== 0 ? (
                              <Protected
                                authId={authId}
                                componentId={componentId.DEPOSIT}
                              >
                                <button
                                  className="btn btn-sm btn-primary"
                                  onClick={() => {
                                    setDepositModal({ data: d, open: true });
                                  }}
                                >
                                  Deposit to Bank
                                </button>
                              </Protected>
                            ) : (
                              "N/A"
                            ))}
                          {d.bankDepositDetails && (
                            <button
                              className="btn btn-sm btn-warning"
                              onClick={() => {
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
    </>
  );
};

export default CashWithdrawal;

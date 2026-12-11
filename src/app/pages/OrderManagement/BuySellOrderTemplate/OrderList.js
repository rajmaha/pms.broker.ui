import React, { useState, useEffect, useCallback, useMemo } from "react";
import { useDispatch } from "react-redux";

import { CONSTANT } from "common/static";
import Table from "app/components/Table";
import AddRemarksModal from "app/components/ConfirmationModal/AddRemarksModal";
import ProtectedComponent from "app/authorization";
import * as id from "app/authorization/componentId";
import {
  approveOrders,
  deleteorder,
  fetchOrders,
  rejectOrders,
} from "api/orders";
import { convertArrayToObject, getTodaysDate } from "app/utils";

import {
  StatusBadge,
  PriceTypeSelect,
  OrderTypeSelect,
  EditableRender,
} from "./components";

const modalInit = { open: false, data: null };

const REVIEW_PENDING_STATUS_ID = 1;

function OrderList({ filterFormData, authId, direction }) {
  const dispatch = useDispatch();

  const [pageNumber, setPageNumber] = useState(1);
  const [pageSize, setPageSize] = useState(CONSTANT.DEFAULT_PAGE_SIZE);

  const [deleteModal, setDeleteModal] = useState({ ...modalInit });
  const [rejectModal, setRejectModal] = useState({ ...modalInit });

  const [selectedRows, setSelectedRows] = useState([]);

  const [editedData, setEditedData] = useState({});

  const [data, setData] = useState({ contents: [] });
  const { contents, totalPages, currentPage, totalRecords } = data;
  const { orderStatus } = filterFormData;
  console.log({ orderStatus });

  const getBuyOrderList = useCallback(() => {
    let filterData = filterFormData;
    filterData["orderStatus"] =
      filterFormData?.orderStatus === undefined
        ? 1
        : orderStatus === undefined
        ? 1
        : orderStatus;
    dispatch(
      fetchOrders({
        orderDirection: direction,
        orderStatus: REVIEW_PENDING_STATUS_ID,
        pageSize,
        pageNumber,
        ...filterData,
      })
    ).then((res) => {
      setData(res);
    });
    return;
  }, [pageNumber, pageSize, dispatch, filterFormData, direction]);

  useEffect(() => {
    getBuyOrderList();
  }, [getBuyOrderList]);

  const columns = [
    { title: "S.N", type: "index" },
    { title: "Client Name", field: "clientNameRender" },
    { title: "Portfolio Account Number", field: "portfolioAccountRenderer" },
    { title: "Portfolio Product", field: "portfolioProduct" },
    { title: "Available Cash Balance", field: "availableCashBalance" },
    { title: "Stock", field: "stock" },
    { title: "Qty", field: "quantity", isHidden: direction === 2 },
    { title: "Price Type", field: "priceTypeRender" },
    { title: "Rate", field: "rateRender" },
    { title: "Market Price", field: "marketPrice" },
    { title: "Order Type", field: "orderTypeRender" },
    { title: "Quantity to be Placed", field: "quantityToBePlacedRender" },
    { title: "Status", field: "status" },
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

  const updateEditedData = useCallback(
    (id, data) => {
      if (editedData[id]) {
        setEditedData({
          ...editedData,
          [id]: {
            ...editedData[id],
            ...data,
          },
        });
      } else {
        setEditedData({ ...editedData, [id]: { ...data } });
      }
    },
    [editedData]
  );

  const tableData = useMemo(
    () =>
      contents?.map((c) => {
        const { id } = c;
        const clientNameRender = c.clientName;
        const portfolioAccountRenderer = c.portfolioAccountNumber;
        const rate = editedData[id]?.rate ?? c.rate;
        const quantityToBePlaced =
          editedData[id]?.quantity ?? c.quantityToBePlaced;
        const orderType = editedData[id]?.orderType ?? c.orderType;
        const priceType = editedData[id]?.priceType ?? c.priceType;

        return {
          ...c,

          clientNameRender,
          portfolioAccountRenderer,
          status: () => <StatusBadge status={c.orderStatus} />,
          rateRender: () => (
            <div className="d-flex" style={{ width: 100 }}>
              <EditableRender
                value={rate}
                onChange={(value) => {
                  updateEditedData(id, {
                    rate: value,
                  });
                }}
                placeholder="rate"
                disabled={priceType === 2} // priceType==="Best Price"
              />
            </div>
          ),
          quantityToBePlacedRender: () => (
            <div className="d-flex align-items-center position-relative">
              <EditableRender
                value={quantityToBePlaced}
                placeholder="Quantity"
                onChange={(value) => {
                  updateEditedData(id, {
                    quantity: value,
                  });
                }}
              />
              {orderType === 1 && (
                <span className="ml-1 position-absolute" style={{ right: 5 }}>
                  %
                </span>
              )}
            </div>
          ),
          orderTypeRender: () => (
            <OrderTypeSelect
              value={orderType}
              disabled={true}
              onChange={({ label, value }) => {
                updateEditedData(id, {
                  orderType: +value,
                });
              }}
            />
          ),
          priceTypeRender: () => (
            <PriceTypeSelect
              direction={direction}
              value={priceType}
              onChange={({ label, value }) => {
                updateEditedData(id, {
                  priceType: +value,
                });
              }}
            />
          ),
          stock: { value: c.company?.stockSymbol, tooltip: c.company?.name },
        };
      }),
    [contents, direction, editedData, updateEditedData]
  );

  const handleApprove = () => {
    const detailsObj = convertArrayToObject(tableData, "id");

    const selectedEditedData = selectedRows.map((id) => {
      const orderData = editedData[id] ?? {};
      const rowData = detailsObj[id];
      const formattedData = {
        id,
        orderDate: new Date(),
        quantity: orderData.quantity ?? rowData?.quantityToBePlaced,
        rate: orderData.rate ?? rowData?.rate,
        orderDirection: direction,
        priceType: orderData.priceType ?? rowData?.priceType,
        companyId: rowData?.company?.id,
        portfolioAccountId: rowData?.portfolioAccountId,
        orderType: orderData.orderType ?? rowData?.orderType,
      };
      // if (!editedData[id]) alert("TODO");
      return { ...formattedData };
    });

    dispatch(approveOrders(selectedEditedData)).then((res) => {
      getBuyOrderList();
      setSelectedRows([]);
    });
  };
  const ButtonRender = () => (
    <ProtectedComponent authId={authId} componentId={id.APPROVE}>
      <div className="row justify-content-end">
        <div className="text-right">
          <button
            className="btn btn-danger btn-sm m-2"
            onClick={() => setRejectModal({ open: true })}
            disabled={!selectedRows.length}
          >
            Reject
          </button>
          <button
            className="btn btn-primary btn-sm m-2"
            onClick={handleApprove}
            disabled={!selectedRows.length}
          >
            Approve
          </button>
        </div>
      </div>
    </ProtectedComponent>
  );
  return (
    <>
      {deleteModal.open && (
        <AddRemarksModal
          show={deleteModal.open}
          onClose={() => {
            setDeleteModal({ ...modalInit });
          }}
          onConfirm={({ remarks }) => {
            dispatch(deleteorder(deleteModal.data, remarks)).then(() => {
              setDeleteModal({ ...modalInit });
              getBuyOrderList();
            });
          }}
        />
      )}
      {rejectModal.open && (
        <AddRemarksModal
          show={rejectModal.open}
          onClose={() => setRejectModal(false)}
          title="Reject"
          btnText={{ confirm: "Reject", reject: "Cancel" }}
          onConfirm={({ remarks }) => {
            const rejectData = { ids: selectedRows, rejectRemarks: remarks };

            dispatch(rejectOrders(rejectData)).then((res) => {
              getBuyOrderList();
            });
            setRejectModal(false);
          }}
        />
      )}
      <div className="mt-4">
        <ButtonRender />
        <Table
          data={tableData}
          columns={columns}
          authId={authId}
          sorting={false}
          onSelect={(e) => {
            setSelectedRows(e);
          }}
          selectedRows={selectedRows}
          uniqueId="id"
          title="Order List"
          totalPage={totalPages}
          totalRecords={totalRecords}
          onPageChange={(e) => setPageNumber(e)}
          onPageSizeChange={(n) => setPageSize(n)}
          currentPage={currentPage}
        />
      </div>
    </>
  );
}

export default OrderList;

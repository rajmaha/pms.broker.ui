import React, { useState, useEffect, useCallback, useMemo } from "react";
import { useDispatch } from "react-redux";

import { CONSTANT } from "common/static";
import Table from "app/components/Table";
import ProtectedComponent from "app/authorization";
import * as id from "app/authorization/componentId";
import { orderTypeLabelArray, priceTypeLabelArray } from "common/selectOptions";
import AddRemarksModal from "app/components/ConfirmationModal/AddRemarksModal";
import { deleteorder, fetchOrders, placeOrders } from "api/orders";
import { convertArrayToObject } from "app/utils";

import { Select } from "./components";

const modalInit = { open: false, data: null };

const APPROVED_STATUS_ID = 3;

function ApprovedBuyOrder({ filterFormData, authId, direction }) {
  const dispatch = useDispatch();

  const [pageNumber, setPageNumber] = useState(1);
  const [pageSize, setPageSize] = useState(CONSTANT.DEFAULT_PAGE_SIZE);

  const [selectedRows, setSelectedRows] = useState([]);
  const [deleteModal, setDeleteModal] = useState({ ...modalInit });

  const [brokerDetails, setBrokerDetails] = useState({});

  const [data, setData] = useState({ contents: [] });
  const { contents, totalPages, currentPage, totalRecords } = data;

  const getApprovedBuyOrder = useCallback(() => {
    dispatch(
      fetchOrders({
        ...filterFormData,
        pageSize,
        pageNumber,
        orderDirection: direction,
        orderStatus: APPROVED_STATUS_ID,
      })
    ).then((res) => setData(res));
    return;
  }, [pageNumber, pageSize, dispatch, filterFormData, direction]);

  useEffect(() => {
    getApprovedBuyOrder();
  }, [getApprovedBuyOrder]);

  // const filterFormData
  const columns = [
    { title: "S.N", type: "index" },
    { title: "Client Name", field: "clientNameRender" },
    { title: "Portfolio Account Number", field: "portfolioAccountRenderer" },
    { title: "Portfolio Product", field: "portfolioProduct" },
    { title: "Available Cash Balance", field: "availableCashBalance" },
    { title: "Stock", field: "stock" },
    { title: "Qty", field: "quantity", isHidden: direction === 2 },
    { title: "Price Type", field: "priceTypeLabel" },
    { title: "Rate", field: "rate" },
    { title: "Market Price", field: "marketPrice" },
    { title: "Order Type", field: "orderTypeLabel" },
    { title: "Quantity to be Placed", field: "quantityToBePlaced" },
    { title: "Broker", field: "brokerSelectRender" },
    { title: "Broker Contact", field: "brokerContactSelectRender" },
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

  const updateBrokerData = useCallback(
    (id, data) => {
      if (brokerDetails[id]) {
        setBrokerDetails({
          ...brokerDetails,
          [id]: { ...brokerDetails[id], ...data },
        });
      } else {
        setBrokerDetails({ ...brokerDetails, [id]: { ...data } });
      }
    },
    [brokerDetails]
  );

  const SelectedBrokerContactList = ({ brokerContact, onRemove }) => {
    const brokerContactArr = Object.values(brokerContact);
    return (
      <div className="col-md-12">
        {brokerContactArr.map((e) => (
          <div className=" mt-2">
            <span className="btn btn-primary py-1 px-2 rounded">
              {e.label}
              <i
                className="ml-1 mdi mdi-close-circle mdi mdi-close-circle text-white"
                onClick={() => onRemove(e.contactId)}
              ></i>
            </span>
          </div>
        ))}
      </div>
    );
  };
  const getBrokerContactsOptions = (contacts = []) =>
    contacts.map((e) => ({
      ...e,
      label: e.contactPerson + " " + e.mobileNo + "(" + e.email + ")",
      value: e.contactId,
    }));

  const tableData = useMemo(
    () =>
      contents?.map((c) => {
        const clientNameRender = c.clientName;

        const portfolioAccountRenderer = c.portfolioAccountNumber;

        const brokerSelect = c.availableBroker.map((e) => ({
          label: e.brokerName,
          value: e.brokerId,
          contacts: e.contacts,
        }));

        const { id } = c;

        const brokerContact = brokerDetails[id]?.brokerContact;
        const defaultBroker = brokerSelect[0];
        const defaultBrokerContactsOption = getBrokerContactsOptions(
          defaultBroker?.contacts
        );

        return {
          ...c,
          clientNameRender,
          portfolioAccountRenderer,
          quantityToBePlaced: `${c.quantityToBePlaced}  ${
            c.orderType === 1 ? "%" : ""
          }`,
          priceTypeLabel: priceTypeLabelArray[c.priceType],
          orderTypeLabel: orderTypeLabelArray[c.orderType],
          stock: { value: c.company?.stockSymbol, tooltip: c.company?.name },
          brokerSelectRender: () => (
            <Select
              options={brokerSelect}
              onChange={({ label, value, contacts }) => {
                const brokerContactsOption = getBrokerContactsOptions(contacts);
                updateBrokerData(id, {
                  brokerId: value,
                  brokerContactsOption,
                  brokerContact: null,
                });
              }}
            />
          ),
          brokerContactSelectRender: () => (
            <div className="row">
              <div className="col-md-12">
                <Select
                  options={
                    brokerDetails[id]?.brokerContactsOption ??
                    defaultBrokerContactsOption ?? [
                      { label: "Select Broker First", value: null },
                    ]
                  }
                  onChange={({ label, value: contactId }) => {
                    const selectedBrokerContact = brokerContact ?? {};
                    const newBrokerContact = {
                      ...selectedBrokerContact,
                      [contactId]: {
                        contactId,
                        label,
                      },
                    };

                    updateBrokerData(id, {
                      brokerContact: { ...newBrokerContact },
                    });

                    // console.log("I am brokercontact",brokerContact);
                  }}
                />
              </div>
              {brokerContact && (
                <SelectedBrokerContactList
                  brokerContact={brokerContact ?? null}
                  onRemove={(contactId) => {
                    const selectedBrokerContact = { ...(brokerContact ?? {}) };
                    delete selectedBrokerContact[contactId];
                    updateBrokerData(id, {
                      brokerContact: { ...selectedBrokerContact },
                    });
                  }}
                />
              )}
            </div>
          ),
        };
      }),
    [brokerDetails, contents, updateBrokerData]
  );

  // console.log(selectedRows);

  const onPlaceOrder = () => {
    // dispatch()

    const allDataObj = convertArrayToObject(contents, "id");

    let data = selectedRows.map((orderId) => {
      const defaultBroker = allDataObj[orderId]?.availableBroker[0];
      const selectedBrokerDetails = brokerDetails[orderId];

      const selectedContactIds = selectedBrokerDetails?.brokerContact
        ? Object.keys(selectedBrokerDetails?.brokerContact)
        : [defaultBroker?.contacts?.[0]?.contactId] ?? [];

      const _brokerDetails = {
        brokerId:
          selectedBrokerDetails?.brokerId ?? defaultBroker?.brokerId ?? 0,
        contactIds: selectedContactIds,
      };

      return {
        orderId,
        brokerId: _brokerDetails.brokerId,
        contactIds: _brokerDetails?.contactIds,
      };
    });
    const hasUndefinedContact = data?.filter(
      (contact) =>
        contact?.contactIds[0] === undefined || contact?.brokerId === 0
    );

    if (hasUndefinedContact.length) {
      return alert("Broker and broker contact can't be left empty !!");
    }

    dispatch(placeOrders(data, direction)).then((res) => {
      getApprovedBuyOrder();
      setSelectedRows([]);
    });
  };

  const ButtonRender = () => (
    <ProtectedComponent authId={authId} componentId={id.APPROVE}>
      <div className="row justify-content-end">
        <div className="text-right">
          <button
            className="btn btn-primary btn-sm m-2"
            onClick={onPlaceOrder}
            disabled={!selectedRows.length}
          >
            Place Order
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
              getApprovedBuyOrder();
            });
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
          uniqueId={"id"}
          title="Approved Orders"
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

export default ApprovedBuyOrder;

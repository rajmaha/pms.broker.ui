import React, { useState, useCallback, useMemo, useRef } from "react";
import { useDispatch } from "react-redux";

import Table from "app/components/Table";
import Protected, { componentId } from "app/authorization";

import { fetchStockDetailsApiSell } from "api/portfolioAccounts";
import { Form } from "react-bootstrap";

import { CONSTANT } from "common/static";
import { convertArrayToObject } from "app/utils";

import CreateOrderModal from "./CreateOrderModal";
import { PriceTypeSelect, OrderTypeSelect, EditableRender } from "./components";

const modalInit = { open: false, data: null };
function ClientStockDetailsSells({
  filterFormData,
  authId,
  direction,
  apiSell,
}) {
  const dispatch = useDispatch();

  const [createOrderModal, setCreateOrderModal] = useState({ ...modalInit });

  const [pageNumber, setPageNumber] = useState(1);
  const [pageSize, setPageSize] = useState(CONSTANT.DEFAULT_PAGE_SIZE);

  const [selectedRows, setSelectedRows] = useState([]);

  const [editedData, setEditedData] = useState({});
  const [sandBox, setSandBox] = useState({});

  const [data, setData] = useState({ contents: [] });
  const [selectedPriceType, setSelectedPriceType] = React.useState(null);
  const [state, setState] = useState([]);
  const [newValues, setNewValues] = useState([]);
  const { contents, totalPages, currentPage, totalRecords } = data;
  const { clientId, companyId, productId } = filterFormData;
  //   const { clientId, companyId, productId, BalancePercent } = filterFormData;

  // if (clientId||companyId||productId) {}
  const inputRef = useRef();
  const quantityRef = useRef();

  React.useEffect(() => {
    setState(null);
    inputRef.current.value = null;
    setEditedData({});
    if (clientId || companyId || productId) {
      dispatch(
        fetchStockDetailsApiSell({
          pageSize,
          pageNumber,
          ...filterFormData,
        })
      ).then((res) => {
        setData(res);
        setEditedData({});
      });
    } else setData({});
  }, [dispatch, filterFormData, pageNumber, pageSize]);

  if (filterFormData === {}) console.log("data");

  const columns = [
    { title: "S.N", type: "index" },
    { title: "Client Name", field: "clientNameRenderer" },
    { title: "Portfolio Account Number", field: "portfolioAccNoRenderer" },
    { title: "Client Code", field: "clientCode" },

    { title: "Portfolio Product", field: "portfolioProduct" },
    {
      title: "Available Cash Balance",
      field: "cashBalance",
      type: "amount",
    },
    { title: "Stock", field: "stock" },
    { title: "Qty", field: "quantity" },
    { title: "Price Type", field: "priceTypeRender" },
    { title: "Rate", field: "rateRender" },
    { title: "Market Price", field: "marketRate", type: "amount" },
    { title: "Order Type", field: "orderTypeRender" },
    { title: "Quantity to be Placed", field: "quantityToBePlacedRender" },
  ];

  const updateEditedData = useCallback(
    (id, data) => {
      if (editedData[id]) {
        setEditedData({
          ...editedData,
          [id]: {
            ...editedData[id],
            // priceType: editedData[id].priceType ?? 3,
            // orderType: editedData[id].orderType ?? 1,
            // priceTypeLabel: editedData[id].priceTypeLabel ?? "Exact Price",
            // orderTypeLabel: editedData[id].orderTypeLabel ?? "Percentage",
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
      contents
        ?.map((x, i) => {
          let id = i + (pageNumber - 1) * pageSize;

          return {
            ...x,
            rate: editedData[id]?.rate ?? newValues?.rate,
            priceType:
              editedData[id]?.priceType ?? newValues?.value ?? x.priceType,
            quantityToBePlaced:
              editedData[id]?.quantity ?? newValues?.newQuantity ?? x.quantity,
          };
        })
        ?.map((c, i) => {
          const id = i + (pageNumber - 1) * pageSize;

          const rate = editedData[id]?.rate ?? c.marketRate;
          const orderType = editedData[id]?.orderType;
          const priceType = editedData[id]?.priceType;
          const quantityToBePlaced =
            editedData[id]?.quantityToBePlaced ??
            newValues.newQuantity ??
            c.quantityToBePlaced;
          const pId = c.portfolioAccountNumber;

          return {
            ...c,
            clientCode: c?.portfoliAccount?.brokerClientCode?.clientCode,

            id,
            clientNameRenderer: () => (
              <span className={`${sandBox[pId] ? "text-danger" : "text-dark"}`}>
                {`${c.portfoliAccount?.clientName}`.toUpperCase()}
              </span>
            ),
            portfolioAccNoRenderer: () => (
              <span className={`${sandBox[pId] ? "text-danger" : "text-dark"}`}>
                {c.portfoliAccount?.portfolioAccountNumber}
              </span>
            ),
            portfolioProduct: c.portfoliAccount?.portfolioProductName,
            cashBalance: c.cashBalance,
            stock: { value: c.company?.stockSymbol, tooltip: c.company?.name },
            rateRender: () =>
              c.priceType === 2 ? (
                <div className="d-flex" style={{ width: 100 }}>
                  <EditableRender
                    value={0}
                    onChange={(value) => {
                      updateEditedData(id, {
                        rate: value,
                      });
                    }}
                    placeholder="Rate"
                    disabled={c.priceType === 2} // if Price Type==="Best Price"
                    // defaultValue={c.marketRate}
                  />
                </div>
              ) : (
                <div className="d-flex" style={{ width: 100 }}>
                  <EditableRender
                    value={c.rate}
                    onChange={(value) => {
                      updateEditedData(id, {
                        rate: value,
                      });
                    }}
                    placeholder="Rate"
                  />
                </div>
              ),
            quantityToBePlacedRender: () => (
              <>
                <div className="d-flex align-items-center position-relative">
                  <EditableRender
                    value={c.quantityToBePlaced}
                    placeholder="Quantity"
                    // defaultValue={c.quantityToBePlaced}
                    onChange={(value) => {
                      updateEditedData(id, {
                        quantity: value,
                      });
                    }}
                    helperText={
                      sandBox[pId] ? `Qty must be less then ${c.quantity}` : ""
                    }
                  />
                  {orderType === 1 && (
                    <span
                      className="ml-1 position-absolute"
                      style={{ right: 5 }}
                    >
                      %
                    </span>
                  )}
                </div>
                {c.quantityToBePlaced > c.quantity && (
                  <p className="text-danger">
                    Qty must be less then {c.quantity}
                  </p>
                )}
              </>
            ),
            orderTypeRender: () => (
              <OrderTypeSelect
                value={orderType}
                defaultValue={2}
                disabled={true}
                onChange={({ label, value }) => {
                  updateEditedData(id, {
                    orderType: +value,
                    orderTypeLabel: label,
                  });
                }}
              />
            ),
            priceTypeRender: () => (
              <PriceTypeSelect
                value={c.priceType}
                direction={direction}
                onChange={({ label, value }) => {
                  updateEditedData(id, {
                    priceType: +value,
                    priceTypeLabel: label,
                  });
                }}
              />
            ),
          };
        }),
    [
      contents,
      direction,
      editedData,
      pageNumber,
      pageSize,
      updateEditedData,
      sandBox,
      newValues,
    ]
  );

  const openCreateOrderModal = () => {
    const detailsObj = convertArrayToObject(tableData, "id");
    let otherRequiredDataForOrder = {};
    let deta = {};
    let ide = {};
    const selectedEditedData = selectedRows.reduce((obj, id) => {
      const orderData = editedData[id] ?? {};
      otherRequiredDataForOrder = {
        portfolioAccountId: detailsObj[id]?.portfoliAccountId,
        clientName: detailsObj[id]?.portfoliAccount.clientName,
        portfolioAccountNumber:
          detailsObj[id]?.portfoliAccount?.portfolioAccountNumber,
        rate:
          editedData[id]?.priceType === 2
            ? 0
            : 0
            ? editedData[id]?.rate
            : detailsObj[id]?.rate,
        quantity: editedData[id]?.quantity
          ? editedData[id]?.quantity
          : detailsObj[id].quantityToBePlaced,
        companyId: detailsObj[id].company.id,
        stockSymbol: detailsObj[id].company.stockSymbol,
        companyName: detailsObj[id].company.name,
        priceType: editedData[id]?.priceType
          ? editedData[id]?.priceType
          : direction === 1
          ? detailsObj[id].priceType ?? 4
          : detailsObj[id].priceType ?? 1,
        orderType: editedData[id]?.orderType
          ? editedData[id]?.orderType
          : detailsObj[id].orderType,
        quantityToBePlaced: editedData[id]?.quantityToBePlaced
          ? editedData[id]?.quantityToBePlaced
          : detailsObj[id].quantityToBePlaced,

        // priceTypeLabel: detailsObj[id].priceTypeLabel,
      };
      return { ...obj, [id]: { ...orderData, ...otherRequiredDataForOrder } };
    }, {});

    const selectedNonEditedData = selectedRows.reduce((obj, id) => {
      const orderData = editedData[id] ?? {};
      deta = {
        quantity: detailsObj[id].quantity,
      };
      ide = {
        portfolioAccountId: detailsObj[id].portfoliAccountId,
        companyId: detailsObj[id].company.id,
      };
      return {
        ...obj,
        [id]: { ...orderData, ...otherRequiredDataForOrder, ...deta, ...ide },
      };
    }, {});

    let a = [];
    Object.keys(selectedNonEditedData)?.map((e) => {
      // debugger;
      const { quantity } = selectedNonEditedData[e];

      a.push(quantity);
      return a;
    });
    // console.log({ a });

    let b = [];
    Object.keys(selectedEditedData)?.map((e) => {
      // debugger;
      const { quantityToBePlaced } = selectedEditedData[e];
      b.push(quantityToBePlaced);
      return b;
    });

    let d = [];
    d.push(selectedEditedData);
    let e = [];
    e.push(selectedNonEditedData);

    let id = [];
    let qid = [];

    d.map((o) =>
      Object.keys(o).map((i) => {
        // debugger;
        if (o[i].quantity < o[i].quantityToBePlaced) {
          id.push(o[i].portfolioAccountNumber);
        }
      })
    );
    d.map((o) =>
      Object.keys(o).map((i) => {
        // debugger;
        if (o[i].quantityToBePlaced === 0) {
          qid.push(o[i].portfolioAccountId);
        }
      })
    );

    const doesntHaveEnoughCash = id.reduce((obj, curr) => {
      return { ...obj, [curr]: true };
    }, {});
    setSandBox(doesntHaveEnoughCash);

    if (!id.length === 0 || !qid.length === 0) {
      // debugger;
      if (!id.length === 0) {
        alert("The Quantity to be Placed must be less or equal to Qty");
      } else {
        alert("quantity is missing ");
      }
    }
    // if (!qid.length == 0) {
    //   alert("quantity is missing");
    // }
    else {
      setCreateOrderModal({
        open: true,
        data: { selectedEditedData, doesntHaveEnoughCash },
      });
    }
  };
  const addPrice = () => {
    setEditedData({});
    setNewValues({});
    const values = {
      rate: selectedPriceType === 2 ? 0 : inputRef?.current?.value,
      value: state?.value || 4,
      newQuantity: quantityRef?.current?.value,
    };
    return setNewValues(values);
  };

  const ButtonRender = () => (
    <div className="row justify-content-end">
      <div className="text-right">
        <button
          className="btn btn-primary btn-sm m-2"
          onClick={openCreateOrderModal}
        >
          Create Order
        </button>
      </div>
    </div>
  );

  return (
    <>
      {createOrderModal.open && (
        <CreateOrderModal
          show={createOrderModal.open}
          handleClose={() => setCreateOrderModal({ ...modalInit })}
          data={createOrderModal.data}
          direction={direction}
          onCreated={() => setSelectedRows([])}
        />
      )}{" "}
      <div className="row">
        <div className="col-lg-6"></div>
        <div className="col-lg-6 text-right d-flex justify-content-end">
          <div className="row"></div>
          <Form.Group>
            <Form.Label style={{ display: "block", textAlign: "left" }}>
              Price Type
            </Form.Label>
            <PriceTypeSelect
              // defaultValue={c.priceType}
              // value={priceType}
              direction={direction}
              onChange={({ label, value }) => {
                setSelectedPriceType(value);
                setState({ value });
                updateEditedData({
                  rate: 0,
                });
              }}
            />
          </Form.Group>
          {selectedPriceType === 2 ? (
            <Form.Group style={{ marginLeft: 10 }}>
              <Form.Label style={{ display: "block", textAlign: "left" }}>
                Rate
              </Form.Label>
              <EditableRender
                // value={0}
                ref={inputRef}
                onChange={(value) => {
                  updateEditedData({
                    rate: value,
                  });
                }}
                placeholder="Rate"
                disabled={true}
              />
            </Form.Group>
          ) : (
            <Form.Group style={{ marginLeft: 10 }}>
              <Form.Label style={{ display: "block", textAlign: "left" }}>
                Rate
              </Form.Label>
              <EditableRender
                // value={0}
                ref={inputRef}
                onChange={(value) => {
                  updateEditedData({
                    rate: value,
                  });
                }}
                placeholder="Rate"
                // disabled={priceType === 2} // if Price Type==="Best Price"
                // defaultValue={c.marketRate}
              />
            </Form.Group>
          )}
          <Form.Group style={{ marginLeft: 10 }}>
            <Form.Label style={{ display: "block", textAlign: "left" }}>
              Quantity
            </Form.Label>
            <EditableRender
              // value={0}
              ref={quantityRef}
              onChange={(value) => {
                updateEditedData({
                  quantity: value,
                });
              }}
              placeholder="Quantity"
              // disabled={priceType === 2} // if Price Type==="Best Price"
              // defaultValue={c.marketRate}
            />
          </Form.Group>
          <Form.Group>
            <Form.Label style={{ display: "block", textAlign: "left" }}>
              &nbsp;
            </Form.Label>
            <button
              className="btn btn-primary btn-sm mb-3 "
              style={{ marginLeft: 10 }}
              onClick={addPrice}
            >
              Apply{" "}
            </button>
          </Form.Group>
        </div>

        {/* <div className="row justify-content-end"> */}
        {/* </div> */}
      </div>
      <div className="mt-4">
        <Protected authId={authId} componentId={componentId.CREATE}>
          <ButtonRender />
        </Protected>
        <Table
          data={tableData}
          columns={columns}
          authId={authId}
          onSelect={(arr) => {
            setSelectedRows(arr);
          }}
          selectedRows={selectedRows}
          uniqueId="id"
          title="Client Stock Details"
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

export default ClientStockDetailsSells;

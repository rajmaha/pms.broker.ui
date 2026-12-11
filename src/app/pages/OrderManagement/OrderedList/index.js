import React from "react";
import { useDispatch } from "react-redux";

import { Wrapper } from "app/components/Layout";
import TabMenu from "app/components/TabMenu";
import Table from "app/components/Table";

import FilterForm from "./FilterForm";
import { fetchOrders, updateOrderStatus } from "api/orders";
import { toast } from "react-toastify";

import { CONSTANT } from "common/static";
import { orderTypeLabelArray, priceTypeLabelArray } from "common/selectOptions";
import ProtectedComponent, { componentId } from "app/authorization";

const OrderedList = ({ authId }) => {
  const [filterFormData, setFilterFormData] = React.useState({});

  return (
    <Wrapper>
      <FilterForm setFilterFormData={setFilterFormData} />

      <TabMenu authId={authId}>
        <TabMenu.Panel label="Sell Order">
          <OrderDetailList
            filterFormData={filterFormData}
            orderDirection={1}
            authId={authId}
          />
        </TabMenu.Panel>
        <TabMenu.Panel label="Buy Order">
          <OrderDetailList
            filterFormData={filterFormData}
            orderDirection={2}
            authId={authId}
          />
        </TabMenu.Panel>
      </TabMenu>
    </Wrapper>
  );
};

const ORDERED_STATUS_ID = true;
const OrderDetailList = ({ filterFormData, orderDirection = 1, authId }) => {
  const dispatch = useDispatch();

  const [selectedRow, setSelectedRow] = React.useState([]);
  const [completedOrder, setCompletedOrder] = React.useState([]);
  const [preSelectedRows, setPreSelectedRows] = React.useState([]);
  const [pageNumber, setPageNumber] = React.useState(1);
  const [pageSize, setPageSize] = React.useState(CONSTANT.DEFAULT_PAGE_SIZE);
  const [refresh, setRefresh] = React.useState(false);

  const [data, setData] = React.useState({ contents: [] });

  const { contents, totalPages, currentPage, totalRecords } = data;
  const columns = [
    { title: "S.N", type: "index" },
    { title: "Client Name", field: "clientNameRender" },
    { title: "Portfolio Account Number", field: "portfolioAccNo" },
    { title: "Client Code", field: "clientCode" },
    { title: "Order Placed Date", field: "orderPlaceDate", type: "datetime" },
    { title: "Stock", field: "stock" },
    { title: "Price Type", field: "priceTypeLabel" },
    { title: "Rate", field: "rate" },
    { title: "Quantity Placed", field: "quantityToBePlaced" },
    { title: "Status", field: "orderStatus" },
  ];
  React.useEffect(() => {
    dispatch(
      fetchOrders({
        OrderDirection: orderDirection,
        ...filterFormData,
        pageSize,
        pageNumber,
        isOrdered: ORDERED_STATUS_ID,
      })
    ).then((res) => setData(res));
  }, [pageNumber, pageSize, dispatch, filterFormData, orderDirection, refresh]);

  const title = orderDirection === 1 ? "Sell Order" : "Buy Order";

  React.useEffect(() => {
    let completedOrder =
      contents?.filter((order) => order?.orderStatus === 5) || [];
    setCompletedOrder(completedOrder?.map((order) => order?.id));
  }, [contents]);

  const tableData = React.useMemo(
    () =>
      contents?.map((c) => {
        const clientNameRender = c.clientName;
        const portfolioAccNo = c.portfolioAccountNumber;
        const orderStatus = {
          4: "Ordered",
          5: "Completed",
        };
        return {
          ...c,
          clientCode: c.brokerClientCode,
          clientNameRender,
          portfolioAccNo,
          orderStatus: orderStatus[c?.orderStatus],
          brokerName: c.broker.brokerName,
          brokerContact:
            c?.brokerContactDetails === null
              ? ""
              : c?.brokerContactDetails[0].mobileNo,
          priceTypeLabel: priceTypeLabelArray[c.priceType],
          orderTypeLabel: orderTypeLabelArray[c.orderType],
          stock: { value: c.company?.stockSymbol, tooltip: c.company?.name },
        };
      }),
    [contents]
  );

  const updateOrder = () => {
    let formattedOrderIds = selectedRow.map((r) => {
      return {
        id: r,
      };
    });
    dispatch(updateOrderStatus(formattedOrderIds)).then(() => {
      setRefresh(!refresh);
      setPreSelectedRows([]);
    });
  };

  const CompleteOrderBtn = () => {
    return (
      <ProtectedComponent authId={authId} componentId={componentId.CREATE}>
        <div className="row justify-content-end">
          <div className="text-right">
            <button
              className="btn btn-primary btn-sm"
              onClick={() => updateOrder()}
            >
              Complete Order
            </button>
          </div>
        </div>
      </ProtectedComponent>
    );
  };
  return (
    <>
      <CompleteOrderBtn />
      <Table
        data={tableData}
        columns={columns}
        title={title}
        totalPage={totalPages}
        totalRecords={totalRecords}
        onPageChange={(e) => setPageNumber(e)}
        onPageSizeChange={(n) => setPageSize(n)}
        currentPage={currentPage}
        uniqueId={"id"}
        onSelect={(n) => {
          setPreSelectedRows(n);
          if (completedOrder?.map((id) => n.includes(String(id)))[0]) {
            toast.error("Order  has been completed");
            let completedOrderIndex = n.findIndex((x) =>
              completedOrder.some((y) => +x === +y)
            );
            let newSelectedRow = n.splice(completedOrderIndex, 1);
            setSelectedRow(newSelectedRow);
            return 0;
          } else {
            setSelectedRow(n);
          }
        }}
        selectedRows={preSelectedRows}
      />
      <CompleteOrderBtn />
    </>
  );
};
export default OrderedList;

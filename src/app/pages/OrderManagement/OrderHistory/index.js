import React from "react";
import { useDispatch } from "react-redux";

import { Wrapper } from "app/components/Layout";
import TabMenu from "app/components/TabMenu";
import Table from "app/components/Table";

import FilterForm from "./FilterForm";

import { CONSTANT } from "common/static";

import { orderTypeLabelArray, priceTypeLabelArray } from "common/selectOptions";
import { fetchOrderListHistory } from "../../../../api/orderHistory";

const OrderedHistory = ({ authId }) => {
  const [filterFormData, setFilterFormData] = React.useState({});

  return (
    <Wrapper>
      <FilterForm setFilterFormData={setFilterFormData} />

      <TabMenu authId={authId}>
        <TabMenu.Panel label="Sell Order">
          <OrderDetailList filterFormData={filterFormData} orderDirection={1} />
        </TabMenu.Panel>
        <TabMenu.Panel label="Buy Order">
          <OrderDetailList filterFormData={filterFormData} orderDirection={2} />
        </TabMenu.Panel>
      </TabMenu>
    </Wrapper>
  );
};

const OrderDetailList = ({ filterFormData, orderDirection = 1 }) => {
  const dispatch = useDispatch();

  const [pageNumber, setPageNumber] = React.useState(1);
  const [pageSize, setPageSize] = React.useState(CONSTANT.DEFAULT_PAGE_SIZE);

  const [data, setData] = React.useState({ contents: [] });

  const { totalPages, totalRecords } = data;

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
      fetchOrderListHistory({
        OrderDirection: orderDirection,
        ...filterFormData,
        pageSize,
        pageNumber,
      })
    ).then((res) => setData(res));
  }, [pageNumber, pageSize, dispatch, filterFormData, orderDirection]);

  const title = orderDirection === 1 ? "Sell Order" : "Buy Order";

  const tableData = React.useMemo(
    () =>
      data?.contents?.map((c) => {
        const orderStatus = {
          4: "Ordered",
          5: "Completed",
        };
        const clientNameRender = c?.clientName;

        return {
          ...c,
          orderStatus: orderStatus[c?.orderStatus],
          clientCode: c?.brokerClientCode,
          clientNameRender,
          portfolioAccNo: c?.portfolioAccountNumber,
          brokerName: c?.broker?.brokerName,
          brokerContact:
            c?.brokerContactDetails === null
              ? ""
              : c?.brokerContactDetails[0].mobileNo,
          priceTypeLabel: priceTypeLabelArray[c?.priceType],
          orderTypeLabel: orderTypeLabelArray[c?.orderType],
          stock: { value: c?.company?.stockSymbol, tooltip: c?.company?.name },
        };
      }),
    [data]
  );
  return (
    <>
      <Table
        data={tableData}
        columns={columns}
        title={title}
        totalPage={totalPages}
        totalRecords={totalRecords}
        onPageChange={(e) => setPageNumber(e)}
        onPageSizeChange={(n) => setPageSize(n)}
      />
    </>
  );
};
export default OrderedHistory;

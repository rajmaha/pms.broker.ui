import React, { useState } from "react";
import Table from "app/components/Table";
import { useDispatch } from "react-redux";
import { fetchStockDetailsApiSell } from "api/portfolioAccounts";
import CreateOrderModal from "./StockWithdraw/listView";
import Protected, { componentId } from "app/authorization";

import { convertArrayToObject } from "app/utils";

import { CONSTANT } from "common/static";

import { Form } from "react-bootstrap";
const modalInit = { open: false, data: [] };

const StockWithdraw = ({ filterFormData, authId }) => {
  const ButtonRender = ({ onClick }) => (
    <Protected authId={authId} componentId={componentId.CREATE}>
      <div className="row justify-content-end">
        <div className="text-right">
          <button className="btn btn-primary btn-sm m-2" onClick={onClick}>
            Withdraw
          </button>
        </div>
      </div>
    </Protected>
  );

  const dispatch = useDispatch();
  const [data, setData] = React.useState({ contents: [] });

  const [pageSize, setPageSize] = useState(CONSTANT.DEFAULT_PAGE_SIZE);
  const [pageNumber, setPageNumber] = useState(1);

  const [selectedRows, setSelectedRows] = React.useState([]);

  const [newfAmount, setNewpfAmount] = React.useState({});
  const [stockWithdraw, setStockWithdraw] = React.useState({ ...modalInit });
  const { portfolioAccountId } = filterFormData || {};
  // console.log({ portfolioAccountId });

  const getUnApprovedPerformanceFee = React.useCallback(() => {
    if (portfolioAccountId)
      dispatch(
        fetchStockDetailsApiSell({
          ...filterFormData,
          notSaleOrder: true,
          pageSize,
          pageNumber,
          isApproved: false,
        })
      ).then((res) => setData(res));
    else setData({});
  }, [dispatch, filterFormData, pageNumber, pageSize, portfolioAccountId]);

  // React.useEffect(() => {}, [dispatch]);

  React.useEffect(() => {
    // dispatch(fetchStockDetailsApiSell()).then((res) => {
    getUnApprovedPerformanceFee();
    setSelectedRows();
    // });
  }, [dispatch, getUnApprovedPerformanceFee]);

  const handleWithdraw = () => {
    const detailsObj = convertArrayToObject(tableData, "id");
    let deta = {};
    const selectedData = selectedRows?.reduce((obj, id) => {
      // debugger;
      deta = {
        portfolioAccountId,
        companyName: detailsObj[id]?.company?.name,
        availableQuantity: detailsObj[id]?.quantity,
        ltp: detailsObj[id]?.marketRate,
        companyId: detailsObj[id]?.companyId,
      };

      return { ...obj, [id]: { ...deta } };
    }, {});
    return setStockWithdraw({ open: true, data: selectedData });
  };

  const columns = [
    { title: "S.N", type: "index" },
    { title: "Company", field: "companyName", type: "text" },
    { title: "Avilable Quantity", field: "quantity", type: "text" },
  ];

  const tableData = React.useMemo(() => {
    return data.contents?.map((x, i) => {
      const id = i + (pageNumber - 1) * pageSize;
      return {
        ...x,
        id,
        companyName: `${x.company.name} (${x.company.stockSymbol})`,

        pfAmount: () => (
          <Form.Control
            type="number"
            placeholder="Performance Fee"
            size="xs"
            name="pfAmount"
            defaultValue={x.pfAmount}
            onChange={(evt) => {
              const _tmp = (newfAmount) => {
                let temp = { ...newfAmount };

                temp[x.id] = evt.target.value; // yo case maa target ra currentTarget maa difference nahuna parne ho... but vayo.. no idea how.
                return temp;
              };
              setNewpfAmount(_tmp);
            }}
          />
        ),
      };
    });
  }, [data.contents, pageNumber, pageSize]);

  const converted = React.useRef({});

  if (tableData?.length && !newfAmount)
    converted.current = convertArrayToObject(tableData, "id");
  if (newfAmount)
    converted.current = {
      ...converted.current,
      [newfAmount.id]: {
        ...converted.current[newfAmount.id],
        pfAmount: +newfAmount.pfAmount,
      },
    };
  // console.log({ stockWithdraw });

  return (
    <>
      {stockWithdraw.open && (
        <CreateOrderModal
          show={stockWithdraw.open}
          data={stockWithdraw.data}
          handleClose={() => setStockWithdraw({ ...modalInit })}
          onExit={() => getUnApprovedPerformanceFee()}
          selected={() => setSelectedRows([])}
        />
      )}
      <ButtonRender onClick={handleWithdraw} />
      <Table
        columns={columns}
        data={tableData}
        onSelect={(e) => {
          setSelectedRows(e);
        }}
        uniqueId={"id"}
        totalPage={data.totalPages}
        currentPage={data.currentPage}
        totalRecords={data.totalRecords}
        selectedRows={selectedRows}
        onPageChange={(n) => setPageNumber(n)}
        onPageSizeChange={(n) => setPageSize(n)}
      />
      <ButtonRender onClick={handleWithdraw} />
    </>
  );
};
export default StockWithdraw;

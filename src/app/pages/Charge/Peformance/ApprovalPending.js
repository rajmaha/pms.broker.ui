import React, { useState } from "react";
import Table from "app/components/Table";
import { useDispatch } from "react-redux";
import {
  fetchPerformanceFeeCalculation,
  approvePerformanceFeeCalculation,
  performanceFeeCalculation,
} from "api/PerformanceFeeCalculation";

import Protected, { componentId } from "app/authorization";

import { convertArrayToObject } from "app/utils";

import { CONSTANT } from "common/static";

import { Form } from "react-bootstrap";

const ButtonRender = ({ onClick }) => (
  <div className="row justify-content-end">
    <div className="text-right">
      <button className="btn btn-primary btn-sm m-2" onClick={onClick}>
        Approve
      </button>
    </div>
  </div>
);
const Performance = ({ filterFormData, authId }) => {
  const dispatch = useDispatch();
  const [data, setData] = React.useState({ contents: [] });

  const [pageSize, setPageSize] = useState(CONSTANT.DEFAULT_PAGE_SIZE);
  const [pageNumber, setPageNumber] = useState(1);

  const [selectedRows, setSelectedRows] = React.useState([]);

  const [newfAmount, setNewpfAmount] = React.useState({});

  const getUnApprovedPerformanceFee = React.useCallback(
    () =>
      dispatch(
        fetchPerformanceFeeCalculation({
          ...filterFormData,
          pageSize,
          pageNumber,
          isApproved: false,
        })
      ).then((res) => setData(res)),
    [dispatch, filterFormData, pageNumber, pageSize]
  );

  React.useEffect(() => {}, [dispatch]);

  React.useEffect(() => {
    dispatch(performanceFeeCalculation()).then((res) => {
      getUnApprovedPerformanceFee();
    });
  }, [dispatch, getUnApprovedPerformanceFee]);

  const handleApprove = () => {
    const obj = convertArrayToObject(data.contents, "id");

    const postData = selectedRows.map((s) => ({
      id: s,
      pfAmount: newfAmount[s] ?? obj[s].pfAmount,
    }));
    dispatch(approvePerformanceFeeCalculation(postData)).then(() => {
      getUnApprovedPerformanceFee();
      setNewpfAmount({});
      setSelectedRows([]);
    });
  };
  const columns = [
    { title: "S.N", type: "index" },
    { title: "Client Name", field: "client" },
    { title: "Portfolio Account Number", field: "portfolioAccNo" },
    { title: "Portfolio", field: "portfolioValue", type: "amount" },
    //{ title: "Performance Fee", field: "pfAmount", type: "amount" },
    { title: "Performance Fee", field: "pfAmount" },
    { title: "Initial Investment", field: "initialInvestment", type: "amount" },
    { title: "Hurdle Rate", field: "hurdleRate", type: "percent" },
    {
      title: "Portfolio Hurdle Amount",
      field: "hurdleAmount",
      type: "amount",
    },
    { title: "Date", field: "calculatedDate", type: "date" },
  ];

  const tableData = React.useMemo(() => {
    return data.contents?.map((x) => {
      return {
        ...x,
        client: x?.clientName,
        portfolioAccNo: x?.portfolioAccount.portfolioAccountNumber,
        initialInvestment: x?.portfolioAccount.investmentAmount,
        hurdleRate: x?.portfolioAccount.hurdleRate,
        //pfAmount: x?.portfolioAccount.pfAmount,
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
  }, [data.contents]);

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

  return (
    <>
      <Protected authId={authId} componentId={componentId.APPROVE}>
        <ButtonRender onClick={handleApprove} />
      </Protected>
      <Table
        columns={columns}
        data={tableData}
        onSelect={(e, obj) => {
          setSelectedRows(e);
        }}
        uniqueId={"id"}
        selectedRows={selectedRows}
        totalPage={data.totalPages}
        currentPage={data.currentPage}
        totalRecords={data.totalRecords}
        onPageChange={(n) => setPageNumber(n)}
        onPageSizeChange={(n) => setPageSize(n)}
      />
      <ButtonRender onClick={handleApprove} />
    </>
  );
};

export default Performance;

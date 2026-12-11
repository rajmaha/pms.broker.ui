import React, { useEffect } from "react";
import Table from "app/components/Table";
import { useDispatch } from "react-redux";
import { approveCharges, fetchChargeExpirationApi } from "api/charge";

import { getDateOffset, getTodaysDate } from "app/utils";
import { useFetchApi } from "hooks";
import Protected, { componentId } from "app/authorization";

import { Form } from "react-bootstrap";

const ExpirationList = ({ authId, filterFormData }) => {
  const [selected, setSelected] = React.useState([]);

  const dispatch = useDispatch();
  const [approveData, setApproveData] = React.useState([]);
  const [newAmount, setNewAmount] = React.useState({});
  const [dataList, setDataList] = React.useState([]);
  const { data, changePage, changePageSize, getData, filter } = useFetchApi({
    api: fetchChargeExpirationApi,
    defaultFilterData: filterFormData,
    params: {
      ExpirationType: 2,
      isRenew: false,
      dateFrom: filterFormData?.dateFrom ?? getDateOffset({ date: -7 }),
      dateTo: filterFormData?.dateTo ?? getTodaysDate(),
    },
  });

  React.useEffect(() => {
    filter({
      ...filterFormData,
      ExpirationType: 2,
      isRenew: false,
      dateFrom: filterFormData?.dateFrom ?? getDateOffset({ date: -7 }),
      dateTo: filterFormData?.dateTo ?? getTodaysDate(),
    });
  }, [filter, filterFormData]);

  const columns = [
    { title: "SN", type: "index" },
    { title: "Client Name", field: "clientName" },
    { title: "Portfolio Account Number", field: "portfolioAccountNumber" },
    { title: "Portfolio Product", field: "productName" },
    { title: "Expired Date", type: "date", field: "transactionDate" },
    { title: "Expiration Date", type: "date", field: "expirationDate" },
    { title: "Charge", field: "chargeName" },
    { title: "Remaining Days", field: "remainingDays" },
    { title: "Amount", field: "amount" },
  ];

  useEffect(() => {
    if (data.contents.length) {
      setDataList(data?.contents);
      console.log({ getData, data });
    }
  }, [data, getData]);

  const ButtonRender = ({ onClick, ...otherProps }) => {
    return (
      <Protected authId={authId} componentId={componentId.APPROVE}>
        <div className="row justify-content-end">
          <div className="text-right">
            <button
              className="btn btn-success btn-sm m-2"
              onClick={onClick}
              {...otherProps}
            >
              Approve
            </button>
          </div>
        </div>
      </Protected>
    );
  };
  const tableData = () => {
    return dataList?.map((e, i) => {
      return {
        ...e,

        amount: () => (
          <Form.Control
            type="number"
            placeholder="Amount"
            size="xs"
            name="amount"
            defaultValue={e.amount}
            onChange={(x) => {
              const _newAmount = (newAmount) => {
                let temp = { ...newAmount };
                temp[i] = x.target.value;
                return temp;
              };
              setNewAmount(_newAmount);
            }}
          />
        ),
      };
    });
  };

  console.log(newAmount);

  // const converted = React.useRef({});

  // if (tableData?.length && !newAmount)
  //   converted.current = convertArrayToObject(tableData, "id");
  // if (newAmount)
  //   converted.current = {
  //     ...converted.current,
  //     [newAmount.id]: {
  //       ...converted.current[newAmount.id],
  //       amount: +newAmount.amount,
  //     },
  //   };

  const approve = () => {
    const approveData = data.contents

      ?.map((e, index) => {
        return {
          portfolioTransactionId: e.transactionId,
          portfolioAccountId: e.portfolioAccountId,
          amount: newAmount[index] ?? e.amount,
          chargeRateId: e.chargeRateId,
          expirationDate: e.expirationDate,
        };
      })
      .filter((e, i) => selected.some((e) => +e === i));
    setApproveData(approveData);
  };

  React.useEffect(() => {
    if (approveData.length) {
      dispatch(approveCharges(approveData)).then((res) => {
        setSelected([]);
        setDataList([]);
        getData();
      });
    }
  }, [approveData, dispatch, getData]);

  return (
    <>
      <span className="small">
        * Contains the List of Aproval Pending Charge Expired prior to this day
        (default previous 1 week)
      </span>

      <ButtonRender onClick={approve} />

      <Table
        columns={columns}
        authId={authId}
        data={tableData}
        sorting={false}
        onPageChange={(n) => changePage(n)}
        totalPage={data?.totalPages}
        totalRecords={data?.totalRecords}
        onPageSizeChange={(n) => changePageSize(n)}
        onSelect={(n, obj, rowData) => {
          setSelected(n);
        }}
        selectedRows={selected}
      />
      <ButtonRender onClick={approve} />
    </>
  );
};

export default ExpirationList;

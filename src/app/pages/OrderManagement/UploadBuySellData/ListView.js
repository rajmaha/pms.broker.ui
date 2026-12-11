import React, { useEffect, useState, useMemo, useCallback } from "react";
import { useDispatch, useSelector } from "react-redux";
import TabMenu from "app/components/TabMenu";
import { Wrapper } from "app/components/Layout";

import { convertToAd, dateFormatter } from "app/utils";
import Table from "app/components/Table";
import AddRemarksModal from "app/components/ConfirmationModal/AddRemarksModal";
import { useRefetchTrigger } from "app/components/Layout";

import { CONSTANT } from "common/static";
import { buySellOptionsArray } from "common/selectOptions";

import { deleteUploadData, fetchExcelData } from "api/excelImport";

import FormModal from "./FormModal";
import FilterForm from "./FilterForm";
import ProtectedComponent, { componentId, useAuth } from "app/authorization";

const modalInit = { open: false, data: null };
const ViewUploadList = ({ authId }) => {
  const [filterFormData, setFilterFormData] = React.useState({});
  return (
    <Wrapper>
      <FilterForm onFilter={(data) => setFilterFormData(data)} />

      <TabMenu authId={authId}>
        <TabMenu.Panel label="Recent">
          <ViewDetailsList
            filterFormData={filterFormData}
            isUploadedToday={true}
            authId={authId}
          />
        </TabMenu.Panel>
        <TabMenu.Panel label="History">
          <ViewDetailsList
            filterFormData={filterFormData}
            isUploadedToday={false}
            authId={authId}
          />
        </TabMenu.Panel>
      </TabMenu>
    </Wrapper>
  );
};
const ViewDetailsList = ({
  authId,
  isUploadedToday = true,
  filterFormData,
}) => {
  const { fullName, brokerId } = useSelector((state) => state.getAuth.profile);

  const { refetch, resetTrigger } = useRefetchTrigger();

  const [pageNumber, setPageNumber] = React.useState(1);
  const [pageSize, setPageSize] = React.useState(CONSTANT.DEFAULT_PAGE_SIZE);
  const [selected, setSelected] = React.useState([]);
  const [deleteModal, setDeleteModal] = useState({ ...modalInit });
  const [editModal, setEditModal] = useState({ ...modalInit });

  const [data, setData] = useState({ contents: [] });
  const dispatch = useDispatch();
  const { totalPages, currentPage, contents, totalRecords } = data;

  const getData = useCallback(
    () =>
      dispatch(
        fetchExcelData({
          ...filterFormData,
          pageNumber,
          pageSize,
          isUploadedToday: isUploadedToday,
        })
      ).then((res) => setData(res)),
    [dispatch, filterFormData, pageNumber, pageSize]
  );

  useEffect(() => {
    setSelected([]);
    getData();
  }, [getData]);

  refetch(getData, resetTrigger);

  const columns = [
    { title: "S.N", type: "index" },
    { title: "Data", field: "stockDirection" },
    { title: "Client Name", field: "client" },
    { title: "Stock", field: "stockSymbol" },
    { title: "Transaction No", field: "transactionNumber" },
    {
      title: "Date",
      type: "date",
      field: "date",
      sort: { direction: "ASC", type: "date" },
    },
    { title: "Share Type", field: "shareType" },
    { title: "Broker", field: "brokerNumber" },
    { title: "Qty", field: "quantity" },
    { title: "Rate", field: "rate", type: "amount" },
    { title: "Amount", field: "amount", type: "amount" },
    { title: "Comm. Amt", field: "commissionAmount", type: "amount" },
    { title: "CO Qty", field: "coQty" },
    {
      title: "Action",
      type: "action",
      actions: [
        {
          title: "edit",
          icon: "update",
          onClick: (rowData) => {
            setEditModal({ open: true, data: rowData });
          },
        },
        {
          title: "delete",
          icon: "delete",
          onClick: (rowData) => {
            setDeleteModal({ open: true, data: rowData.id });
          },
        },
      ],
    },
  ];
  const brokerColumns = [
    { title: "S.N", type: "index" },
    { title: "Data", field: "stockDirection" },
    { title: "Client Name", field: "client" },
    { title: "Stock", field: "stockSymbol" },
    { title: "Transaction No", field: "transactionNumber" },
    {
      title: "Date",
      type: "date",
      field: "date",
      sort: { direction: "ASC", type: "date" },
    },
    { title: "Share Type", field: "shareType" },
    { title: "Broker", field: "brokerNumber" },
    { title: "Qty", field: "quantity" },
    { title: "Rate", field: "rate", type: "amount" },
    { title: "Amount", field: "amount", type: "amount" },
    { title: "Comm. Amt", field: "commissionAmount", type: "amount" },
    { title: "CO Qty", field: "coQty" },
  ];
  const tableData = useMemo(
    () =>
      contents?.map((x) => {
        return {
          ...x,
          indexId: x?.id,
          stockDirection:
            buySellOptionsArray[x.floorsheetImport.stockDirection],
          client: x.clientName + "(" + x.clientCode + ")",
          id: x.id,
          stockSymbol: x.stockSymbol,
          transactionNumber: x.transactionNumber,
          date: convertToAd(dateFormatter(x.dateBS)),
          shareType: x.shareType,
          brokerNumber: x.brokerNumber,
          quantity: x.quantity,
          rate: x.rate,
          amount: x.amount,
          commissionAmount: x.commissionAmount,
          coQty: x.coQty ?? 0,
        };
      }),
    [contents]
  );

  const handleClick = {
    onDelete: () => {
      setDeleteModal({ open: true, data: selected?.join(",") });
    },
  };
  const ButtonRender = () => (
    <ProtectedComponent authId={authId} componentId={componentId.DELETE}>
      <div className="row justify-content-end">
        <div className="text-right">
          <button
            className="btn btn-danger btn-sm m-2"
            onClick={handleClick.onDelete}
            disabled={!selected.length}
          >
            Delete
          </button>
        </div>
      </div>
    </ProtectedComponent>
  );
  return (
    <>
      {editModal.open && (
        <FormModal
          show={editModal.open}
          handleClose={() => setEditModal({ ...modalInit })}
          data={editModal.data}
          onEdit={() => getData()}
        />
      )}
      <AddRemarksModal
        show={deleteModal.open}
        onClose={() => setDeleteModal({ ...modalInit })}
        onConfirm={({ remarks }) => {
          dispatch(deleteUploadData(deleteModal?.data, remarks)).then(() =>
            getData()
          );
          setDeleteModal({ ...modalInit });
        }}
      />

      {/* <FilterForm onFilter={(data) => setFilterFormData(data)} /> */}
      {!brokerId && <ButtonRender />}

      {!brokerId ? (
        <Table
          columns={columns}
          uniqueId={"id"}
          totalRecords={totalRecords}
          data={tableData}
          title={`Buy/Sell Data`}
          totalPage={totalPages}
          onPageChange={(n) => setPageNumber(n)}
          onPageSizeChange={(n) => setPageSize(n)}
          currentPage={currentPage}
          authId={authId}
          selectedRows={selected}
          uniqueId="indexId"
          onSelect={(n) => {
            setSelected(n);
          }}
        />
      ) : (
        <Table
          columns={brokerColumns}
          uniqueId={"id"}
          data={tableData}
          title={`Buy/Sell Data`}
          totalPage={totalPages}
          onPageChange={(n) => setPageNumber(n)}
          onPageSizeChange={(n) => setPageSize(n)}
          currentPage={currentPage}
          authId={authId}
        />
      )}
      {!brokerId && <ButtonRender />}
    </>
  );
};
export default ViewUploadList;

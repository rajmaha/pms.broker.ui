import React from "react";
import Table from "app/components/Table";
import { useScroll } from "app/shared/hooks";

const ViewSellData = ({ data }) => {
  const { ref, scrollToBottom, scrollToTop } = useScroll();
  if (!data.length) return <div />;
  console.log(data);

  const columns = [
    { title: "Client name", field: "clientName" },
    { title: "Stock", field: "stockSymbol" },
    { title: "Transaction No", field: "transactionNumber" },
    { title: "Date BS", field: "dateBS" },
    { title: "Share Type", field: "shareType" },
    { title: "Seller", field: "brokerId" },
    { title: "Qty", field: "quantity", align: "right" },
    { title: "Rate", field: "rate", align: "right" },
    { title: "Amt", field: "amount", align: "right" },
    {
      title: "Commission Amt.",
      field: "commissionAmount",
      align: "right",
      type: "amount",
    },
    { title: "Status", field: "status" },
    { title: "CO. Qty", field: "coQty" },
  ];

  return (
    <div ref={ref}>
      <p className="pointer underline text-primary" onClick={scrollToBottom}>
        Go to bottom
      </p>
      <Table columns={columns} data={data} />
      <p className="pointer underline text-primary mt-4" onClick={scrollToTop}>
        Go to Top
      </p>
    </div>
  );
};

export default ViewSellData;

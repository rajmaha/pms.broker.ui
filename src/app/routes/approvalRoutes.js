import React, { lazy, useEffect, useState } from "react";
import * as id from "app/authorization/authId";
import { fetchBillsList } from "api/bill";
import { useDispatch } from "react-redux";

const PendingOrder = lazy(() =>
  import("app/pages/Billing/BillMapping/ApprovalPending")
);
// const ApprovedOrders = lazy(() =>
//   import("app/pages/BillMapping/ApprovedOrders")
// );

export const useApprovalRoutes = () => {
  const dispatch = useDispatch();
  const [data, setData] = useState({});

  useEffect(() => {
    dispatch(fetchBillsList()).then((res) => {
      setData(res.data?.contents);
    });
  }, [dispatch]);

  return [
    {
      path: "/app/approval/client-approval",
      name: () => <>Client Approval</>,
      component: PendingOrder,
      authId: id.BILL_MAPPING_APPROVAL_PENDING,
    },
    {
      path: "/app/approval/portfolio-approval",
      name: "Portfolio Approval",
      component: PendingOrder,
      authId: id.BILL_MAPPING_APPROVAL_PENDING,
    },

    // {
    //   path: "/app/bill-mapping/approved-orders",
    //   shortPath: "/bill-mapping/approved-orders",
    //   name: "Approved Orders",
    //   component: ApprovedOrders,
    //   authId: id.APPROVED_ORDER,
    // },
  ];
};
const approvalRoutes = [
  {
    path: "/app/approval/client-approval",
    name: "Client Approval",
    component: PendingOrder,
    authId: id.BILL_MAPPING_APPROVAL_PENDING,
  },
  {
    path: "/app/approval/portfolio-approval",
    name: "Portfolio Approval",
    component: PendingOrder,
    authId: id.BILL_MAPPING_APPROVAL_PENDING,
  },
];

export default approvalRoutes;

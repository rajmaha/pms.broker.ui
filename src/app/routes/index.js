import React, { lazy, Suspense } from "react";
import { Redirect, Route, Switch, useHistory } from "react-router-dom";
import FullPageLoader from "app/shared/loaders/FullPageLoader";

import { useAuth } from "app/authorization";

import chargeRoutes from "./chargeRoutes";
import orderManagementRoutes from "./orderManagementRoutes";

const Dashboard = lazy(() => import("app/pages/Dashboard"));
const MyPortfolio = lazy(() => import("app/pages/Dashboard/MyPortfolio"));
const ProfitLoss = lazy(() => import("app/pages/Dashboard/ProfitLoss"));

const ChangePassword = lazy(() => import("app/pages/Profile/ChangePassword"));
const Account = lazy(() => import("app/pages/Profile/Account"));

const DASHBOARD = "DASHBOARD";

export const routes = [
  {
    path: "/app/dashboard",
    name: "Dashboard",
    component: Dashboard,
    authId: DASHBOARD,
    icon: "mdi mdi-gauge",
    hideInSidebar: true,
  },
  {
    path: "/app/dashboard/:id",
    name: "Dashboard",
    component: Dashboard,
    authId: DASHBOARD,
    icon: "mdi mdi-gauge",
    hideInSidebar: true,
  },

  {
    path: "/app/order-management",
    name: "Order Mgmt",
    dropDownMenu: orderManagementRoutes,
    authId: "ORDER_MGMT",
    icon: "mdi mdi-contacts",
  },
];

export const useRoutes = () => {
  return [...routes];
};

const allRoutes = [
  ...routes.filter((e) => !e.dropDownMenu),
  ...chargeRoutes,
  ...orderManagementRoutes,

  {
    path: "/app/profile/change-password",
    name: "Change Password",
    exact: true,
    component: ChangePassword,
    authId: "CHANGE_PASSWORD",
    hideInSidebar: true,
  },
  {
    path: "/app/profile/account",
    name: "Manage Account",
    exact: true,
    component: Account,
    authId: "CHANGE_PASSWORD",
    hideInSidebar: true,
  },
];

const Routes = () => {
  const { isAuthorized, checkAuth } = useAuth();

  const history = useHistory();
  React.useEffect(() => {
    const listenerHandler = () => {
      //CHECK Authorization here
    };
    const unListen = history.listen(listenerHandler);

    return () => unListen();
  }, [history]);
  return (
    <Suspense fallback={<FullPageLoader />}>
      <Switch>
        <Route
          exact
          path="/app/dashboard"
          component={() => <Dashboard authId={"DASHBOARD"} />}
        />
        <Route
          exact
          path="/app/profit-loss"
          component={() => <ProfitLoss authId={"DASHBOARD"} />}
        />
        <Route
          exact
          path="/app/my-portfolio"
          component={() => <MyPortfolio authId={"DASHBOARD"} />}
        />

        <Route
          exact
          path="/app/profile/change-password"
          component={ChangePassword}
        />
        <Route exact path="/app/profile/account" component={Account} />

        {allRoutes.map((e) => {
          if (
            e.authId &&
            isAuthorized({ authId: e.authId, componentId: e.componentId }) &&
            e.component
          ) {
            return (
              <Route
                key={e.path}
                exact
                path={e.path}
                // component={e.component}
                component={checkAuth(e.component, e.authId, e.componentId)}
              />
            );
          } else return null;
        })}
        <Redirect to="/app/dashboard" />
      </Switch>
    </Suspense>
  );
};

export default Routes;

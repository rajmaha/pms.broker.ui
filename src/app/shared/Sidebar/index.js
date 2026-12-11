import React, { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { useAuth } from "app/authorization";
import { useSelector, useDispatch } from "react-redux";
import { useRoutes } from "app/routes";
import CollapsedMenu from "./CollapsedMenu";
import sidebarLogo from "assets/images/sidebarLogo.png";
import SidebarLogoLong from "assets/images/sidebarLogoLong.png";
import { Config } from "Config";

const Sidebar = ({ drawerOpen }) => {
  const location = useLocation();
  const [state, setState] = useState({});
  const routes = useRoutes();
  const { refUserId } = useSelector((state) => state.getAuth);
  const { checkMenuAuth } = useAuth();

  const dispatch = useDispatch();

  const toggleMenuState = (menuState) => {
    if (state[menuState]) {
      setState({ [menuState]: false });
    } else if (Object.keys(state).length === 0) {
      setState({ [menuState]: true });
    } else {
      Object.keys(state).forEach((i) => {
        setState({ [i]: false });
      });
      setState({ [menuState]: true });
    }
  };

  const isPathActive = (path) => {
    return location.pathname === path;
  };

  // const className = drawerOpen ? "" : "active";
  // const title = drawerOpen ? "PMS-Demo" : "PD";
  return (
    <nav className={`sidebar sidebar-offcanvas `} id="sidebar">
      <div className="text-center justify-content-center d-flex align-items-center">
        {drawerOpen ? (
          <img
            src={SidebarLogoLong}
            alt="logo"
            style={{ maxWidth: 230 }}
            className="py-4"
          />
        ) : (
          <img src={sidebarLogo} alt="logo" style={{ maxWidth: 60 }} />
        )}
      </div>
      asasfasf
      <ul className="nav">
        {routes.map((e) => {
          if (checkMenuAuth({ authId: e.authId })) {
            if (e.hideInSidebar) return null;
            if (e.name === "Accounting") {
              return (
                <li key={e.path} className={"nav-item"}>
                  <a
                    href={`${Config.accountingUrl}?q=${refUserId}`}
                    // http://45.115.218.198:1011
                    className="nav-link"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <i className={`${e.icon}  menu-icon`}></i>
                    <span className="menu-title">
                      <span>{e.name}</span>
                    </span>
                  </a>
                </li>
              );
            }
            if (e.dropDownMenu) {
              return (
                <li
                  className={
                    isPathActive(e.path) ? "nav-item active" : "nav-item"
                  }
                  key={e.path}
                >
                  <div
                    className={
                      state[e.name] ? "nav-link menu-expanded" : "nav-link"
                    }
                    onClick={() => toggleMenuState(e.name)}
                    data-toggle="collapse"
                  >
                    <i className={`${e.icon}  menu-icon`}></i>
                    <span className="menu-title">
                      <span>{e.name}</span>
                    </span>
                    {/* <span class="badge badge-danger">4</span> */}
                    <i className="menu-arrow"></i>
                  </div>
                  <CollapsedMenu
                    subRoutes={e.dropDownMenu}
                    open={state[e.name]}
                    isPathActive={isPathActive}
                  />
                </li>
              );
            }
            return (
              <li
                key={e.path}
                className={
                  isPathActive(e.path) ? "nav-item active" : "nav-item"
                }
                onClick={() => dispatch({ type: "RESET_LOADING" })}
              >
                <Link className="nav-link" to={e.path}>
                  <i className={`${e.icon}  menu-icon`}></i>
                  <span className="menu-title">
                    <span>{e.name}</span>
                  </span>
                </Link>
              </li>
            );
          } else return null;
        })}
      </ul>
    </nav>
  );
};

export default Sidebar;

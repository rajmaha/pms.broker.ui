import React from "react";
import { Collapse } from "react-bootstrap";
import { useDispatch } from "react-redux";
import { useAuth } from "app/authorization";
import { Link } from "react-router-dom";

const CollapsedMenu = ({ subRoutes, open, isPathActive }) => {
  const { isAuthorized } = useAuth();
  const dispatch = useDispatch();
  return (
    <Collapse in={open}>
      <ul className="nav flex-column sub-menu">
        {subRoutes.map((e) => {
          if (e.hideInSidebar) return null;
          if (isAuthorized({ authId: e.authId }))
            return (
              <li className="nav-item" key={e.path}>
                <Link
                  className={
                    isPathActive(e.path) ? "nav-link active" : "nav-link"
                  }
                  to={e.path}
                  onClick={() => dispatch({ type: "RESET_LOADING" })}
                >
                  <span>{e.name}</span>
                </Link>
              </li>
            );
          else return null;
        })}
      </ul>
    </Collapse>
  );
};

export default CollapsedMenu;

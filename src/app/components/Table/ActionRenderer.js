import React from "react";
import PropTypes from "prop-types";
import Protected, { componentId } from "app/authorization";

const NO_AUTH = "NO_AUTH";
const type = ["read", "create", "update", "delete"];
function ActionRenderer({ action: a, data: d, authId }) {
  const { tooltip, onClick, ...otherProps } = a;
  const noAuth =
    authId === NO_AUTH || a.authId === NO_AUTH || d.authId === NO_AUTH;
  switch (a.icon) {
    case "read":
      if (noAuth) {
        return (
          <button
            onClick={onClick}
            className="btn btn-xs btn-primary px-2 mr-2 btn-icon"
            data-toggle="tooltip"
            title={tooltip || "View"}
            type="button"
            {...otherProps}
          >
            <i className="mdi mdi mdi-eye action__link mr-0 text-white"></i>
          </button>
        );
      }
      return (
        <Protected authId={authId} componentId={componentId.READ}>
          <button
            onClick={onClick}
            className="btn btn-xs btn-primary px-2 mr-2 btn-icon"
            data-toggle="tooltip"
            type="button"
            title={a.tooltip || "View"}
            {...otherProps}
          >
            <i className="mdi mdi mdi-eye action__link mr-0 text-white"></i>
          </button>
        </Protected>
      );
    case "create":
      if (noAuth) {
        return (
          <button
            onClick={onClick}
            className="btn btn-xs btn-primary px-2 mr-2 btn-icon"
            data-toggle="tooltip"
            title={tooltip || "Create"}
            type="button"
            {...otherProps}
          >
            <i className="mdi mdi mdi-plus-circle action__link mr-0 text-white"></i>
          </button>
        );
      }
      return (
        <Protected authId={authId} componentId={componentId.CREATE}>
          <button
            onClick={onClick}
            className="btn btn-xs btn-primary px-2 mr-2 btn-icon"
            data-toggle="tooltip"
            type="button"
            title={tooltip || "Create"}
            {...otherProps}
          >
            <i className="mdi mdi mdi-plus-circle action__link mr-0 text-white"></i>
          </button>
        </Protected>
      );
    case "update":
      if (noAuth) {
        return (
          <button
            onClick={onClick}
            className="btn btn-xs btn-info px-2 mr-2 btn-icon"
            data-toggle="tooltip"
            title={tooltip || "Update"}
            type="button"
            {...otherProps}
          >
            <i className="mdi mdi-square-edit-outline mr-0 text-white"></i>
          </button>
        );
      }
      return (
        <Protected authId={authId} componentId={componentId.UPDATE}>
          <button
            onClick={onClick}
            className="btn btn-xs btn-info px-2 mr-2 btn-icon"
            data-toggle="tooltip"
            type="button"
            title={tooltip || "Update"}
            {...otherProps}
          >
            <i className="mdi mdi-square-edit-outline mr-0 text-white"></i>
          </button>
        </Protected>
      );
    case "delete":
      if (noAuth) {
        return (
          <button
            onClick={onClick}
            className="btn btn-xs btn-danger px-2 mr-2 btn-icon"
            data-toggle="tooltip"
            type="button"
            title={tooltip || "Delete"}
            {...otherProps}
          >
            <i className="mdi mdi mdi-delete mr-0 text-white"></i>
          </button>
        );
      }
      return (
        <Protected authId={authId} componentId={componentId.DELETE}>
          <button
            onClick={onClick}
            className="btn btn-xs btn-danger px-2 mr-2 btn-icon"
            data-toggle="tooltip"
            type="button"
            title={tooltip || "Delete"}
            {...otherProps}
          >
            <i className="mdi mdi mdi-delete mr-0 text-white"></i>
          </button>
        </Protected>
      );
    default:
      if (noAuth) {
        return <>{a.icon(d)}</>;
      }

      if (typeof a.icon === "function")
        return (
          <Protected
            authId={a.authId ?? authId}
            componentId={componentId[a.componentId?.toUpperCase()]}
          >
            {a.icon(d)}
          </Protected>
        );
      else
        throw new Error(
          `pass in icon type as on of the ${type} else add a custom icon prop with a react element like icon:()=><i>Icon here</i>`
        );
  }
}

ActionRenderer.propType = {
  action: PropTypes.exact({
    tooltip: PropTypes.string,
    icon: PropTypes.oneOfType([
      PropTypes.oneOf(["read", "create", "update", "delete"]),
      PropTypes.element,
    ]).isRequired,
    onClick: PropTypes.func.isRequired,
  }),
  //data todo
};

export default ActionRenderer;

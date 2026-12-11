import * as React from "react";

import Protected, { useAuth } from "app/authorization";

const TabContext = React.createContext();

const useTabContext = () => {
  const context = React.useContext(TabContext);
  if (!context) {
    throw new Error("Tab Menu should be rendered inside Tab Component");
  }
  return context;
};

// function useEffectAfterMount(cb, dependencies) {
//   const justMounted = React.useRef(true);
//   React.useEffect(() => {
//     if (!justMounted.current) {
//       return cb();
//     }
//     justMounted.current = false;
//   }, dependencies);
// }

//if both deaultActive and defaultActiveIndex is Present defaultActiveIndex is given priority
function TabMenu({
  defaultActiveIndex = 1,
  defaultActive,
  authId: parentAuthId,
  children,
  onPanelChange,
}) {
  const { isAuthorized } = useAuth();

  const data = (() => {
    if (Array.isArray(children))
      return children.map((e, i) => {
        const { label, authId = parentAuthId, componentId } = e.props;
        const authorized = authId
          ? isAuthorized({
              componentId,
              authId,
            })
          : true;

        return { label, authorized };
      });
    else {
      const { label, authId = parentAuthId, componentId } = children.props;

      const authorized = authId
        ? isAuthorized({
            componentId,
            authId,
          })
        : true;

      return [{ label, authorized }];
    }
  })();
  const [active, setActive] = React.useState(
    data[defaultActiveIndex - 1]?.label ?? defaultActive
  );

  // useEffectAfterMount(() => {
  //   if (defaultActiveIndex) setActive();
  //   else if (defaultActive) setActive(defaultActive);
  // }, [defaultActiveIndex, defaultActive, data]);

  const value = React.useMemo(() => ({ active, setActive, parentAuthId }), [
    active,
    parentAuthId,
  ]);

  const activeClassName = "active font-weight-bold text-primary";
  const inActiveClassName = "btn btn-secondary btn-xs";

  const activeLiClassName = "border-primary";
  const inActiveLiClassName = "border-transparent";
  return (
    <TabContext.Provider value={value}>
      <ul className="nav nav-tabs w-100 mt-4 mb-4">
        {data.map((e, i) => {
          const isActive = active === e.label;
          if (!e.authorized) return null;
          return (
            <li
              className={`nav-item mr-1 ${
                isActive ? activeLiClassName : inActiveLiClassName
              }`}
              style={{
                borderTopWidth: "3px",
                borderTopStyle: "solid",
                borderRadius: 5,
                lineHeight: 1,
              }}
              key={e.label}
            >
              <button
                className={`nav-link ${
                  isActive ? activeClassName : inActiveClassName
                } `}
                onClick={() => {
                  onPanelChange &&
                    onPanelChange({ label: e.label, index: i + 1 });
                  setActive(e.label);
                }}
              >
                {e.label}
              </button>
            </li>
          );
        })}
      </ul>
      {children}
    </TabContext.Provider>
  );
}

//Panel can have its own authId apart from authId provided in parent;
// Panel's authId is given Priority
function Panel({ label, componentId, authId, children }) {
  const { active, parentAuthId } = useTabContext();

  if (active === label) {
    if ((parentAuthId ?? authId) && componentId) {
      return (
        <Protected authId={parentAuthId ?? authId} componentId={componentId}>
          {children}
        </Protected>
      );
    }
    return <>{children}</>;
  }
  return null;
}

TabMenu.Panel = Panel;

export default TabMenu;

import React, { useState, useContext } from "react";
import Protected, { componentId } from "app/authorization";
import PropTypes from "prop-types";
import Wrapper from "./Wrapper";
import Filter from "./Filter";
import FormLayout from "./FormLayout";
import DisplayWrapper from "./DisplayWrapper";
import PageHeader from "./PageHeader";

const LayoutContext = React.createContext([{}, () => {}]);

export const useRefetchTrigger = () => {
  const [bool, setBool] = useContext(LayoutContext);

  const refetch = React.useCallback(
    (cb) => {
      if (bool) {
        cb();
        setBool(false);
      }
    },
    [bool, setBool]
  );

  const triggerRefetch = React.useCallback(() => {
    setBool(true);
  }, [setBool]);

  const resetTrigger = React.useCallback(() => {
    setBool(false);
  }, [setBool]);

  const triggered = bool;
  return { triggerRefetch, resetTrigger, triggered, refetch };
};

const Layout = ({
  authId,
  addBtnText = "Add",
  AddModal,
  ListView,
  children,
}) => {
  const [formModal, setFormModal] = useState(false);

  const [bool, setBool] = useState(false);
  return (
    <LayoutContext.Provider value={[bool, setBool]}>
      <Wrapper>
        {AddModal &&
          (Array.isArray(addBtnText) ? (
            <div>here</div> //TODO
          ) : (
            <Protected authId={authId} componentId={componentId.CREATE}>
              <div className="mb-3">
                <button
                  className="btn btn-primary btn-sm font-weight-bold"
                  onClick={() => setFormModal(true)}
                >
                  {addBtnText}
                </button>
                {formModal && AddModal(formModal, setFormModal)}
              </div>
            </Protected>
          ))}
        {ListView && (
          <Protected authId={authId} componentId={componentId.READ}>
            <ListView />
          </Protected>
        )}
        {children}
      </Wrapper>
    </LayoutContext.Provider>
  );
};

Layout.propTypes = {
  authId: PropTypes.string.isRequired,
  addBtnText: PropTypes.string,
  AddModal: PropTypes.func,
  ListView: PropTypes.func,
};
export default Layout;

export { Wrapper, Filter, FormLayout, DisplayWrapper, PageHeader };

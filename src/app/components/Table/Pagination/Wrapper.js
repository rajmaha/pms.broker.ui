import React, { useState, useEffect } from "react";
import { Pagination } from "react-bootstrap";
import PropTypes from "prop-types";
import getPaginationNumbers from "./getPaginationNumbers";

const PaginationWrapper = (props) => {
  const {
    totalPage,
    onPageChange,
    currentPage = 1,
    pageSize = 15,
    onPageSizeChange,
    flipped = false,
    children,
    totalRecords = "",
  } = props;
  const [active, setActive] = useState(+currentPage || 1);
  const [pageSizeValue, setPageSizeValue] = useState(pageSize);

  useEffect(() => {
    const value = (active) => (currentPage !== active ? currentPage : active);
    setActive(value);
  }, [currentPage]);

  useEffect(() => {
    const value = (pageSizeValue) =>
      pageSizeValue !== pageSize ? pageSize : pageSizeValue;
    setPageSizeValue(value);
  }, [pageSize]);

  const isFirstPage = active === 1;
  const isLastPage = active === totalPage;

  const goToPage = (n) => {
    setActive(n);
    onPageChange(n);
  };

  const onPageSizeValueChange = (e) => {
    const { value } = e.currentTarget;
    goToPage(1);
    onPageSizeChange(+value);
    setPageSizeValue(+value);
  };

  function PaginationRender() {
    return (
      <Pagination className="m-0" style={{ zIndex: 0 }}>
        {!isFirstPage && (
          <>
            <Pagination.Item onClick={() => goToPage(1)}>First</Pagination.Item>
            <Pagination.First onClick={() => goToPage(active - 1)} />
          </>
        )}
        {getPaginationNumbers(active, totalPage, goToPage)}
        {!isLastPage && (
          <>
            <Pagination.Last onClick={() => goToPage(active + 1)} />
            <Pagination.Item onClick={() => goToPage(totalPage)}>
              Last
            </Pagination.Item>
          </>
        )}
      </Pagination>
    );
  }

  function PaginationInfoRender() {
    return (
      <>
        <div
          className="d-flex align-items-center justify-content-between text-monospace"
          style={{ fontSize: 12, color: "#757575" }}
        >
          <div className="mr-3">
            <span>Rows</span>
            <select onChange={onPageSizeValueChange} value={pageSizeValue}>
              <option>15</option>
              <option>50</option>
              <option>100</option>
              <option>200</option>
              <option>500</option>
              <option>1000</option>
            </select>
          </div>
          <div
            className="text-monospace"
            style={{ fontSize: 12, color: "#757575" }}
          >
            {`Showing ${active} of ${totalPage} total pages`}
          </div>
        </div>
      </>
    );
  }
  function PaginateUI() {
    if (!totalPage) return null;
    if (!!totalPage)
      return (
        <>
          <div className="row align-items-center  my-3 mx-0 justify-content-between">
            {flipped ? (
              <>
                <PaginationRender />
                <PaginationInfoRender />
              </>
            ) : (
              <>
                <PaginationInfoRender />
                <PaginationRender />
              </>
            )}
          </div>
          <div
            className="text-monospace d-flex justify-content-end mt-n2"
            style={{ fontSize: 12, color: "#757577" }}
          >
            <span className="font-weight-bold mr-2">{`Total Records: ${totalRecords}`}</span>
          </div>
        </>
      );
  }

  return (
    <>
      <PaginateUI />
      {children}
      <PaginateUI />
    </>
  );
};

PaginationWrapper.propType = {
  totalPage: PropTypes.number.isRequired,
  onPageChange: PropTypes.func.isRequired,
  currentPage: PropTypes.number,
  onPageSizeChange: PropTypes.func.isRequired,
  flipped: PropTypes.bool,
  pageSize: PropTypes.number,
};
export default PaginationWrapper;

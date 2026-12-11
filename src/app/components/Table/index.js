import React, { useState, useEffect, useRef } from "react";
import PropTypes from "prop-types";
import { ErrorBoundary } from "react-error-boundary";

import ErrorPage from "app/pages/ErrorPage";
import { CONSTANT } from "common/static";

import { useIsCheckedState, useSortAndFilter } from "./hooks";

import ExportButton from "./ExportButton";
import { PaginationWrapper } from "./Pagination";
import TableData from "./TableData";

import PageHeader from "../Layout/PageHeader";
import SearchBar from "app/components/SearchBar";

const Checkbox = ({ onChange, checked }) => {
  return (
    <input
      type="checkbox"
      aria-label="Checkbox for following text input"
      name="checked"
      onChange={onChange}
      checked={checked}
    />
  );
};

const ASC = "ASC";
// const DESC = "DESC";

const isNotSortable = (type) =>
  type === "action" || type === "index" || type === "render";

const TableHeader = ({
  style,
  type,
  data,
  id,
  isActiveSortColumn,
  sortDirection,
  ...otherProps
}) => {
  const [hovered, setHovered] = React.useState(false);

  const arrowDirection = sortDirection === ASC ? "up" : "down";
  if (type === "date" || type === "datetime") {
    return (
      <React.Fragment>
        {["BS", "AD"].map((dataType) => (
          <th
            key={dataType}
            style={style}
            onMouseOver={() => setHovered(true)}
            onMouseLeave={() => setHovered(false)}
            className={`pr-3 pointer`}
            {...otherProps}
          >
            {data} {dataType}
            {(isActiveSortColumn || hovered) && !isNotSortable(type) && (
              <i
                className={`mdi mdi-arrow-${arrowDirection} position-absolute text-secondary `}
                style={{ right: 2 }}
              />
            )}
          </th>
        ))}
      </React.Fragment>
    );
  }
  return (
    <th
      style={style}
      width={type === "action" || type === "index" ? 20 : "auto"}
      onMouseOver={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      className={`pr-3 pointer ${id}`}
      {...otherProps}
    >
      {data}
      {(isActiveSortColumn || hovered) && !isNotSortable(type) && (
        <i
          className={`mdi mdi-arrow-${arrowDirection} position-absolute text-secondary `}
          style={{ right: 2 }}
        />
      )}
    </th>
  );
};
//if onSelect prop is passed then the row will have select property and an additional column with checkbox appears
//onSelect returns each row whole data
// if all selected then returns the whole data;
const Table = ({
  columns,
  data,
  onSelect,
  uniqueId,
  authId,
  selectedRows,
  totalPage,
  onPageChange,
  currentPage,
  pageSize = CONSTANT.DEFAULT_PAGE_SIZE,
  onPageSizeChange,
  className = {},
  exportAs = {}, // {excel,pdf,csv}
  title,
  hasFilter = true,
  sorting = true,
  totalRecords,
}) => {
  const { processedData, filterBy, sort, sortConfig } = useSortAndFilter(
    columns,
    data
  );

  const { isChecked, onCheckOne, onCheckAll } = useIsCheckedState(
    selectedRows,
    onSelect
  );

  const isAllChecked = !processedData?.some((e, i) => {
    return !isChecked[e[uniqueId] ?? i];
  });

  const tableRef = useRef();

  useEffect(() => {
    if (totalPage)
      if (!currentPage) {
        console.warn(
          "Please pass currentPage props as well else You might run into issues"
        );
      }
  }, [currentPage, totalPage]);

  const [currentActivePage, setCurrentActivePage] = useState(currentPage ?? 1); //for indexing
  const [currentPageSize, setCurrentPageSize] = useState(pageSize); // only required for indexing
  const changePageSize = (n) => {
    onPageSizeChange && onPageSizeChange(n);
    setCurrentPageSize(n);
  };

  const changePageNumber = (n) => {
    onPageChange(n);
    setCurrentActivePage(n);
  };

  const columnLength = React.useMemo(() => {
    return columns.reduce(
      (count, current) => {
        if (current.type === "date") {
          count = count + 2;
          return count;
        }
        count++;
        return count;
      },
      onSelect ? 1 : 0
    );
  }, [columns, onSelect]);

  /*
    THIS IS TO CHECK WHETHER COLUMN IS OF FOLLOWING FIELD
    IF IT IS ..., RENDER VALUE BASED ON CERTAIN OPERATION
  */
  const tableHeads = ["fullname", "clientname", "resourcemanager"];

  // --------------------------------------------------------

  return (
    <ErrorBoundary FallbackComponent={ErrorPage}>
      {title && (
        <PageHeader
          title={title}
          btnRender={
            !!processedData?.length ? (
              <ExportButton exportRef={tableRef} exportAs={exportAs} />
            ) : null
          }
        />
      )}

      <PaginationWrapper
        totalPage={totalPage}
        onPageChange={changePageNumber}
        currentPage={currentActivePage}
        onPageSizeChange={changePageSize}
        pageSize={currentPageSize}
        totalRecords={totalRecords}
      >
        {hasFilter && !!data?.length && (
          <div className="row justify-content-start">
            <div className="col-lg-3 col-md-3 col-sm-6">
              <SearchBar
                placeholder="filter"
                onChange={(data) => filterBy(data)}
              />
            </div>
          </div>
        )}
        <div className="table-responsive mt-3" style={{ maxHeight: "70vh" }}>
          <table
            className={`custom__table table table-hover table-striped table-bordered ${
              className.table ?? ""
            }`}
            ref={tableRef}
          >
            <thead>
              <tr>
                {columns?.map((c, i) => {
                  const {
                    type,
                    style,
                    title,
                    render,
                    field,
                    id,
                    isHidden = false,
                  } = c;

                  return (
                    <>
                      {isHidden ? null : (
                        <TableHeader
                          id={id}
                          style={style}
                          type={type}
                          data={(render && render()) || title}
                          key={i}
                          onClick={() => {
                            if (!isNotSortable(type) && sorting)
                              sort({ type, field });
                          }}
                          isActiveSortColumn={sortConfig.field === field}
                          sortDirection={sortConfig.direction}
                        />
                      )}
                    </>
                  );
                })}
                {onSelect && (
                  <th>
                    <Checkbox
                      onChange={(e) => onCheckAll(e, processedData, uniqueId)}
                      checked={isAllChecked}
                    />
                  </th>
                )}
              </tr>
            </thead>
            <tbody>
              {!processedData?.length ? (
                <tr>
                  <td colSpan={columnLength}>No Data Found</td>
                </tr>
              ) : (
                processedData.map((d, i) => {
                  const key = uniqueId ? d[uniqueId] ?? i : i;
                  const rowIndex =
                    i + (currentActivePage - 1) * currentPageSize;
                  return (
                    <tr
                      key={key}
                      onDoubleClick={() => {
                        if (onSelect) {
                          onCheckOne(key, d);
                        }
                      }}
                      className={`pointer ${
                        d?.isAmountSame === "highlight" ? "bg-highlight" : ""
                      } ${isChecked[key] ? "bg-selected" : ""}`}
                    >
                      {columns.map((c) => {
                        // -------------  this conditional checks headiing and decides whether to render child as locwercase or not
                        if (
                          tableHeads.includes(
                            c.title?.split(" ").join("").toLowerCase()
                          )
                        ) {
                          if (typeof d[c.field] === "string")
                            d[c.field] = `${d[c.field]}`?.toUpperCase();
                        }
                        // ------------------------------ Conditional End
                        return (
                          <>
                            {c?.isHidden ? null : (
                              <TableData
                                column={c}
                                data={d}
                                key={c.title}
                                rowIndex={rowIndex}
                                dataIndex={i}
                                authId={authId}
                              />
                            )}
                          </>
                        );
                      })}
                      {onSelect && (
                        <td>
                          <Checkbox
                            checked={isChecked[key] ?? false}
                            onChange={(e) => onCheckOne(key, d)}
                          />
                        </td>
                      )}
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>
      </PaginationWrapper>
    </ErrorBoundary>
  );
};
Table.propType = {
  totalPage: PropTypes.number,
  onPageChange: PropTypes.func,
  currentPage: PropTypes.number,
  onPageSizeChange: PropTypes.func,
  selectedRowss: PropTypes.array,
  className: PropTypes.shape({
    table: PropTypes.string,
  }),
  exportAs: PropTypes.shape({
    excel: PropTypes.string,
    pdf: PropTypes.string,
    csv: PropTypes.string,
  }),
};

export default Table;

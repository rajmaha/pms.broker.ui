import React from "react";
import XLSX from "xlsx";
import { Dropdown, DropdownButton } from "react-bootstrap";

import { useReactToPrint } from "react-to-print";

// function addExtension(){}
function ExportButton({ exportRef, exportAs }) {
  const handlePrint = useReactToPrint({
    content: () => exportRef.current,
    pageStyle: "",
  });

  const showAllExports = typeof exportAs === "string";
  const commonName = showAllExports
    ? exportAs
    : exportAs?.excel ?? exportAs?.pdf ?? exportAs?.csv;

  const onlyOneExport = Object.keys(exportAs)?.length === 1;

  function exportExcel() {
    const wb = XLSX.utils.table_to_book(exportRef.current);
    XLSX.writeFile(
      wb,
      (exportAs?.excel ?? commonName ?? "NabilExcel") + ".xlsx"
    );
    return false;
  }
  function exportCsv() {
    const wb = XLSX.utils.table_to_book(exportRef.current);
    XLSX.writeFile(
      wb,
      (exportAs?.excel ?? exportAs ?? commonName ?? "NabilExcel") + ".csv"
    );
    return false;
  }

  if (!commonName) return null;
  if (onlyOneExport) {
    if (exportAs?.excel)
      return (
        <button
          className="btn btn-outline-info btn-sm m-2"
          onClick={exportExcel}
        >
          <i className="mdi mdi-file-excel" />
          <span> Excel</span>
        </button>
      );
    if (exportAs?.pdf)
      return (
        <button className="btn btn-primary btn-sm m-2">
          <i className="mdi mdi-file-excel" />
          <span>Pdf</span>
        </button>
      );
    if (exportAs?.csv)
      return (
        <button className="btn btn-primary btn-sm m-2">
          <i className="mdi mdi-file-excel" />
          <span>Csv</span>
        </button>
      );
  }

  return (
    <DropdownButton
      id="dropdown-basic-button"
      title={
        <span>
          <i className="mdi mdi-export" />
          Export
        </span>
      }
      className="position-static"
    >
      {(exportAs.excel || showAllExports) && (
        <Dropdown.Item onClick={exportExcel}>
          <i className="mdi mdi-file-excel text-primary" />
          <span className="ml-2">excel (.xlsx)</span>
        </Dropdown.Item>
      )}
      {(exportAs.csv || showAllExports) && (
        <Dropdown.Item onClick={exportCsv}>
          <i className="mdi mdi-file-chart text-info" />
          <span className="ml-2">csv (.csv)</span>
        </Dropdown.Item>
      )}
      {(exportAs.pdf || showAllExports) && (
        <Dropdown.Item onClick={handlePrint}>
          <i className="mdi mdi-file-pdf text-danger" />
          <span className="ml-2">pdf (.pdf)</span>
        </Dropdown.Item>
      )}
    </DropdownButton>
  );
}
export default ExportButton;

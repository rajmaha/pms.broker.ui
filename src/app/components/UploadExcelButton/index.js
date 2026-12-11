import React from "react";
import { Spinner } from "react-bootstrap";
import { excelToJSON } from "app/utils";

const UploadExcelButton = ({ onUpload, label = "Upload Excel", disabled }) => {
  const fileInputRef = React.useRef(null);
  const [uploading, setUploading] = React.useState(false); // state f
  const handleChange = {
    browseFile: async (e) => {
      setUploading(true);
      const onlyFirstFile = e.currentTarget.files[0];
      excelToJSON(onlyFirstFile, (row) => {
        onUpload(row);
        setUploading(false);

        fileInputRef.current.value = null;
      });

      // e.reset();
    },
  };
  return (
    <label
      className="btn btn-primary btn-sm font-weight-bold m-0"
      htmlFor="file-upload"
    >
      <i className="mdi mdi-file-excel"> </i>
      {label}
      {uploading && <Spinner animation="border" size="sm" />}
      <input
        ref={fileInputRef}
        type="file"
        id="file-upload"
        style={{ display: "none" }}
        accept=".xlsx"
        onChange={(e) => handleChange.browseFile(e)}
        disabled={disabled}
      />
    </label>
  );
};
export default UploadExcelButton;

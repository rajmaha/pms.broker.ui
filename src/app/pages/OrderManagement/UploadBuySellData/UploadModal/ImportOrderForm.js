import React, { useState } from "react";
import { Form, Spinner } from "react-bootstrap";
import { addMessage } from "actions/message/message";
import { useForm, Controller } from "react-hook-form";
import { useDispatch } from "react-redux";
import getFileExtension from "app/utils/getFileExtension";
import ParsedDataView from "./ParsedDataView";
import { Modal } from "react-bootstrap";
import { useRefetchTrigger } from "app/components/Layout";

import BrokerSelect from "app/components/BrokerSelect";
import { __danger__excelFormatter } from "common/static";
import { excelToJSON } from "app/utils";
import { uploadExcelFile } from "api/excelImport";

const init = {
  uploading: false,
  file: { name: "Upload File Here" },
  error: "",
};

const ImportOrderFrom = ({ onHide }) => {
  const [uploading, setUploading] = useState(init.uploading); // state for uploding spinner
  const [file, setFile] = useState(init.file);
  const [checkValue, setCheckValue] = useState({
    deleteExistingRecords: false,
    sendNotificationToDealer: false,
  });
  const { handleSubmit, reset, control } = useForm();
  const { triggerRefetch } = useRefetchTrigger();

  const dispatch = useDispatch();

  const [excelData, setExcelData] = useState([]);
  const [error, setError] = useState([]);
  const [showError, setShowError] = useState(false);

  const handleChange = {
    //browse and upload the file on browser
    browseFile: async (e) => {
      if (e.currentTarget.files) {
        setUploading(true);
        const onlyFirstFile = e.currentTarget.files[0];
        const fileExtension =
          onlyFirstFile && getFileExtension(onlyFirstFile.name);

        if (!fileExtension) {
          setUploading(false);
          return;
        }
        //Only upload if  the file is excel file
        if (fileExtension === "xlsx") {
          setFile(onlyFirstFile);
          excelToJSON(onlyFirstFile, (row) => {
            const { data, error } = dispatch(__danger__excelFormatter(row));
            setError(error);
            setShowError(!!error.length);
            setUploading(false);
            if (data) {
              let parsedData = data.map((item) => {
                return {
                  ...item,
                  rate:
                    +String(item?.amount)?.replaceAll(",", "") /
                    +item?.quantity?.replaceAll(",", ""),
                };
              });
              setExcelData(parsedData);
            } else {
              setFile(init.file);
            }
          });
        } else {
          dispatch(
            addMessage({
              type: `error`,
              data: `.${fileExtension} files aren't supported.Please upload excel file.`,
              title: ``,
            })
          );
        }
      } else {
        console.error("No files Selected");
      }
    },
  };

  const handleClick = {
    uploadFile: (data) => {
      if (error.length) {
        alert("Please Reupload properly validated excel file");
      } else {
        const formData = new FormData();
        formData.append("excelFile", file);
        formData.append("BrokerId", data.brokerId.value);
        formData.append(
          "deleteExistingRecords",
          checkValue.deleteExistingRecords
        );
        formData.append(
          "sendNotificationToDealer",
          checkValue.sendNotificationToDealer
        );

        //Sending excel file to the backend and get the file data if successfully uploaded
        dispatch(uploadExcelFile(formData))
          .then((e) => {
            if (e.data) {
              triggerRefetch();
              handleClick.onClear();
              onHide();
            }
          })
          .catch((err) => {});
      }
    },
    onClear: () => {
      //clearing the state and initializing
      setFile(init.file);
      setUploading(init.uploading);
      setExcelData([]);
      // reset({
      //   excel: null,
      //   brokerId: null,
      // });
    },
  };

  return (
    <Form onSubmit={handleSubmit(handleClick.uploadFile)}>
      <div className="row align-items-center">
        <div className="col-lg-3 col-md-6 col-sm-12">
          <BrokerSelect reactHookForm control={control} required />
        </div>
        <div className="col-lg-3 col-md-6 col-sm-12">
          <Controller
            control={control}
            name="excel"
            defaultValue=""
            render={({ onChange, name, ...otherProps }) => (
              <Form.Group>
                <label className="form-label">
                  Data <span className="text-danger">*</span>
                  {uploading && <Spinner animation="border" size="sm" />}
                </label>
                <Form.File
                  id="custom-file-translate-scss"
                  label={file.name}
                  lang="en"
                  name={name}
                  accept=".xlsx"
                  onChange={(e) => {
                    onChange(e);
                    handleChange.browseFile(e);
                  }}
                  {...otherProps}
                  onClick={(e) => {
                    if (file.size) {
                      // prevents the upload dialog when file is already uploaded
                      alert(
                        "Please clear the existing excel file to upload again"
                      );
                      e.preventDefault();
                    }
                  }}
                  // {...otherProps}
                  // data-browse="what"
                  custom
                  required
                />
              </Form.Group>
            )}
          />
        </div>

        <div className="col-lg-3 col-md-6 col-sm-12">
          <div className="form-check mx-sm-2">
            <label className="form-check-label">
              <input
                type="checkbox"
                className="form-check-input"
                value={checkValue.deleteExistingRecords}
                onChange={(e) =>
                  setCheckValue({
                    ...checkValue,
                    deleteExistingRecords: e.currentTarget.checked,
                  })
                }
              />
              Delete Existing
              <i className="input-helper"></i>
            </label>
          </div>
        </div>
      </div>
      <div className="row p-3">
        <button
          type="reset"
          className="btn btn-danger btn-sm mr-2"
          onClick={handleClick.onClear}
        >
          Clear
        </button>
      </div>
      <ParsedDataView data={excelData} onReject={handleClick.onClear} />

      <div
        className={`row justify-content-end  ${
          excelData.length ? "mt-4  p-3  visible" : "invisible" //did like this because once reject is clicked and again the same file is uploaded...upload doesn't work
        }`}
      >
        <div className="col-md-12 text-right">
          <button
            type="submit"
            className="btn btn-primary btn-sm mr-2"
            onClick={handleSubmit(handleClick.uploadFile)}
          >
            Upload
          </button>
          <button
            type="reset"
            className="btn btn-danger btn-sm mr-2"
            onClick={handleClick.onClear}
          >
            Reject
          </button>
        </div>
      </div>
      {/* )} */}
      <Modal
        show={showError}
        onHide={() => {
          setShowError(false);
          handleClick.onClear();
        }}
        dialogClassName="upload_error_modal"
      >
        <Modal.Header closeButton>
          <Modal.Title className="text-center text-danger w-100">
            Error
          </Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <div style={{ height: 150, overflowY: "scroll" }}>
            {error.map((e) => {
              return (
                <span className="text-danger" key={e.row}>
                  Row {e.row} has empty value for {e.emptyFields?.join(",")}{" "}
                  field
                  {e.emptyFields.length > 1 ? "s." : "."} <br />
                </span>
              );
            })}
          </div>
        </Modal.Body>
      </Modal>
    </Form>
  );
};

export default ImportOrderFrom;

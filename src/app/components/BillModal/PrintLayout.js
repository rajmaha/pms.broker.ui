import React from "react";
import "./index.scss";
import {
  toFloatPercent,
  toFloatAmount,
  dateFormatter,
  convertToBs,
} from "app/utils";

const LandscapeOrientation = () => (
  <style type="text/css">
    {"@media print{@page {size: landscape}  table {page-break-after: always;}}"}
  </style>
);
const BillModal = React.forwardRef(({ data }, ref) => {
  return (
    <div ref={ref}>
      {data?.map((data, i) => {
        const brokerDetail = data.brokerDto;
        const isBuy = data.buySell === "Purchased";
        return (
          <div key={i} className={`bill__style }`}>
            <LandscapeOrientation />
            <div className="row mb-3">
              <table
                className="table table-stretched "
                style={{ borderBottom: "2px solid black" }}
              >
                <tbody>
                  <tr>
                    <td width="30%">
                      <h4 className="font-weight-bold">
                        {brokerDetail?.brokerName}
                      </h4>
                      <p>{brokerDetail?.address}</p>
                      <p>PAN No. {brokerDetail?.panNumber ?? "-"}</p>
                    </td>

                    <td className="text-center" width="30%">
                      <p className="font-weight-bold">Schedule-3</p>
                      <p>Relating to Sub Regulation (I) of Regulation 16</p>
                      <p>
                        Information note to clients on execution of transaction
                      </p>
                    </td>
                    <td className="text-right" width="30%">
                      <p>Phone:{brokerDetail?.phoneNumber} </p>
                      <p>Fax: {brokerDetail?.fax}</p>
                      <p>Fiscal Year: 077-078</p>
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
            <div className="row mb-3">
              <table className="table table-stretched table-borderless ">
                <tbody>
                  <tr>
                    <td>
                      <p>
                        Dear, {data?.name} ({data?.clientCode}) [Account Code:{" "}
                        {data?.accountCode}] (Phone: {data.phone})
                      </p>
                      <p>
                        As per your order, we have{" "}
                        <strong>{data.buySell}</strong> undemoted stocks from
                        the stock market
                      </p>
                    </td>
                    <td className="text-right">
                      <div>
                        <p>Bill Number: {data?.billNumber ?? "-"}</p>
                        <p>
                          Bill Date: {dateFormatter(data?.billDate)} AD (
                          {convertToBs(dateFormatter(data?.billDate))} BS)
                        </p>
                      </div>
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>

            <div className="row mt-3">
              <div className="col-sm-12">
                {/* <div className="table-responsive mt-3" ref={printRef}> */}
                <table className="print__table table table-hover table-striped table-bordered">
                  <thead>
                    <tr>
                      <th scope="col">Transaction No.</th>
                      <th
                        scope="col"
                        style={{ width: 200, whiteSpace: "nowrap" }}
                      >
                        Company Name
                      </th>
                      <th scope="col">Qty.</th>
                      <th scope="col">Rate</th>
                      <th scope="col">Amount</th>
                      <th scope="col">Com. Rate</th>
                      <th scope="col">Com. Amt</th>
                      {/* <th scope="col">Nt. Amt</th> */}
                      <th scope="col">SEBO</th>
                      {!isBuy && <th scope="col">CGT</th>}
                      <th scope="col">Eff. Rate</th>
                      <th scope="col">Total</th>
                      <th scope="col">CO. Qty</th>
                      <th scope="col">CO. Amt</th>
                    </tr>
                  </thead>
                  {data ? (
                    <tbody>
                      {data.billTransactionDtos.map((x, i) => (
                        <tr key={i}>
                          <td>{x.transactionNo}</td>
                          <td>{x.companyName}</td>
                          <td>{x.qty}</td>
                          <td className="text-right">
                            {toFloatAmount(x.rate)}
                          </td>
                          <td className="text-right">
                            {toFloatAmount(x.amount)}
                          </td>
                          <td className="text-right">
                            {toFloatAmount(x.commissionRate || 0)}
                          </td>
                          <td className="text-right">
                            {toFloatAmount(x.commissionAmount || 0)}
                          </td>
                          {/* <td className="text-right">
                            {toFloatAmount(x.ntAmount || 0)}
                          </td> */}
                          <td className="text-right">
                            {toFloatPercent(x.seboCommission || 0)}
                          </td>
                          {!isBuy && (
                            <td className="text-right">
                              {toFloatAmount(x.cgt)}
                            </td>
                          )}
                          <td className="text-right">
                            {toFloatAmount(x.effectiveRate || 0)}
                          </td>
                          <td className="text-right">
                            {toFloatAmount(x.total || 0)}
                          </td>
                          <td className="text-right">{x.co_qty || 0}</td>
                          <td className="text-right">
                            {toFloatAmount(x.co_amt || 0)}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  ) : (
                    "Data not Found"
                  )}
                </table>
              </div>
            </div>
            <div className="row mt-3">
              <table className="table table table-stretched table-borderless">
                <tbody>
                  <tr>
                    <td>
                      <table className="printer_inner_table">
                        <tbody>
                          <tr>
                            <td>
                              <p>
                                <strong>Share Amount:</strong>
                              </p>
                            </td>
                            <td>Rs. {toFloatAmount(data.shareAmount)}</td>
                          </tr>
                          <tr>
                            <td>
                              <p>
                                <strong>SEBO Commission Amount:</strong>
                              </p>
                            </td>
                            <td>Rs. {toFloatAmount(data.seboCommission)}</td>
                          </tr>
                          <tr>
                            <td>
                              <p>
                                <strong>Name Transer Amount:</strong>
                              </p>
                            </td>
                            <td>Rs. {toFloatAmount(0)}</td>
                          </tr>
                          <tr>
                            <td>
                              <p>
                                <strong>
                                  Net {isBuy ? "Payable" : "Receivable"} Amount:
                                </strong>
                              </p>
                            </td>
                            <td>
                              Rs.{" "}
                              {toFloatAmount(
                                data.netPayableAmount ||
                                  data.netReceivableAmount
                              )}
                            </td>
                          </tr>
                          <tr>
                            <td>
                              <p>
                                <strong>
                                  Net {isBuy ? "Payable" : "Receivable"} less
                                  Closeout:
                                </strong>
                              </p>
                            </td>
                            <td>
                              Rs.
                              {toFloatAmount(
                                (data.netPayableAmount ||
                                  data.netReceivableAmount) -
                                  (data.closeOut ?? 0)
                              )}
                            </td>
                          </tr>
                        </tbody>
                      </table>
                    </td>
                    <td>
                      <table className="printer_inner_table">
                        <tbody>
                          <tr>
                            <td>
                              <p>
                                <strong>Share Quantity:</strong>
                              </p>
                            </td>
                            <td>
                              <p>{data.shareQty}</p>
                            </td>
                          </tr>
                          <tr>
                            <td>
                              <p>
                                <strong>Commission Amount:</strong>
                              </p>
                            </td>
                            <td>Rs. {toFloatAmount(data.commissionAmount)}</td>
                          </tr>
                          <tr>
                            <td>
                              <p>
                                <strong>DP Amount:</strong>
                              </p>
                            </td>
                            <td>Rs. {toFloatAmount(data.dpAmount)}</td>
                          </tr>
                          <tr>
                            <td>
                              <p>
                                <strong>Closeout Amount:</strong>
                              </p>
                            </td>
                            <td>Rs. 0.00</td>
                          </tr>
                          {!isBuy && (
                            <tr>
                              <td>
                                <p>
                                  <strong>CGT:</strong>
                                </p>
                              </td>
                              <td>Rs. {toFloatAmount(data.cgt)}</td>
                            </tr>
                          )}
                          <tr>
                            <td>
                              <p>
                                <strong>Clearance Date:</strong>
                              </p>
                            </td>
                            <td>{dateFormatter(data.clearanceDate)}</td>
                          </tr>
                        </tbody>
                      </table>
                    </td>
                  </tr>
                </tbody>
              </table>
              <div className="col-sm-12">
                <p>
                  <strong>Amount In Words: </strong> {data.amountInWords}
                </p>
              </div>
            </div>
            <div className="row mt-2">
              <div className="col-md-12 text-right bill__signature__container">
                <div className={`bill__signature }`}>
                  <p>{brokerDetail?.brokerName}</p>
                  <p>Nepse Broker No. {brokerDetail?.brokerNo}</p>
                </div>
              </div>
            </div>

            <hr style={{ border: "1px dotted black" }} />

            <div className="d-flex justify-content-between">
              <p>
                <strong>Created By:</strong>
              </p>

              <p style={{ width: 250 }}>
                <strong>Approved By: </strong>
              </p>
            </div>

            {/* <div className="row mt-2">
              <div className="col-md-12 text-right bill__signature__container">
                <div className={`bill__signature }`}>
                  <p>{brokerDetail?.brokerName}</p>
                  <p>Nepse Broker No. {brokerDetail?.brokerNo}</p>
                </div>
              </div>
            </div> */}
          </div>
        );
      })}
    </div>
  );
});

export default BillModal;

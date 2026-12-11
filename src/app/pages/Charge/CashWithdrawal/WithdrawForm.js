// import React from "react";
// import { Form } from "react-bootstrap";
// import { useDispatch } from "react-redux";
// import { useForm } from "react-hook-form";
// import FormInput from "app/components/FormInput";

// import { postPortfolioTransactionsCashWithdraw } from "api/portfolioTransactions";
// import { removeEmptyFields } from "app/utils";
// const WithdrawForm = ({
//   defaultWithdrawalCharge,
//   portfolioAccountId,
//   withdrawalAmount,
//   transactionDate,
//   handleClose,
// }) => {
//   const { register, errors, handleSubmit, setValue, watch } = useForm();

//   const dispatch = useDispatch();
//   const onSave = async (data) => {
//     const postData = {
//       portfolioAccountId,
//       transactionDate,
//       withdrawalAmount,
//       refundableAmount: data.refundableAmount,
//       withdrawalCharge: data.withdrawalCharge,
//       waiver: data.waiver,
//     };

//     dispatch(
//       postPortfolioTransactionsCashWithdraw(removeEmptyFields(postData))
//     ).then((res) => {
//       handleClose();
//     });
//   };

//   const withdrawalCharge =
//     watch("withdrawalCharge") === ""
//       ? defaultWithdrawalCharge ?? 0
//       : watch("withdrawalCharge") ?? 0;
//   const chargeAfterWaiver = withdrawalCharge - (watch("waiver") ?? 0);

//   return (
//     <Form onSubmit={handleSubmit(onSave)}>
//       <div className="row">
//         <div className="col-lg-4 col-md-6 col-sm-12">
//           <FormInput
//             name="withdrawalCharge"
//             label="Withdrawal Charge"
//             register={register}
//             type="amount"
//             step="any"
//             watch={watch}
//             setValue={setValue}
//             defaultValue={defaultWithdrawalCharge}
//             key={defaultWithdrawalCharge}
//           />
//         </div>
//         <div className="col-lg-4 col-md-6 col-sm-12">
//           <FormInput
//             register={register}
//             name="waiver"
//             label="Waiver"
//             registerProps={{
//               max: withdrawalCharge - 1,
//             }}
//             error={errors.waiver && true}
//             helperText={
//               errors.waiver
//                 ? errors.waiver.type === "max"
//                   ? `Waiver amount should be less than ${watch(
//                       "withdrawalCharge"
//                     )}`
//                   : "Required"
//                 : ""
//             }
//             type="amount"
//             watch={watch}
//             setValue={setValue}
//           />
//         </div>
//         <div className="col-lg-4 col-md-6 col-sm-12">
//           <FormInput
//             disabled
//             register={register}
//             name="chargeAfterWaiver"
//             label="Charge after waiver"
//             type="amount"
//             watch={watch}
//             setValue={setValue}
//             value={chargeAfterWaiver}
//           />
//         </div>
//         <div className="col-lg-4 col-md-6 col-sm-12">
//           <FormInput
//             register={register}
//             name="refundableAmount"
//             label="Refundable Amount"
//             registerProps={{
//               max: chargeAfterWaiver - 1,
//             }}
//             error={errors.refundableAmount && true}
//             helperText={
//               errors.refundableAmount
//                 ? errors.refundableAmount.type === "max"
//                   ? `Refundable amount should be less than ${chargeAfterWaiver}`
//                   : "Required"
//                 : ""
//             }
//             type="amount"
//             watch={watch}
//             setValue={setValue}
//           />
//         </div>
//       </div>
//       <div className="row">
//         <div className="col lg-4 col-md-6 col-lg-12">
//           <button
//             type="submit"
//             title="Fetch"
//             className="btn btn-primary btn-sm float-right"
//           >
//             Save <i className="mdi mdi-arrow-right ml-1" />
//           </button>
//         </div>
//       </div>
//     </Form>
//   );
// };

// export default WithdrawForm;

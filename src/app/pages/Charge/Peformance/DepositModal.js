// import React, { useEffect } from "react";
// import { Form, Modal } from "react-bootstrap";
// import { useDispatch } from "react-redux";
// import { useForm, Controller } from "react-hook-form";

// import DatePicker from "app/components/DatePicker";
// import BankSelect from "app/components/BankSelect";
// import CustomSelect from "app/components/customSelect";

// import { depositToBank } from "api/receipt";
// import { fetchOfficialAccount } from "api/officialAccount";

// const FormModal = (props) => {
//   const dispatch = useDispatch();
//   const { show, handleClose, data: dataFromProps = {} } = props;
//   const { id } = dataFromProps;

//   const { handleSubmit, control, errors, setValue } = useForm();

//   const [offcialAccounts, setOfficialAccounts] = React.useState([]);

//   useEffect(() => {
//     dispatch(fetchOfficialAccount({ pageSize: 100 })).then((res) => {
//       const data = res.contents;
//       const formattedData = data.map((e) => ({
//         label: e.accountNumber,
//         value: e.id,
//       }));
//       setOfficialAccounts(formattedData);
//     });
//   }, [dispatch]);

//   const onSubmit = async (data, e) => {
//     const submitData = {
//       depositDate: data.depositDate,
//       bankId: data.bankId?.value,
//       id,
//       accountNumber: data.accountNumber,
//     };

//     dispatch(depositToBank([submitData])).then((res) => {
//       handleClose();
//     });
//   };
//   return (
//     <Modal show={show} onHide={handleClose}>
//       <Form onSubmit={handleSubmit(onSubmit)}>
//         <Modal.Header closeButton>
//           <Modal.Title>Bank Depodsit</Modal.Title>
//         </Modal.Header>
//         <Modal.Body>
//           <div className="row">
//             <div className="col-sm-12">
//               <Controller
//                 name={"depositDate"}
//                 as={React.forwardRef(({ onChange, value, name }, ref) => (
//                   <DatePicker
//                     name={name}
//                     value={value}
//                     onChange={(e) => onChange(e)}
//                     ref={ref}
//                     label="Deposit Date"
//                     required
//                   />
//                 ))}
//                 // defaultValue={editData.transactionDate ?? getTodaysDate()}
//                 control={control}
//               />
//             </div>
//             <div className="col-sm-12">
//               <Form.Group>
//                 <BankSelect
//                   control={control}
//                   reactHookForm
//                   name="bankId"
//                   defaultLabel="Nabil Bank Ltd."
//                   label="Deposit to A/c"
//                   setValue={setValue}
//                   required
//                 />
//               </Form.Group>
//             </div>
//             <div className="col-sm-12">
//               <Form.Label htmlFor="exampleSelectGender">
//                 Account Number <span className="text-danger">*</span>
//               </Form.Label>
//               <Form.Group>
//                 <Controller
//                   name={"bankAccountId"}
//                   render={({ onChange, ...rest }) => (
//                     <CustomSelect
//                       name="bankAccountId"
//                       className={errors.bankAccountId && "select__error"}
//                       onChange={(e) => {
//                         onChange(e);
//                       }}
//                       options={offcialAccounts}
//                     />
//                   )}
//                   control={control}
//                   placeholder={
//                     errors.bankAccountId
//                       ? "Please Select Account Number"
//                       : "Select Account Number"
//                   }
//                   rules={{ required: true }}
//                 />
//                 {errors.bankAccountId && (
//                   <div className="error-msg">Required</div>
//                 )}
//               </Form.Group>
//             </div>
//             {/* <div className="col-sm-12">
//               <FormInput
//                 register={register}
//                 name={"accountNumber"}
//                 label={"Account Number"}
//                 required
//                 // defaultValue={editData.chequeNo}
//               />
//             </div> */}
//           </div>
//         </Modal.Body>
//         <Modal.Footer>
//           <button className={`btn btn-primary btn-sm`} type="submit">
//             Deposit To Bank
//           </button>
//         </Modal.Footer>
//       </Form>
//     </Modal>
//   );
// };

// export default FormModal;

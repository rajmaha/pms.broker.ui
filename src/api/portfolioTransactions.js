import { axiosRequest, errorHandler, addMessage } from "app/utils";

const ENDPOINT = "portfolioTransactions";
const EDNPOINT_EDIS_FETCH = "PortfolioTransactions/FilterTransaction";
const EDNPOINT_EDIS_HISTORY_FETCH = "MeroShareDetail/SettlementResult";

export const fetchPortfolioTransactions = (params) => async (dispatch) => {
  return await axiosRequest
    .get(ENDPOINT, { params })
    .then((res) => {
      if (res.data) {
        return Promise.resolve(res.data);
      }
    })
    .catch((err) => {
      dispatch(addMessage(errorHandler(err)));
      return Promise.reject(err);
    });
};
export const fetchAdditionalInvestment = (params) => {
  return (dispatch) =>
    axiosRequest
      .get(`${ENDPOINT}/additionalInvestment`, {
        params,
      })
      .then((res) => {
        return Promise.resolve(res.data);
      })
      .catch((err) => {
        dispatch(addMessage(errorHandler(err)));
        return Promise.reject(err);
      });
};

export const fetchPortfolioTransactionsBalanceForWithdraw = (params) => async (
  dispatch
) => {
  return await axiosRequest
    .get(`${ENDPOINT}/BalanceForWithdraw`, { params })
    .then((res) => {
      if (res.data) {
        return Promise.resolve(res.data);
      }
    })
    .catch((error) => {
      dispatch(addMessage(errorHandler(error)));
      return Promise.reject(error);
    });
};

export const fetchCashWithdrawCharge = (params) => async (dispatch) => {
  return await axiosRequest
    .get(`${ENDPOINT}/cashwithdrawcharge`, { params })
    .then((res) => {
      return Promise.resolve(res.data);
    })
    .catch((error) => {
      dispatch(addMessage(errorHandler(error)));
      return Promise.reject(error);
    });
};
export const fetchCashWithdraw = (params) => async (dispatch) => {
  return await axiosRequest
    .get(`${ENDPOINT}/cashwithdraw`, { params })
    .then((res) => {
      return Promise.resolve(res.data);
    })
    .catch((error) => {
      dispatch(addMessage(errorHandler(error)));
      return Promise.reject(error);
    });
};
export const deleteCashWithdraw = (id, remarks) => async (dispatch) => {
  return axiosRequest
    .delete(`${ENDPOINT}/cashwithdraw/${id}`, {
      params: { id, deleteRemarks: remarks },
    })
    .then((res) => {
      if (res.data) {
        dispatch(
          addMessage({
            type: `success`,
            data: "Successfully Deleted",
            title: ``,
          })
        );

        return Promise.resolve(res.data);
      } else {
        return Promise.reject("ERROR");
      }
    })
    .catch((err) => {
      dispatch(addMessage(errorHandler(err, "portfolioTransaction")));
      return Promise.reject("ERROR");
    });
};

export const deleteStockWithdrawal = (ids, remarks) => async (dispatch) => {
  return axiosRequest
    .delete(`${ENDPOINT}/StockWithdraw`, {
      params: { ids, deleteRemarks: remarks },
    })
    .then((res) => {
      if (res.data) {
        dispatch(
          addMessage({
            type: `success`,
            data: "Successfully Deleted",
            title: ``,
          })
        );
      } else {
        return Promise.reject("ERROR");
      }
      return Promise.resolve(res.data);
    })
    .catch((err) => {
      dispatch(addMessage(errorHandler(err, "portfolioTransaction")));
      return Promise.reject("ERROR");
    });
};

export const fetchExit = (params) => async (dispatch) => {
  return await axiosRequest
    .get(`${ENDPOINT}/exit`, { params })
    .then((res) => {
      if (res) {
        return Promise.resolve(res.data);
      }
    })
    .catch((error) => {
      dispatch(addMessage(errorHandler(error)));
      return Promise.reject(error);
    });
};
export const fetchExitReport = (params) => async (dispatch) => {
  return await axiosRequest
    .get(`${ENDPOINT}/exitReport`, { params })
    .then((res) => {
      if (res) {
        return Promise.resolve(res.data);
      }
    })
    .catch((error) => {
      dispatch(addMessage(errorHandler(error)));
      return Promise.reject(error);
    });
};

export const fetchPortfolioTransactionsExitCharge = (params) => async (
  dispatch
) => {
  return await axiosRequest
    .get(`${ENDPOINT}/ExitCharge`, { params })
    .then((res) => {
      if (res) {
        return Promise.resolve(res);
      }
    })
    .catch((error) => {
      dispatch(addMessage(errorHandler(error)));
      return Promise.reject(error);
    });
};

export const postPortfolioTransactionsCashWithdraw = (data) => async (
  dispatch
) => {
  return await axiosRequest
    .post(`${ENDPOINT}/CashWithdraw`, data)
    .then((res) => {
      dispatch(
        addMessage({
          type: `success`,
          data: "Successfully submitted",
          title: ``,
        })
      );

      return Promise.resolve(res.data);
    })
    .catch((err) => {
      dispatch(addMessage(errorHandler(err)));
      return Promise.reject(err);
    });
};
export const approveCashWithdraw = (data) => async (dispatch) => {
  return await axiosRequest
    .put(`${ENDPOINT}/approveCashWithdraw`, data)
    .then((res) => {
      dispatch(
        addMessage({
          type: `success`,
          data: "Successfully submitted",
          title: ``,
        })
      );

      return Promise.resolve(res.data);
    })
    .catch((err) => {
      dispatch(addMessage(errorHandler(err)));
      return Promise.reject(err);
    });
};

export const addPortfolioTransactions = (data) => async (dispatch) => {
  return axiosRequest
    .post(ENDPOINT, data)
    .then((res) => {
      dispatch(
        addMessage({
          type: `success`,
          data: "Successfully submitted",
          title: ``,
        })
      );

      return Promise.resolve(res.data);
    })
    .catch((err) => {
      dispatch(addMessage(errorHandler(err)));
      return Promise.reject(err);
    });
};

export const addAdditionalInvestment = (data) => (dispatch) => {
  return axiosRequest
    .post(`${ENDPOINT}/AdditionalInvestment`, data)
    .then((res) => {
      dispatch(
        addMessage({
          type: `success`,
          data: "Successfully submitted",
          title: ``,
        })
      );
      return Promise.resolve(res.data);
    })
    .catch((err) => {
      dispatch(addMessage(errorHandler(err)));
      return Promise.reject(err);
    });
};

export const editPortfolioTransactions = (id, data) => async (dispatch) => {
  return axiosRequest
    .put(`${ENDPOINT}/${id}`, { id, ...data })
    .then((res) => {
      dispatch(
        addMessage({
          type: `success`,
          data: "Successfully edited",
          title: ``,
        })
      );

      return Promise.resolve(res.data);
    })
    .catch((err) => {
      dispatch(addMessage(errorHandler(err)));
      return Promise.reject(err);
    });
};

export const editAdditionalInvestment = (id, data) => (dispatch) => {
  return axiosRequest
    .put(`${ENDPOINT}/transaction/${id}`, { id, ...data })
    .then((res) => {
      dispatch(
        addMessage({ type: "success", data: "Successfully Edited", title: "" })
      );
      return Promise.resolve(res.data);
    })
    .catch((err) => {
      dispatch(addMessage(errorHandler(err)));
      return Promise.reject(err);
    });
};

export const deletePortfolioTransactions = (id, remarks) => async (
  dispatch
) => {
  return axiosRequest
    .delete(`${ENDPOINT}/${id}`, {
      params: { id, deleteRemarks: remarks },
    })
    .then((res) => {
      if (res.data) {
        dispatch(
          addMessage({
            type: `success`,
            data: "Successfully Deleted",
            title: ``,
          })
        );

        return Promise.resolve(res.data);
      } else {
        return Promise.reject("ERROR");
      }
    })
    .catch((err) => {
      dispatch(addMessage(errorHandler(err, "portfolioTransaction")));
      return Promise.reject("ERROR");
    });
};

export const deleteAdditionalInvestment = (id, remarks) => async (dispatch) => {
  return axiosRequest
    .delete(`${ENDPOINT}/Group/${id}`, {
      params: { id, deleteRemarks: remarks },
    })
    .then((res) => {
      if (res.data) {
        dispatch(
          addMessage({
            type: `success`,
            data: "Successfully Deleted",
            title: ``,
          })
        );

        return Promise.resolve(res.data);
      } else {
        return Promise.reject("ERROR");
      }
    })
    .catch((err) => {
      dispatch(addMessage(errorHandler(err)));
      return Promise.reject("ERROR");
    });
};

export const postChargeCalculation = (data) => async (dispatch) => {
  return axiosRequest
    .post(`${ENDPOINT}/ChargeCalculation`, data)
    .then((res) => {
      dispatch(
        addMessage({
          type: `success`,
          data: "Successfully added",
          title: ``,
        })
      );

      return Promise.resolve(res.data);
    })
    .catch((err) => {
      dispatch(addMessage(errorHandler(err)));
      return Promise.reject(err);
    });
};

export const postPortfolioTransactionsExitCharge = (params) => async (
  dispatch
) => {
  return await axiosRequest
    .get(`${ENDPOINT}/ExitCharge`, { params })
    .then((res) => {
      if (res.data) {
        return Promise.resolve(res.data);
      }
    })
    .catch((error) => {
      dispatch(addMessage(errorHandler(error)));
      return Promise.reject(error);
    });
};

export const submitChargeExit = (data) => async (dispatch) => {
  return await axiosRequest
    .post(`${ENDPOINT}/Exit`, data)
    .then((res) => {
      dispatch(
        addMessage({
          type: `success`,
          data: "Successfully submitted",
          title: ``,
        })
      );

      return Promise.resolve(res.data);
    })
    .catch((err) => {
      dispatch(addMessage(errorHandler(err)));
      return Promise.reject(err);
    });
};
export const fetchExitApproval = (params) => async (dispatch) => {
  // debugger;
  return await axiosRequest
    .get(`${ENDPOINT}/ExitApproval`, { params })
    .then((res) => {
      return Promise.resolve(res.data);
    })
    .catch((err) => {
      dispatch(addMessage(errorHandler(err)));
      return Promise.reject(err);
    });
};

export const approveExit = (data) => async (dispatch) => {
  return await axiosRequest
    .put(`${ENDPOINT}/ApproveExit`, data)
    .then((res) => {
      dispatch(
        addMessage({
          type: `success`,
          data: "Approved Successfully",
          title: ``,
        })
      );

      return Promise.resolve(res.data);
    })
    .catch((err) => {
      dispatch(addMessage(errorHandler(err)));
      return Promise.reject(err);
    });
};
export const rejectExit = (data) => async (dispatch) => {
  return await axiosRequest
    .put(`${ENDPOINT}/rejectExit`, data)
    .then((res) => {
      dispatch(
        addMessage({
          type: `success`,
          data: "Successfully rejected",
          title: ``,
        })
      );

      return Promise.resolve(res.data);
    })
    .catch((err) => {
      dispatch(addMessage(errorHandler(err)));
      return Promise.reject(err);
    });
};

export const deleteExit = (id, remarks) => async (dispatch) => {
  return axiosRequest
    .delete(`${ENDPOINT}/deleteExit`, {
      params: { id, deleteRemarks: remarks },
    })
    .then((res) => {
      if (res.data) {
        dispatch(
          addMessage({
            type: `success`,
            data: "Successfully Deleted",
            title: ``,
          })
        );

        return Promise.resolve(res.data);
      } else {
        return Promise.reject("ERROR");
      }
    })
    .catch((err) => {
      dispatch(addMessage(errorHandler(err, "portfolioTransaction")));
      return Promise.reject("ERROR");
    });
};

export const calculateAdditionalInvestmentCharge = (data) => (dispatch) => {
  return axiosRequest
    .post(`${ENDPOINT}/additionalInvestmentCharge`, data)
    .then((res) => {
      return Promise.resolve(res.data);
    })
    .catch((err) => {
      dispatch(addMessage(errorHandler(err)));
      return Promise.reject(err);
    });
};

///BIlling
export const fetchPayableApi = `${ENDPOINT}/Payable`;

export const fetchPayment = (params) => {
  return (dispatch) =>
    axiosRequest
      .get(`${ENDPOINT}/Payment`, { params })
      .then((res) => {
        return Promise.resolve(res.data);
      })
      .catch((err) => {
        dispatch(addMessage(errorHandler(err)));
        return Promise.reject(err);
      });
};

export const fetchReceivable = (params) => {
  return (dispatch) =>
    axiosRequest
      .get(`${ENDPOINT}/Receivable`, { params })
      .then((res) => {
        return Promise.resolve(res.data);
      })
      .catch((err) => {
        dispatch(addMessage(errorHandler(err)));
        return Promise.reject(err);
      });
};
export const fetchPayable = (params) => {
  return (dispatch) =>
    axiosRequest
      .get(`${ENDPOINT}/Payable`, { params })
      .then((res) => {
        return Promise.resolve(res.data);
      })
      .catch((err) => {
        dispatch(addMessage(errorHandler(err)));
        return Promise.reject(err);
      });
};

export const fetchReceipt = (params) => {
  return (dispatch) =>
    axiosRequest
      .get(`${ENDPOINT}/Receipt`, { params })
      .then((res) => {
        return Promise.resolve(res.data);
      })
      .catch((err) => {
        dispatch(addMessage(errorHandler(err)));
        return Promise.reject(err);
      });
};

export const submitPayablePayment = (data) => async (dispatch) => {
  return await axiosRequest
    .post(`${ENDPOINT}/Payment`, data)
    .then((res) => {
      dispatch(
        addMessage({
          type: `success`,
          data: "Successfully submitted",
          title: ``,
        })
      );
      return Promise.resolve(res.data);
    })
    .catch((err) => {
      dispatch(addMessage(errorHandler(err)));
      return Promise.reject(Error);
    });
};
export const submitReceivableReceipt = (data) => async (dispatch) => {
  return await axiosRequest
    .post(`${ENDPOINT}/receipt`, data)
    .then((res) => {
      dispatch(
        addMessage({
          type: `success`,
          data: "Successfully submitted",
          title: ``,
        })
      );
      return Promise.resolve(res.data);
    })
    .catch((err) => {
      dispatch(addMessage(errorHandler(err)));
      return Promise.reject(Error);
    });
};

export const getEdis = (params) => async (dispatch) => {
  return await axiosRequest
    .get(EDNPOINT_EDIS_FETCH, { params })
    .then((res) => {
      if (res.data) {
        return Promise.resolve(res.data);
      }
    })
    .catch((err) => {
      dispatch(addMessage(errorHandler(err)));
      return Promise.reject(err);
    });
};

export const getEdisHistory = (params) => async (dispatch) => {
  return await axiosRequest
    .get(EDNPOINT_EDIS_HISTORY_FETCH, { params })
    .then((res) => {
      if (res.data) {
        return Promise.resolve(res.data);
      }
    })
    .catch((err) => {
      dispatch(addMessage(errorHandler(err)));
      return Promise.reject(err);
    });
};
export const fetchPurchaseSalesReport = (params) => async (dispatch) => {
  return await axiosRequest
    .get(`${ENDPOINT}/purchaseSales`, { params })
    .then((res) => {
      if (res.data) {
        return Promise.resolve(res.data);
      }
    })
    .catch((err) => {
      dispatch(addMessage(errorHandler(err)));
      return Promise.reject(err);
    });
};
export const fetchChargeTransactionDetails = (params) => async (dispatch) => {
  return await axiosRequest
    .get(`${ENDPOINT}/chargeTransactionDetails`, { params })
    .then((res) => {
      if (res.data) {
        return Promise.resolve(res.data);
      }
    })
    .catch((err) => {
      dispatch(addMessage(errorHandler(err)));
      return Promise.reject(err);
    });
};
export const fetchStockWithdrawCharges = (params) => async (dispatch) => {
  return await axiosRequest
    .get(`${ENDPOINT}/StockWithdrawCharges`, { params })
    .then((res) => {
      if (res.data) {
        return Promise.resolve(res.data);
      }
    })
    .catch((err) => {
      dispatch(addMessage(errorHandler(err)));
      return Promise.reject(err);
    });
};
export const fetchStockWithdraw = (params) => async (dispatch) => {
  // debugger;
  return await axiosRequest
    .get(`${ENDPOINT}/StockWithdraw`, { params })
    .then((res) => {
      if (res.data) {
        return Promise.resolve(res.data);
      }
    })
    .catch((err) => {
      dispatch(addMessage(errorHandler(err)));
      return Promise.reject(err);
    });
};

export const postStockWithdraw = (data) => async (dispatch) => {
  return await axiosRequest
    .post(`${ENDPOINT}/StockWithdraw`, data)
    .then((res) => {
      dispatch(
        addMessage({
          type: `success`,
          data: "Successfully submitted",
          title: ``,
        })
      );
      return Promise.resolve(res.data);
    })
    .catch((err) => {
      dispatch(addMessage(errorHandler(err)));
      return Promise.reject(err);
    });
};
export const approveStockWithdraw = (data) => async (dispatch) => {
  return await axiosRequest
    .put(`${ENDPOINT}/ApproveStockWithdraw`, data)
    .then((res) => {
      dispatch(
        addMessage({
          type: `success`,
          data: "Approved Successfully",
          title: ``,
        })
      );

      return Promise.resolve(res.data);
    })
    .catch((err) => {
      dispatch(addMessage(errorHandler(err)));
      return Promise.reject(err);
    });
};

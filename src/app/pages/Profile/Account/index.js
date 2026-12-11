import React from "react";
import { useSelector, useDispatch } from "react-redux";
import { useHistory } from "react-router-dom";
import { fetchClientProfile } from "api/client";

const InfoDisplay = ({ title, data, icon }) => (
  <div className="row my-4">
    <div className="col-md-12 color-grey">
      <b>
        <i className={`${icon} mr-1`}></i>
        {title} <br />
      </b>
      <span className="text-dark">{data}</span>
    </div>
  </div>
);
const ClientDashboard = () => {
  const history = useHistory();
  const dispatch = useDispatch();
  const [data, setData] = React.useState({});

  const { applicationUserId } = useSelector((state) => state.getAuth);
  React.useEffect(() => {
    let isMounted = true; // note this flag denote mount status
    if (applicationUserId)
      dispatch(fetchClientProfile(applicationUserId)).then((res) => {
        if (isMounted) setData(res);
      });
    return () => {
      isMounted = false;
    }; // use effect cleanup to set flag false, if unmounted
  }, [applicationUserId, dispatch]);

  const individual = data.clientType === "Individual";
  const clientName = individual
    ? `${data.customer?.personalInfo?.firstName} ${
        data.customer?.personalInfo?.middleName || ""
      } ${data.customer?.personalInfo?.lastName || ""}`
    : data?.institution?.institutionName;
  const mobileNumber = individual
    ? data.customer?.personalInfo?.contactNo
    : data.institution?.contactNo;

  const editRoute = individual
    ? `/kyc/client/${data.customer?.personalInfo?.customerId}`
    : `/kyc/institution/${data.institution?.institutionId}`;
  const userDetailsRoute = individual
    ? `/kyc/client-detail/${data.customer?.personalInfo?.customerId}`
    : `/kyc/institution-detail/${data.institution?.institutionId}`;

  const displayData = [
    {
      title: "Email",
      icon: "mdi mdi-email",
      data: individual
        ? data.customer?.personalInfo?.email
        : data.institution?.email,
    },
    {
      title: "Demat No.",
      icon: "mdi mdi-briefcase-check",
      data:
        (individual
          ? data.customer?.personalInfo?.beneficiaryNo
          : data.institution?.dematNumber) ?? "-",
    },
    {
      title: "Status",
      icon: "mdi mdi-av-timer",
      data: data.formStatusDto?.statusName ?? "-",
    },
  ];

  return (
    <div className="row">
      <div className="col-md-12 col-sm-12 col-lg-8">
        <div className="card">
          <div className="card-body p-4">
            <div className="row p-3">
              <div className="col-md-5 col-sm-12">
                <div className="card">
                  <div className="card-body">
                    <div className="d-flex flex-column align-items-center text-center">
                      <img
                        src={require("assets/images/profile_image.png")}
                        alt="Admin"
                        className="rounded-circle"
                        width="150"
                      />
                      <div className="mt-3">
                        <h4>{clientName}</h4>
                        <p className="text-muted mb-1">
                          {individual ? "Individual" : "Institutional"}
                        </p>
                        <p className="text-muted font-size-sm">
                          <i className="mdi mdi mdi mdi-phone"></i>{" "}
                          {mobileNumber}
                        </p>
                      </div>
                      <div className="row w-100 justify-content-around">
                        <button
                          onClick={() => history.push(editRoute)}
                          className="btn  btn-sm btn-info  px-2 mr-2 btn-icon"
                          data-toggle="tooltip"
                          title="Edit"
                        >
                          <i className="mdi mdi-square-edit-outline mr-0 text-white"></i>
                          Edit
                        </button>
                        <button
                          onClick={() => history.push(userDetailsRoute)}
                          className="btn btn-sm btn-primary px-2 mr-2 btn-icon"
                          data-toggle="tooltip"
                          title="View"
                        >
                          <i className="mdi mdi mdi-eye action__link mr-0 text-white"></i>{" "}
                          View
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <div className="col-md-7 col-sm-12">
                {displayData.map(({ title, data, icon }) => (
                  <InfoDisplay
                    title={title}
                    data={data}
                    icon={icon}
                    key={title}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ClientDashboard;

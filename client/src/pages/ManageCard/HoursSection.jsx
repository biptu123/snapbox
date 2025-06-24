import axios from "axios";
import React, { useState } from "react";
import { useSelector } from "react-redux";
import { toast } from "react-toastify";

const HoursSection = ({ cardInfo, setCardInfo }) => {
  const user = useSelector((state) => state.user);
  const [hour1, setHour1] = useState(cardInfo.visiting_hours[0]);
  const [hour2, setHour2] = useState(cardInfo.visiting_hours[1]);
  const [hour3, setHour3] = useState(cardInfo.visiting_hours[2]);
  const [hour4, setHour4] = useState(cardInfo.visiting_hours[3]);
  const [loading, setLoading] = useState(false);

  const [account_holder, setAccountHolder] = useState(cardInfo.account_holder);
  const [bank_name, setBankName] = useState(cardInfo.bank_name);
  const [ifsc, setIFSC] = useState(cardInfo.ifsc);
  const [account_no, setAcNo] = useState(cardInfo.account_no);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      setLoading(true);
      const values = {
        visiting_hours: [hour1, hour2, hour3, hour4],
        account_holder,
        bank_name,
        ifsc,
        account_no,
      };
      const response = await axios.post(`/api/v1/cardinfo/update`, values, {
        headers: {
          Authorization: `${user?.token}`,
        },
      });
      if (response.data.success) {
        toast.success(response.data.message);
        setCardInfo(response?.data?.cardInfo);
      }
      setLoading(false);
    } catch (error) {
      setLoading(false);
      toast.error(error?.response?.data?.message);
    }
  };

  return (
    <div>
      <h3 className="text-secondary mt-5">Manage Time Schedule</h3>
      <hr />
      <form className="d-flex flex-column jumbotron" onSubmit={handleSubmit}>
        <h4>Visiting Hours</h4>
        <div className="form-group row">
          <label htmlFor="inputPassword" className="col-sm-2 col-form-label">
            Schedule 1
          </label>
          <div className="col-sm-10">
            <input
              type="text"
              className="form-control"
              id="inputPassword"
              placeholder="ex: 10.00 - 11.00"
              value={hour1}
              onChange={(e) => setHour1(e.target.value)}
            />
          </div>
        </div>
        <div className="form-group row">
          <label htmlFor="inputPassword" className="col-sm-2 col-form-label">
            Schedule 2
          </label>
          <div className="col-sm-10">
            <input
              type="text"
              className="form-control"
              id="inputPassword"
              placeholder="ex: 10.00 - 11.00"
              value={hour2}
              onChange={(e) => setHour2(e.target.value)}
            />
          </div>
        </div>
        <div className="form-group row">
          <label htmlFor="inputPassword" className="col-sm-2 col-form-label">
            Schedule 3
          </label>
          <div className="col-sm-10">
            <input
              type="text"
              className="form-control"
              id="inputPassword"
              placeholder="ex: 10.00 - 11.00"
              value={hour3}
              onChange={(e) => setHour3(e.target.value)}
            />
          </div>
        </div>
        <div className="form-group row">
          <label htmlFor="inputPassword" className="col-sm-2 col-form-label">
            Schedule 4
          </label>
          <div className="col-sm-10">
            <input
              type="text"
              className="form-control"
              id="inputPassword"
              placeholder="ex: 10.00 - 11.00"
              value={hour4}
              onChange={(e) => setHour4(e.target.value)}
            />
          </div>
        </div>
        <hr />
        <h4>Bank Details</h4>
        <div className="form-group row">
          <label htmlFor="inputPassword" className="col-sm-2 col-form-label">
            Account Holder
          </label>
          <div className="col-sm-10">
            <input
              type="text"
              className="form-control"
              id="inputPassword"
              placeholder="Enter Account holder name"
              value={account_holder}
              onChange={(e) => setAccountHolder(e.target.value)}
            />
          </div>
        </div>
        <div className="form-group row">
          <label htmlFor="bankName" className="col-sm-2 col-form-label">
            Bank Name
          </label>
          <div className="col-sm-10">
            <input
              type="text"
              className="form-control"
              id="bankName"
              placeholder="Enter Bank Name"
              value={bank_name}
              onChange={(e) => setBankName(e.target.value)}
            />
          </div>
        </div>

        <div className="form-group row">
          <label htmlFor="ifsc" className="col-sm-2 col-form-label">
            IFSC Code
          </label>
          <div className="col-sm-10">
            <input
              type="text"
              className="form-control"
              id="ifsc"
              placeholder="Enter IFSC Code"
              value={ifsc}
              onChange={(e) => setIFSC(e.target.value?.toUpperCase())}
              maxLength={11}
              required
            />
            <small className="text-info">(Maximum 11 characters)</small>
          </div>
        </div>

        <div className="form-group row">
          <label htmlFor="accountNo" className="col-sm-2 col-form-label">
            Account Number
          </label>
          <div className="col-sm-10">
            <input
              type="text"
              className="form-control"
              id="accountNo"
              placeholder="Enter Account Number"
              value={account_no}
              onChange={(e) => setAcNo(e.target.value)}
            />
          </div>
        </div>
        <div className="form-group d-flex justify-content-center">
          <button
            className="btn btn-secondary"
            type="submit"
            disabled={loading}
          >
            Update
          </button>
        </div>
      </form>
    </div>
  );
};

export default HoursSection;

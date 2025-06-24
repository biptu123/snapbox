import React, { useState, useEffect } from "react";
import AdminLayout from "../../components/AdminLayout/AdminLayout";
import axios from "axios";
import { useDispatch, useSelector } from "react-redux";
import { clearUser } from "../../slices/userSlice";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";

const PaymentList = () => {
  const [unVerifiedPayments, setUnVerifiedPayments] = useState([]);
  const [verifiedPayments, setVerifiedPayments] = useState([]);

  const user = useSelector((state) => state.user);
  console.log(user);
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const fetchUnverifiedPayments = async () => {
    try {
      const response = await axios.get("/api/v1/admin/unverified-payments", {
        headers: {
          Authorization: `${user?.token}`,
        },
      });
      setUnVerifiedPayments(response.data.payments);
    } catch (error) {
      console.error("Error fetching users:", error);
    }
  };
  const fetchVerifiedPayments = async () => {
    try {
      const response = await axios.get("/api/v1/admin/verified-payments", {
        headers: {
          Authorization: `${user?.token}`,
        },
      });
      setVerifiedPayments(response.data.payments);
    } catch (error) {
      console.error("Error fetching users:", error);
    }
  };
  useEffect(() => {
    fetchUnverifiedPayments();
    fetchVerifiedPayments();
  }, []);

  const handleApprove = async (_id) => {
    try {
      const response = await axios.get(`/api/v1/subscribe/approve/${_id}`, {
        headers: {
          Authorization: `${user?.token}`,
        },
      });
      toast.success(response.data.message);
      fetchUnverifiedPayments();
    } catch (error) {
      toast.error(error?.response.data.message);
      console.error("Error fetching users:", error);
    }
  };
  const handleReject = async (_id) => {
    try {
      const response = await axios.get(`/api/v1/subscribe/reject/${_id}`, {
        headers: {
          Authorization: `${user?.token}`,
        },
      });
      toast.success(response.data.message);
      fetchUnverifiedPayments();
    } catch (error) {
      toast.error(error?.response.data.message);
      console.error("Error fetching users:", error);
    }
  };

  return (
    <AdminLayout title="All Payments">
      <div className="card">
        <div className="card-header">
          <h3 className="card-title">Unverified Payments</h3>
          <div className="card-tools">
            <ul className="pagination pagination-sm float-right"></ul>
          </div>
        </div>
        <div className="card-body p-0">
          <table className="table">
            <thead>
              <tr>
                <th style={{ width: 10 }}>#</th>
                <th>Username</th>
                <th>Transaction Id</th>
                <th>Plan Duration</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              {unVerifiedPayments.map((payment, index) => (
                <tr key={payment._id}>
                  <td>{index + 1}</td>
                  <td>{payment?.user?.username}</td>
                  <td>{payment?.transaction_id}</td>
                  <td>{payment?.days} days</td>
                  <td>
                    <button
                      className="btn btn-success "
                      onClick={() => handleApprove(payment._id)}
                    >
                      Approve
                    </button>
                    <button
                      className="btn btn-danger ml-1"
                      onClick={() => handleReject(payment._id)}
                    >
                      Reject
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <div className="card">
        <div className="card-header">
          <h3 className="card-title">Verified Payments</h3>
          <div className="card-tools">
            <ul className="pagination pagination-sm float-right"></ul>
          </div>
        </div>
        <div className="card-body p-0">
          <table className="table">
            <thead>
              <tr>
                <th style={{ width: 10 }}>#</th>
                <th>Username</th>
                <th>Transaction Id</th>
                <th>Plan Duration</th>
              </tr>
            </thead>
            <tbody>
              {verifiedPayments.map((payment, index) => (
                <tr key={payment._id}>
                  <td>{index + 1}</td>
                  <td>{payment?.user?.username}</td>
                  <td>{payment?.transaction_id}</td>
                  <td>{payment?.days} days</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </AdminLayout>
  );
};

export default PaymentList;

import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";
import { toast } from "react-toastify";
import Layout from "../../components/Layout/Layout";

const Reset = () => {
  const [email, setEmail] = useState("");
  const [otp, setOTP] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [loading, setLoading] = useState(false);

  const navigate = useNavigate();

  const handleSendOTP = async () => {
    try {
      setLoading(true);
      const response = await axios.post(`/api/v1/auth/send-otp`, { email });
      setLoading(false);

      if (response.data.success) {
        toast.success(response.data.message);
      } else {
        toast.error(response.data.message);
      }
    } catch (error) {
      setLoading(false);
      toast.error("An error occurred while sending OTP");
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      // Check if the new password matches the confirm password
      if (newPassword !== confirmPassword) {
        toast.error("Passwords do not match");
        setLoading(false);
        return;
      }

      const response = await axios.post(`/api/v1/auth/reset-password`, {
        email,
        otp,
        password: newPassword,
        // Add any additional data required for password reset
      });

      setLoading(false);

      if (response.data.success) {
        toast.success(response.data.message);
        // Redirect to login page or any other page after successful password reset
      } else {
        toast.error(response.data.message);
      }
    } catch (error) {
      setLoading(false);
      toast.error(error.response?.data?.message || "An error occurred");
    }

    setTimeout(() => {
      navigate("/signin");
    }, 200);
  };

  return (
    <Layout>
      <div className="container py-5">
        <div className="row justify-content-center">
          <div className="col-md-6">
            <div className="card p-4 reset-card">
              <h3 className="mb-4">Reset Password</h3>
              <form onSubmit={handleSubmit}>
                <div className="form-group mb-3">
                  <label htmlFor="email">Email</label>
                  <input
                    type="email"
                    id="email"
                    className="form-control"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                  />
                </div>
                <button
                  type="button"
                  className="btn btn-primary mb-3"
                  onClick={handleSendOTP}
                  disabled={loading || !email}
                >
                  {loading ? "Sending OTP..." : "Send OTP"}
                </button>
                <div className="form-group mb-3">
                  <label htmlFor="otp">Enter OTP</label>
                  <input
                    type="text"
                    id="otp"
                    className="form-control"
                    value={otp}
                    onChange={(e) => setOTP(e.target.value)}
                    disabled={!email}
                  />
                </div>
                <div className="form-group mb-3">
                  <label htmlFor="newPassword">New Password</label>
                  <input
                    type="password"
                    id="newPassword"
                    className="form-control"
                    value={newPassword}
                    onChange={(e) => setNewPassword(e.target.value)}
                    disabled={!otp}
                  />
                </div>
                <div className="form-group mb-4">
                  <label htmlFor="confirmPassword">Confirm Password</label>
                  <input
                    type="password"
                    id="confirmPassword"
                    className="form-control"
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                    disabled={!newPassword}
                  />
                </div>
                <button
                  type="submit"
                  className="btn btn-primary btn-block"
                  disabled={!confirmPassword || loading}
                >
                  {loading ? "Loading..." : "Reset Password"}
                </button>
              </form>
              <div className="mt-3 text-center">
                <Link to="/signin">Back to Sign In</Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default Reset;

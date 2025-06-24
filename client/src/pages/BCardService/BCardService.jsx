import React, { useState } from "react";
import Layout from "../../components/Layout/Layout";
import { toast } from "react-toastify";
import { useDispatch, useSelector } from "react-redux";
import { setUser } from "../../slices/userSlice";
import axios from "axios";
import { Modal } from "antd";

const options = {
  dpm: 30.4,
  basic: {
    amount: 899,
    duration: 12,
    paymentLink: "http://www.gs.im/e/IcoZWqICG87",
  },
  premium: {
    amount: 1199,
    duration: 12,
    paymentLink: "http://www.gs.im/e/IbBlN9qCwcx",
  },
};

const BCardService = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const dispatch = useDispatch();
  const user = useSelector((state) => state.user);
  const [info, setInfo] = useState(null);
  const [planInfo, setPlanInfo] = useState(null);
  const [transactionId, setTransactionId] = useState("");

  const platformFee = 0;

  const showModal = () => {
    setIsModalOpen(true);
  };

  const handleOk = () => {
    setIsModalOpen(false);
  };

  const handleCancel = () => {
    setIsModalOpen(false);
  };

  const handleFreeSubscription = async () => {
    try {
      const response = await axios.get("/api/v1/subscribe/free", {
        headers: {
          Authorization: `${user?.token}`,
        },
      });
      if (response.data.success) {
        toast.success(response?.data?.message);
        setUser(response.data.user);
      }
    } catch (error) {
      toast.error(error?.response?.data?.message);
    }
  };

  const handlePremiumSubscription = async () => {
    handleCancel();
    try {
      const values = {
        amount: planInfo.amount + platformFee,
        days: Math.round(planInfo.days),
        type: planInfo.type,
        transactionId,
      };
      const response = await axios.post("/api/v1/subscribe/paid", values, {
        headers: {
          Authorization: `${user?.token}`,
        },
      });
      if (response.data.success) {
        toast.success(response?.data?.message);
        setUser(response.data.user);
      }
    } catch (error) {
      toast.error(error?.response?.data?.message);
    }
  };
  return (
    <Layout>
      <div className="pricing-header px-3 py-3 pt-md-5 pb-md-4 mx-auto text-center">
        <h1 className="display-4">Pricing</h1>
        <p className="lead">You can subscribe to get our services</p>
      </div>

      <div className="container">
        <div className="card-deck mb-3 text-center">
          <div className="card mb-4 box-shadow">
            <div className="card-header">
              <h4 className="my-0 font-weight-normal">Free</h4>
            </div>
            <div className="card-body">
              <h1 className="pricing-card-title">
                &#x20B9;0 <small className="text-muted">/ mo</small>
              </h1>
              <ul
                className="list-unstyled mt-3 mb-4"
                style={{ minHeight: "250px" }}
              >
                <li>Free registration</li>
                <li>
                  <strike>USB card</strike>
                </li>
                <li>Free user pannel</li>
                <li>
                  <strike>Customer service</strike>
                </li>
                <li>
                  <strike>Referral bonus</strike> (Suitable price)
                </li>
                <li>Validity upto 15 days</li>
              </ul>
              <button
                type="button"
                className="btn btn-lg btn-block btn-outline-danger"
                onClick={handleFreeSubscription}
              >
                Subscribe
              </button>
            </div>
          </div>
          <div className="card mb-4 box-shadow">
            <div className="card-header">
              <h4 className="my-0 font-weight-normal">Standard</h4>
            </div>
            <div className="card-body">
              <h1 className="pricing-card-title">
                &#x20B9;
                {parseInt(options.basic.amount / options.basic.duration)}{" "}
                <small className="text-muted">/ mo</small>
              </h1>
              <ul
                className="list-unstyled mt-3 mb-4"
                style={{ minHeight: "250px" }}
              >
                <li>
                  you have to pay{" "}
                  <span
                    className="text-primary fw-bold"
                    style={{ fontSize: "2rem" }}
                  >
                    &#x20B9; {options.basic.amount}
                  </span>{" "}
                  for one year
                </li>
                <li>Professional business dashboard</li>
                <li>One year free online portal</li>
                <li>Smart USB card</li>
                <li>One year warrenty</li>
                <li>Free One year business consulting service (6 calls)</li>
                <li>Upto INR 100 referal bonus</li>
                <li>12 months validity</li>
              </ul>
              <button
                type="button"
                className="btn btn-lg btn-block btn-outline-success"
                onClick={() => {
                  setInfo(`You have to pay Rs. ${options.basic.amount} `);
                  showModal();
                  setPlanInfo({
                    amount: options.basic.amount,
                    days: options.basic.duration * options.dpm,
                    paymentLink: options.basic.paymentLink,
                    type: "Basic Plan",
                  });
                }}
              >
                Subscribe
              </button>
            </div>
          </div>
          <div className="card mb-4 box-shadow">
            <div className="card-header">
              <h4 className="my-0 font-weight-normal">Premium</h4>
            </div>
            <div className="card-body">
              <h1 className="pricing-card-title">
                &#x20B9;
                {parseInt(
                  options.premium.amount / options.premium.duration
                )}{" "}
                <small className="text-muted">/ mo</small>
              </h1>
              <ul
                className="list-unstyled mt-3 mb-4"
                style={{ minHeight: "250px" }}
              >
                <li>
                  you have to pay{" "}
                  <span
                    className="text-primary fw-bold"
                    style={{ fontSize: "2rem" }}
                  >
                    &#x20B9; {options.premium.amount}
                  </span>{" "}
                  for one year
                </li>
                <li>Professional business dashboard</li>
                <li>Upto INR 200 referal bonus</li>
                <li>Free user panel</li>
                <li>Mat - finish card with 18 months of validity</li>
                <li>Premium customer service support</li>
                <li>Free one year business consulting service (10 calls)</li>
              </ul>
              <button
                type="button"
                className="btn btn-lg btn-block btn-outline-danger"
                onClick={() => {
                  setInfo(`You have to pay Rs. ${options.premium.amount} `);
                  showModal();
                  setPlanInfo({
                    amount: options.premium.amount,
                    days: options.premium.duration * options.dpm,
                    paymentLink: options.premium.paymentLink,
                    type: "Premium Plan",
                  });
                }}
              >
                Subscribe
              </button>
            </div>
          </div>
        </div>
      </div>
      <Modal
        open={isModalOpen}
        onCancel={handleCancel}
        footer={null}
        closeIcon={null}
      >
        <div className="d-flex flex-column justify-content-center align-items-center">
          <div className="text-center w-100">
            <h4 className="mb-4">Payment Information</h4>
            <table className="table table-lg">
              <tbody>
                <tr>
                  <td>Service Fee</td>
                  <td>INR {planInfo?.amount}</td>
                </tr>
                <tr>
                  <td>Platform Fee</td>
                  <td>INR {platformFee}</td>
                </tr>
                <tr className="table-info">
                  <td>
                    <strong>Total</strong>
                  </td>
                  <td>
                    <strong>INR {planInfo?.amount + platformFee}</strong>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
          <div className="text-center">
            <p className="text-muted">
              Follow these steps to complete your payment verification:
            </p>
            <ul className="text-muted text-left">
              <li>Pay the required amount by clicking the "Pay Now" button.</li>
              <li>
                Enter the <b>Transaction ID</b> in the box below.
              </li>
              <li>Press submit so that we can verify your payment.</li>
            </ul>
          </div>
          <button
            className="btn btn-success"
            onClick={() => window.open(planInfo?.paymentLink, "_blank")}
          >
            Pay Now
          </button>{" "}
          <div className="input-group mt-3">
            <input
              id="link"
              type="text"
              className="form-control"
              value={transactionId}
              placeholder="Enter transaction ID After the successful payment"
              onChange={(e) => setTransactionId(e.target.value)}
            />
            <a
              className="input-group-append"
              onClick={handlePremiumSubscription}
            >
              <span htmlFor="link" className="input-group-text">
                submit
              </span>
            </a>
          </div>
        </div>
      </Modal>
    </Layout>
  );
};

export default BCardService;

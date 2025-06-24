import React, { useState } from "react";
import Layout from "../../components/Layout/Layout";
import "./style.css";
import axios from "axios";
import { toast } from "react-toastify";

const Contact = () => {
  const [loading, setLoading] = useState(false);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [comment, setComment] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const response = await axios.post(`/api/v1/auth/send-email`, {
        email,
        name,
        comment,
      });

      if (response.data.success) {
        toast.success(response.data.message);
        setEmail("");
        setName("");
        setComment("");
      } else {
        toast.error(response.data.message);
      }
    } catch (error) {
      setLoading(false);
      toast.error("An error occurred while sending Message");
    }
    setLoading(false);
  };

  return (
    <Layout>
      <div className="contact">
        <div className="row">
          <div className="col-md-3">
            <div className="contact-info">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m14!1m8!1m3!1d226.23906590787718!2d92.3642706!3d24.869824!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3751d346e49ae023%3A0x2fdac03867c1de9b!2sUNIQUE%20SNAPBOX!5e0!3m2!1sen!2sin!4v1712984718707!5m2!1sen!2sin"
                width="100%"
                height="300"
                style={{ border: 0 }}
                allowfullscreen="true"
                loading="lazy"
                title="Embedded Google Map"
              ></iframe>

              <h2>Contact Us</h2>
              <h7>
                <u>Email:</u> <b>Officesnapbox.official@gmail.com</b>
              </h7>
              <br />
              <h7>
                <u>Phone Number:</u> <b>+91 7099481497</b>
              </h7>
              <br />
              <h7>
                <u>Address:</u> <b>DAKBANGLOW ROAD, KARIMGANJ, ASSAM, 788710</b>
              </h7>
            </div>
          </div>
          <div className="col-md-9">
            <div className="contact-form">
              <form onSubmit={handleSubmit}>
                <div className="form-group">
                  <label htmlFor="fname">Full Name:</label>
                  <input
                    type="text"
                    className="form-control"
                    id="fname"
                    placeholder="Enter Full Name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                  />
                </div>
                <div className="form-group">
                  <label htmlFor="email">Email:</label>
                  <input
                    type="email"
                    className="form-control"
                    id="email"
                    placeholder="Enter email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                  />
                </div>
                <div className="form-group">
                  <label htmlFor="comment">Comment:</label>
                  <textarea
                    className="form-control"
                    rows={5}
                    id="comment"
                    placeholder="Enter your comment"
                    value={comment}
                    onChange={(e) => setComment(e.target.value)}
                  />
                </div>
                <div className="form-group">
                  <button
                    type="submit"
                    className="btn btn-default"
                    disabled={loading}
                  >
                    {loading ? "Submitting..." : "Submit"}
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default Contact;

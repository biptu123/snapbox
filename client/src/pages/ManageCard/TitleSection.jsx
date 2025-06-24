import axios from "axios";
import React, { useEffect, useState } from "react";
import { useSelector } from "react-redux";
import { toast } from "react-toastify";

const TitleSection = ({ cardInfo, setCardInfo }) => {
  const user = useSelector((state) => state.user);
  const [formData, setFormData] = useState({ ...cardInfo });
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prevFormData) => ({
      ...prevFormData,
      [name]: value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!isValidNumber(formData?.phone)) {
      return toast.warning("Please enter a valid phone number");
    }
    if (!isValidNumber(formData?.whatsapp)) {
      return toast.warning("Please enter a valid whatsapp number");
    }
    if (!isValidNumber(formData?.sms)) {
      return toast.warning("Please enter a valid SMS number");
    }
    try {
      setLoading(true);
      const response = await axios.post(`/api/v1/cardinfo/update`, formData, {
        headers: {
          Authorization: `${user?.token}`,
        },
      });
      if (response.data.success) {
        toast.success(response?.data?.message);
        setCardInfo(response?.data?.cardInfo);
      }
      setLoading(false);
    } catch (error) {
      setLoading(false);
      toast.error(error?.response?.data?.message);
    }
  };

  const isDescriptionValid = () => {
    const wordCount = formData?.description?.trim().split(/\s+/).length;
    return wordCount >= 25 && wordCount <= 50;
  };
  const isValidNumber = (number) => {
    const phonePattern = /\d{10}$/;
    return phonePattern.test(number?.trim());
  };

  return (
    <div>
      <h3 className="text-secondary mt-5">Basic Information</h3>
      <hr />
      <form className="d-flex flex-column jumbotron" onSubmit={handleSubmit}>
        <div className="form-group row">
          <label htmlFor="name" className="col-sm-2 col-form-label">
            Name
          </label>
          <div className="col-sm-10">
            <input
              type="text"
              className="form-control"
              id="name"
              name="name"
              placeholder="Enter Name"
              value={formData.name}
              onChange={handleChange}
            />
          </div>
        </div>
        <div className="form-group row">
          <label htmlFor="designation" className="col-sm-2 col-form-label">
            Designation
          </label>
          <div className="col-sm-10">
            <input
              type="text"
              className="form-control"
              id="designation"
              name="designation"
              placeholder="Enter Designation"
              value={formData.designation}
              onChange={handleChange}
            />
          </div>
        </div>
        <div className="form-group row">
          <label htmlFor="description" className="col-sm-2 col-form-label">
            Description
          </label>
          <div className="col-sm-10">
            <textarea
              className="form-control"
              id="description"
              name="description"
              placeholder="Enter description"
              value={formData.description}
              onChange={handleChange}
              rows={4} // Adjust the number of visible rows as needed
              maxLength={250} // Maximum character limit (optional)
            />
            <small className="text-info">(Maximum 250 characters)</small>
          </div>
        </div>
        <div className="form-group row">
          <label htmlFor="phone" className="col-sm-2 col-form-label">
            Phone Number
          </label>
          <div className="col-sm-10 d-flex align-items-center">
            <div className="mr-1">+91 </div>
            <input
              type="text"
              className={`form-control ${
                isValidNumber(formData?.phone) ? "" : "is-invalid"
              }`}
              id="phone"
              name="phone"
              placeholder="Enter your phone number (e.g., 9876543210)"
              value={formData?.phone?.substring(4)}
              onChange={(e) =>
                setFormData({
                  ...formData,
                  phone: `+91 ${e.target.value}`,
                })
              }
            />
          </div>
        </div>
        <div className="form-group row">
          <label htmlFor="youtube" className="col-sm-2 col-form-label">
            Youtube Link
          </label>
          <div className="col-sm-10">
            <input
              type="text"
              className="form-control"
              id="youtube"
              name="youtube"
              placeholder="Enter your youtube link"
              value={formData.youtube}
              onChange={handleChange}
            />
          </div>
        </div>
        <div className="form-group row">
          <label htmlFor="facebook" className="col-sm-2 col-form-label">
            Facebook Link
          </label>
          <div className="col-sm-10">
            <input
              type="text"
              className="form-control"
              id="facebook"
              name="facebook"
              placeholder="Enter your facebook link"
              value={formData.facebook}
              onChange={handleChange}
            />
          </div>
        </div>
        <div className="form-group row">
          <label htmlFor="location" className="col-sm-2 col-form-label">
            Location
          </label>
          <div className="col-sm-10">
            <input
              type="text"
              className="form-control"
              id="location"
              name="location"
              placeholder="Enter your location"
              value={formData.location}
              onChange={handleChange}
            />
          </div>
        </div>
        <div className="form-group row">
          <label htmlFor="instagram" className="col-sm-2 col-form-label">
            Instagram
          </label>
          <div className="col-sm-10">
            <input
              type="text"
              className="form-control"
              id="instagram"
              name="instagram"
              placeholder="Enter your instagram"
              value={formData.instagram}
              onChange={handleChange}
            />
          </div>
        </div>
        <div className="form-group row">
          <label htmlFor="twitter" className="col-sm-2 col-form-label">
            Twitter
          </label>
          <div className="col-sm-10">
            <input
              type="text"
              className="form-control"
              id="twitter"
              name="twitter"
              placeholder="Enter your twitter"
              value={formData.twitter}
              onChange={handleChange}
            />
          </div>
        </div>
        <div className="form-group row">
          <label htmlFor="linkedin" className="col-sm-2 col-form-label">
            Linkedin
          </label>
          <div className="col-sm-10">
            <input
              type="text"
              className="form-control"
              id="linkedin"
              name="linkedin"
              placeholder="Enter your linkedin"
              value={formData.linkedin}
              onChange={handleChange}
            />
          </div>
        </div>
        <div className="form-group row">
          <label htmlFor="website" className="col-sm-2 col-form-label">
            Website
          </label>
          <div className="col-sm-10">
            <input
              type="text"
              className="form-control"
              id="website"
              name="website"
              placeholder="Enter your website"
              value={formData.website}
              onChange={handleChange}
            />
          </div>
        </div>
        <div className="form-group row">
          <label htmlFor="whatsapp" className="col-sm-2 col-form-label">
            Whatsapp
          </label>

          <div className="col-sm-10 d-flex align-items-center">
            <div className="mr-1">+91 </div>
            <input
              type="text"
              className={`form-control ${
                isValidNumber(formData?.whatsapp) ? "" : "is-invalid"
              }`}
              id="phone"
              name="whatsapp"
              placeholder="Enter your whatsapp number (e.g., 9876543210)"
              value={formData?.whatsapp?.substring(4)}
              onChange={(e) =>
                setFormData({
                  ...formData,
                  whatsapp: `+91 ${e.target.value}`,
                })
              }
            />
          </div>
        </div>
        <div className="form-group row">
          <label htmlFor="sms" className="col-sm-2 col-form-label">
            SMS
          </label>
          <div className="col-sm-10 d-flex align-items-center">
            <div className="mr-1">+91 </div>
            <input
              type="text"
              className={`form-control ${
                isValidNumber(formData?.sms) ? "" : "is-invalid"
              }`}
              id="phone"
              name="sms"
              placeholder="Enter your sms number (e.g., 9876543210)"
              value={formData?.sms?.substring(4)}
              onChange={(e) =>
                setFormData({
                  ...formData,
                  sms: `+91 ${e.target.value}`,
                })
              }
            />
          </div>
        </div>
        <div className="form-group row">
          <label htmlFor="email" className="col-sm-2 col-form-label">
            Email
          </label>
          <div className="col-sm-10">
            <input
              type="text"
              className="form-control"
              id="email"
              name="email"
              placeholder="Enter your email"
              value={formData.email}
              onChange={handleChange}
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

export default TitleSection;

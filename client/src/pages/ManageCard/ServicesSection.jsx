import axios from "axios";
import React, { useState } from "react";
import { useSelector } from "react-redux";
import { toast } from "react-toastify";

const ServicesSection = ({ cardInfo }) => {
  const user = useSelector((state) => state.user);
  const [service1, setService1] = useState(
    cardInfo?.services[0] || { title: "", description: "" }
  );
  const [service2, setService2] = useState(
    cardInfo?.services[1] || { title: "", description: "" }
  );
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      setLoading(true);
      const values = {
        services: [service1, service2],
      };
      const response = await axios.post(`/api/v1/cardinfo/services`, values, {
        headers: {
          Authorization: `${user?.token}`,
        },
      });
      if (response.data.success) {
        toast.success(response.data.message);
      }
      setLoading(false);
    } catch (error) {
      setLoading(false);
      toast.error(error?.response?.data?.message);
    }
  };

  return (
    <div>
      <h3 className="text-secondary mt-5">Services</h3>
      <hr />
      <form className="d-flex flex-column jumbotron" onSubmit={handleSubmit}>
        <div className="form-group row">
          <label htmlFor="title1" className="col-sm-2 col-form-label">
            Service 1: Title
          </label>
          <div className="col-sm-10">
            <input
              type="text"
              className="form-control"
              id="title1"
              placeholder="Enter title"
              value={service1.title}
              onChange={(e) =>
                setService1({ ...service1, title: e.target.value })
              }
              maxLength={20}
              required
            />
            <small className="text-info">(Maximum 20 characters)</small>
          </div>
        </div>
        <div className="form-group row">
          <label htmlFor="description1" className="col-sm-2 col-form-label">
            Description
          </label>
          <div className="col-sm-10">
            <textarea
              className="form-control"
              id="description1"
              placeholder="Enter description"
              value={service1.description}
              onChange={(e) =>
                setService1({ ...service1, description: e.target.value })
              }
              maxLength={125}
              required
            />
            <small className="text-info">(Maximum 125 characters)</small>
          </div>
        </div>
        <hr />

        <div className="form-group row">
          <label htmlFor="title2" className="col-sm-2 col-form-label">
            Service 2: Title
          </label>
          <div className="col-sm-10">
            <input
              type="text"
              className="form-control"
              id="title2"
              placeholder="Enter title"
              value={service2.title}
              onChange={(e) =>
                setService2({ ...service2, title: e.target.value })
              }
              maxLength={20}
              required
            />
            <small className="text-info">(Maximum 20 characters)</small>
          </div>
        </div>
        <div className="form-group row">
          <label htmlFor="description2" className="col-sm-2 col-form-label">
            Description
          </label>
          <div className="col-sm-10">
            <textarea
              className="form-control"
              id="description2"
              placeholder="Enter description"
              value={service2.description}
              onChange={(e) =>
                setService2({ ...service2, description: e.target.value })
              }
              maxLength={125}
              required
            />
            <small className="text-info">(Maximum 125 characters)</small>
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

export default ServicesSection;

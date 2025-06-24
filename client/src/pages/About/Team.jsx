import React from "react";
import "./style.css";
import team1 from "../../assets/images/team1.jpg";
import team2 from "../../assets/images/team2.jpg";
import team3 from "../../assets/images/team3.jpg";
import { Link, NavLink, useNavigate } from "react-router-dom";

const Team = () => {
  const navigate = useNavigate();
  return (
    <div>
      <div className="py-5 team3 ">
        <div className="container">
          <div className="row justify-content-center mb-4">
            <div className="col-md-7 text-center">
              <h3 className="mb-3">Experienced &amp; Professional Team</h3>
              <h6 className="subtitle font-weight-normal">
                You can relay on our amazing features list and also our customer
                services will be great experience for you without doubt and in
                no-time
              </h6>
            </div>
          </div>
          <div className="row">
            <div className="col-lg-4 mb-4">
              <div className="row">
                <div className="col-md-12">
                  <img
                    src={team2}
                    alt="wrapkit"
                    className="img-fluid"
                    style={{ aspectRatio: 1 }}
                  />
                </div>
                <div className="col-md-12">
                  <div className="pt-2">
                    <h5 className="mt-4 font-weight-medium mb-0">
                      Arindam Dey
                    </h5>
                    <h6 className="subtitle">Founder</h6>

                    <ul className="list-inline">
                      <li className="list-inline-item">
                        <a
                          href="#"
                          className="text-decoration-none d-block px-1"
                        >
                          <i className="icon-social-facebook" />
                        </a>
                      </li>
                      <li className="list-inline-item">
                        <a
                          href="#"
                          className="text-decoration-none d-block px-1"
                        >
                          <i className="icon-social-twitter" />
                        </a>
                      </li>
                      <li className="list-inline-item">
                        <a
                          href="#"
                          className="text-decoration-none d-block px-1"
                        >
                          <i className="icon-social-instagram" />
                        </a>
                      </li>
                      <li className="list-inline-item">
                        <a
                          href="#"
                          className="text-decoration-none d-block px-1"
                        >
                          <i className="icon-social-behance" />
                        </a>
                      </li>
                    </ul>
                  </div>
                </div>
              </div>
            </div>
            <div className="col-lg-4 mb-4">
              <div className="row">
                <div className="col-md-12 pro-pic">
                  <img
                    src={team1}
                    alt="wrapkit"
                    className="img-fluid"
                    style={{ aspectRatio: 1, objectFit: "cover" }}
                  />
                </div>
                <div className="col-md-12">
                  <div className="pt-2">
                    <h5 className="mt-4 font-weight-medium mb-0">Our Group</h5>
                    <h6 className="subtitle"></h6>

                    <ul className="list-inline">
                      <li className="list-inline-item">
                        <a
                          href="#"
                          className="text-decoration-none d-block px-1"
                        >
                          <i className="icon-social-facebook" />
                        </a>
                      </li>
                      <li className="list-inline-item">
                        <a
                          href="#"
                          className="text-decoration-none d-block px-1"
                        >
                          <i className="icon-social-twitter" />
                        </a>
                      </li>
                      <li className="list-inline-item">
                        <a
                          href="#"
                          className="text-decoration-none d-block px-1"
                        >
                          <i className="icon-social-instagram" />
                        </a>
                      </li>
                      <li className="list-inline-item">
                        <a
                          href="#"
                          className="text-decoration-none d-block px-1"
                        >
                          <i className="icon-social-behance" />
                        </a>
                      </li>
                    </ul>
                  </div>
                </div>
              </div>
            </div>
            <div className="col-lg-4 mb-4">
              <div className="row">
                <div className="col-md-12 pro-pic">
                  <img
                    src={team3}
                    alt="wrapkit"
                    className="img-fluid"
                    style={{ aspectRatio: 1 }}
                  />
                </div>
                <div className="col-md-12">
                  <div className="pt-2">
                    <h5 className="mt-4 font-weight-medium mb-0">
                      Riya Dev Nath
                    </h5>
                    <h6 className="subtitle">Assistant</h6>

                    <ul className="list-inline">
                      <li className="list-inline-item">
                        <a
                          href="#"
                          className="text-decoration-none d-block px-1"
                        >
                          <i className="icon-social-facebook" />
                        </a>
                      </li>
                      <li className="list-inline-item">
                        <a
                          href="#"
                          className="text-decoration-none d-block px-1"
                        >
                          <i className="icon-social-twitter" />
                        </a>
                      </li>
                      <li className="list-inline-item">
                        <a
                          href="#"
                          className="text-decoration-none d-block px-1"
                        >
                          <i className="icon-social-instagram" />
                        </a>
                      </li>
                      <li className="list-inline-item">
                        <a
                          href="#"
                          className="text-decoration-none d-block px-1"
                        >
                          <i className="icon-social-behance" />
                        </a>
                      </li>
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <Link
            className="btn btn-outline-dark "
            // onClick={() => navigate("/team")}
            to="/team#"
          >
            Meet our team member
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Team;

import React, { useState } from "react";
import Layout from "../../components/Layout/Layout";
import styled from "styled-components";
import { useNavigate } from "react-router-dom";
import BasicBlue from "../../components/Card/BasicBlue";
import services from "./services.json"; // Import the JSON
import ModalForm from "./ModalForm";

const Divider = styled.hr`
  width: 300px;
  height: 3px;
  background-color: #605656;
  margin-left: auto;
  margin-right: auto;
  position: relative;
  margin-top: 50px;

  &::after {
    content: "";
    position: absolute;
    left: 50%;
    top: 50%;
    transform: translate(-50%, -50%);
    width: 30px;
    height: 15px;
    background-color: #ff3c3c;
    box-shadow: 5px 0px #ffffff, -5px 0px #ffffff;
    border-radius: 5px;
  }
`;

const CardContainer = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 20px;
  justify-content: center;
  align-items: stretch; /* Make sure all items have the same height */

  @media (max-width: 768px) {
    gap: 10px;
    justify-content: center;
  }
`;

const Card = styled.div`
  flex: 1 1 calc(25% - 30px); /* Four columns on larger screens */
  max-width: calc(25% - 30px); /* Adjust as needed */
  min-height: 300px;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  border-radius: 15px;
  box-shadow: 0 4px 8px rgba(0, 0, 0, 0.1); /* Optional: Add shadow */
  background-color: #fff; /* Optional: Add background color if needed */

  @media (max-width: 768px) {
    flex: 1 1 calc(50% - 10px); /* Two columns on mobile devices */
    max-width: calc(50% - 10px);
    min-height: 100px;
  }
`;

const CardText = styled.p`
  font-size: ${(props) => (props.varient === "h" ? "25px" : "14.2px")};
  font-weight: ${(props) => (props.varient === "h" ? "bold" : "")};
  text-transform: ${(props) => (props.varient === "h" ? "uppercase" : "")};
  @media (max-width: 768px) {
    font-size: ${(props) => (props.varient === "h" ? "15px" : "10px")};
  }
`;

const Button = styled.button`
  border-radius: 15px;
  background-color: #ff3c3c;
  color: #fff;
  cursor: pointer;
  transition: background-color 0.3s ease;
  width: 100px;
  margin-left: auto;
  margin-right: auto;
  border: 3px solid #eb0d0d;
  box-shadow: inset 2px 2px 4px rgba(0, 0, 0, 0.4); /* Inner shadow */

  &:hover {
    background-color: #e52a2a; /* Darker shade on hover */
  }
  @media (max-width: 768px) {
    font-size: 0.65rem;
    width: 80px;
  }
`;

const Services = () => {
  const navigate = useNavigate();
  const [modalVisible, setModalVisible] = useState(false);
  const [selectedService, setSelectedService] = useState("");

  const handleServiceClick = (service) => {
    setSelectedService(service);
    setModalVisible(true);
  };

  return (
    <Layout>
      <div className="container-fluid mt-5">
        <h2 className="text-center">
          <span className="text-secondary">OUR</span>{" "}
          <span className="text-danger">SERVICES</span>
        </h2>
        <h4 className="text-center text-bold fs-5">
          <i>why choose us?</i>
        </h4>
        <h5 className="container text-center my-5">
          Unique Snapbox strives to offer comprehensive solutions for businesses
          to thrive in the digital age, ranging from establishing online
          businesses to providing innovative technology-driven services. The
          company's diverse services are geared towards empowering entrepreneurs
          and enterprises in their journey towards success.
        </h5>
        <Divider />
        <div className="container d-flex justify-content-center my-5">
          <h3 className="container-1">
            Here are the key services provided by the company
          </h3>
        </div>

        <CardContainer>
          {services.map((service) => {
            return (
              <Card key={service.id}>
                <BasicBlue>
                  <div className="h-100 w-100 d-flex flex-column justify-content-around p-3 text-center">
                    <CardText varient="h">{service.title}</CardText>
                    <CardText>{service.description}</CardText>
                    <Button
                      onClick={() =>
                        service.path
                          ? navigate(service.path)
                          : handleServiceClick(service.title)
                      }
                    >
                      BOOK NOW
                    </Button>
                  </div>
                </BasicBlue>
              </Card>
            );
          })}
        </CardContainer>
      </div>
      <ModalForm
        visible={modalVisible}
        setVisible={setModalVisible}
        service={selectedService}
      />
    </Layout>
  );
};

export default Services;

import React, { useState } from "react";
import styled from "styled-components";
import { LuPaintbrush } from "react-icons/lu";
import { Heading, MoreButton, Title } from "../styles/global";
import { FaArrowAltCircleRight } from "react-icons/fa";

const Services = styled.div`
  width: 100%;
  display: flex;
  flex-wrap: wrap;
  justify-content: space-around;
  row-gap: 30px;
  margin-bottom: 30px;
`;

const Service = styled.div`
  width: 45%;
  border: 2px solid grey;
  border-radius: 10px;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: start;
  height: auto;
  padding: 30px 10px;

  @media (max-width: 560px) {
    width: 90%;
  }
`;

const ServiceIcon = styled.a`
  all: unset;
  position: relative;
  &::after {
    content: "";
    position: absolute;
    width: 22px;
    height: 5px;
    background: white;
    bottom: 0;
    right: 0;
    border-radius: 5px;
  }
`;

const Text = styled.p`
  color: #f3eded;
  line-height: 18px;
  text-align: center;
  overflow: hidden;
`;

const ServicesSection = (props) => {
  const { services } = props;
  const [showFullDescription, setShowFullDescription] = useState(false);

  const toggleDescription = () => {
    setShowFullDescription(!showFullDescription);
  };

  return (
    <>
      <Title>Services</Title>
      <Services>
        {services.map((service, index) => (
          <Service key={index}>
            <ServiceIcon>
              <LuPaintbrush size={70} color="white" />
            </ServiceIcon>
            <Heading>{service.title || `Enter Service Title`}</Heading>
            <Text>{service?.description || `Enter Service Description`}</Text>
          </Service>
        ))}
      </Services>
    </>
  );
};

export default ServicesSection;

import React, { useEffect, useRef, useState } from "react";
import HeroSection from "./components/HeroSection";
import styled from "styled-components";
import SocialSection from "./components/SocialSection";
import ServicesSection from "./components/ServicesSection";
import AppointmentSection from "./components/AppointmentSection";
import BusinessHoursSection from "./components/BusinessHoursSection";
import More from "./components/More";
import { useLocation, useNavigate, useParams } from "react-router-dom";
import axios from "axios";
import { toast } from "react-toastify";
import ViewDocuments from "./components/ViewDocuments";

const Wrapper = styled.div`
  margin-top: 5px;
  width: 550px;
  display: flex;
  flex-direction: column;
  align-items: center;
  overflow: hidden;
  margin-left: auto;
  margin-right: auto;
  border: 1px solid black;
  position: relative;
  background: #2d2b2b;
  height: fit-content;
  @media (max-width: 560px) {
    width: 100%;
  }
`;

const UserCard = () => {
  const { username } = useParams();
  const navigate = useNavigate();
  const location = useLocation();
  const [cardInfo, setCardInfo] = useState(null);
  const cardRef = useRef(null);

  useEffect(() => {
    const getCardInfo = async () => {
      try {
        const response = await axios.get(`/api/v1/user/cardinfo/${username}`);
        if (response.data.success) {
          setCardInfo(response.data.cardInfo);
        }
      } catch (error) {
        setCardInfo(null);
        toast.error(error?.response?.data?.message);
        setTimeout(() => {
          navigate(location.state || "/");
        }, 200);
      }
    };
    if (username) {
      getCardInfo();
    } else {
      navigate("/");
    }
  }, [username]);
  return (
    cardInfo && (
      <div ref={cardRef}>
        <Wrapper>
          <HeroSection cardInfo={cardInfo} />
          <SocialSection cardInfo={cardInfo} />
          <ServicesSection services={cardInfo.services} />
          <AppointmentSection
            visiting_hours={cardInfo?.visiting_hours}
            user={cardInfo?.user}
          />
          <BusinessHoursSection cardInfo={cardInfo} />
          {cardInfo?.type === "Premium Plan" && (
            <ViewDocuments cardInfo={cardInfo} />
          )}
          <More cardRef={cardRef} phone={cardInfo?.phone} />
        </Wrapper>
      </div>
    )
  );
};

export default UserCard;

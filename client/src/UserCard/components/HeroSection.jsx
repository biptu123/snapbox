import React from "react";
import styled from "styled-components";
import coverImg from "../../assets/images/header-bg.jpg";
import profileImg from "../../assets/images/team-1.jpg";
import { Description, SubTitle, Title } from "../styles/global";
import { IoMdMail } from "react-icons/io";

const CoverPhoto = styled.img`
  height: 300px;
  width: 100%;
  object-fit: cover;
`;

const ProfilePhoto = styled.img`
  width: 30%;

  margin-top: -10%;
  aspect-ratio: 1;
  object-fit: cover;
  border-radius: 55%;
  box-shadow: 0 0 40px rgba(0, 0, 0, 0.9);
`;

const Name = styled.h3`
  color: #f3eded;
  text-align: start;
  @media (max-width: 560px) {
    font-size: 1.5rem;
  }
`;
const Designation = styled.h6`
  margin-top: -8px;
  color: #f3eded;
  text-align: start;
  @media (max-width: 560px) {
    font-size: 1rem;
  }
`;
const Email = styled.p`
  width: 100%;
  margin-top: 5px;
  color: #f3eded;
  text-align: start;
  word-wrap: break-word;
  @media (max-width: 560px) {
    font-size: 0.8rem;
  }
`;
const Wrapper = styled.div`
  display: flex;
  width: 95%;
  justify-content: flex-start;
  gap: 50px;
  align-items: start;
  position: relative;
  @media (max-width: 560px) {
    gap: 20px;
  }
`;

const InfoWrapper = styled.div`
  width: 60%;
  right: 0;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: start;
`;

const HeroSection = (props) => {
  const { cardInfo } = props;
  return (
    <>
      <CoverPhoto src={cardInfo.cover_img?.url || coverImg} />
      <Wrapper>
        <ProfilePhoto src={cardInfo.profile_img?.url || profileImg} />
        <InfoWrapper>
          <Name>{cardInfo.name || "Enter Name"}</Name>
          <Designation>
            {cardInfo.designation || "Enter Designation"}
          </Designation>
          <Email>
            <IoMdMail />
            &nbsp;{cardInfo.email || "Enter Email"}
          </Email>
        </InfoWrapper>
      </Wrapper>

      <hr />
      <Description>
        {cardInfo.description ||
          "Lorem ipsum dolor, sit amet consectetur adipisicing elit. Nesciunt reprehenderit sapiente eveniet repellat at necessitatibus!"}
      </Description>
    </>
  );
};

export default HeroSection;

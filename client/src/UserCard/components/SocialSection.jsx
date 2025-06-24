import React from "react";
import styled from "styled-components";
import { Title } from "../styles/global";
import { FaYoutube } from "react-icons/fa";
import { FaFacebook } from "react-icons/fa";
import { FaPhoneSquareAlt } from "react-icons/fa";
import { FaMapLocationDot } from "react-icons/fa6";
import { FaInstagramSquare } from "react-icons/fa";
import { FaSquareXTwitter } from "react-icons/fa6";
import { FaLinkedin } from "react-icons/fa";
import { BsBrowserFirefox } from "react-icons/bs";
import { IoMdMail } from "react-icons/io";
import { FaSms } from "react-icons/fa";
import { IoLogoWhatsapp } from "react-icons/io";

const Icons = styled.div`
  width: 80%;
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 20px;
  margin-bottom: 20px;
`;

const Icon = styled.a`
  all: unset;
  width: 60px;
  display: flex;
  justify-content: center;
  align-items: center;
  aspect-ratio: 1;
  border-radius: 50%;
  border: 1px solid white;
  background: white;
  cursor: pointer;
  transition: all 0.5s ease-in-out;
  &:hover {
    background: none;
  }
`;

const SocialSection = ({ cardInfo }) => {
  return (
    <>
      <Title>Social</Title>
      <Icons>
        {cardInfo?.youtube != "" && (
          <Icon href={cardInfo?.youtube}>
            <FaYoutube size={30} color="red" />
          </Icon>
        )}
        {cardInfo?.facebook != "" && (
          <Icon href={cardInfo?.facebook}>
            <FaFacebook size={35} color="blue" />
          </Icon>
        )}
        {cardInfo?.twitter != "" && (
          <Icon href={cardInfo?.twitter}>
            <FaSquareXTwitter size={30} color="black" />
          </Icon>
        )}
        {cardInfo?.instagram != "" && (
          <Icon href={cardInfo?.instagram}>
            <FaInstagramSquare size={35} color="magenta" />
          </Icon>
        )}
        {cardInfo?.linkedin != "" && (
          <Icon href={cardInfo?.linkedin}>
            <FaLinkedin size={30} color="blue" />
          </Icon>
        )}
        {cardInfo?.website != "" && (
          <Icon href={cardInfo?.website}>
            <BsBrowserFirefox size={30} color="black" />
          </Icon>
        )}
        {cardInfo?.phone != "" && (
          <Icon href={`tel:${cardInfo?.phone}`}>
            <FaPhoneSquareAlt size={35} color="black" />
          </Icon>
        )}
        {cardInfo?.location != "" && (
          <Icon href={cardInfo?.location}>
            <FaMapLocationDot size={35} color="green" />
          </Icon>
        )}
        {cardInfo?.email != "" && (
          <Icon href={`mailto:${cardInfo?.email}`}>
            <IoMdMail size={35} color="red" />
          </Icon>
        )}
        {cardInfo?.sms != "" && (
          <Icon href={`sms:${cardInfo?.sms}`}>
            <FaSms size={35} color="black" />
          </Icon>
        )}
        {cardInfo?.whatsapp != "" && (
          <Icon href={`https://wa.me/${cardInfo?.whatsapp}`}>
            <IoLogoWhatsapp size={35} color="green" />
          </Icon>
        )}
      </Icons>
    </>
  );
};

export default SocialSection;

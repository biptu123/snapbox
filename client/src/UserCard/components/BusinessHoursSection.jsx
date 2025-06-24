import React from "react";
import { Title } from "../styles/global";
import styled from "styled-components";

const BusinessInfo = styled.h6`
  color: #f3eded;
  text-align: center;
  margin: 5px 0;
`;

const BusinessHoursSection = ({ cardInfo }) => {
  return (
    <>
      <Title>Bank Details</Title>
      <BusinessInfo>
        Bank Name: {cardInfo.bank_name || "Enter Bank Name"}
      </BusinessInfo>
      <BusinessInfo>
        Acount Holder: {cardInfo.account_holder || "Enter Acount Holder"}
      </BusinessInfo>
      <BusinessInfo>
        IFSC Code: {cardInfo.ifsc || "Enter IFSC Code"}
      </BusinessInfo>
      <BusinessInfo>
        Account Number: {cardInfo.account_no || "Enter Account Number"}
      </BusinessInfo>
    </>
  );
};

export default BusinessHoursSection;

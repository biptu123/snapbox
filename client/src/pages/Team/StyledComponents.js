import styled from "styled-components";
import { FaEnvelope, FaPhone } from "react-icons/fa";

export const Section = styled.section`
  margin-bottom: 5rem;
`;

export const Title = styled.h1`
  text-align: center;
  margin: 5rem 0;
  color: #6c757d; /* Replace with your secondary color */
  font-size: 2.5rem;

  @media (max-width: 700px) {
    font-size: 1.5;
  }
`;

export const CardTitle = styled.h2`
  text-align: center;
  margin-bottom: 0.5rem;
  font-size: 1.5rem;

  @media (max-width: 700px) {
    font-size: 1rem;
  }
`;

export const CardSubtitle = styled.p`
  text-align: center;
  margin-bottom: 1rem;
  font-size: 1rem;

  @media (max-width: 700px) {
    font-size: 0.65rem;
  }
`;

export const CardContent = styled.div`
  padding: 1rem;
`;

export const CardText = styled.p`
  margin-bottom: 0.5rem;
  font-size: 1rem;

  @media (max-width: 700px) {
    font-size: 0.65rem;
  }
`;

export const PhoneIcon = styled(FaPhone)`
  margin-right: 0.5rem;
  @media (max-width: 700px) {
    font-size: 0.35rem;
  }
`;

export const EnvelopeIcon = styled(FaEnvelope)`
  margin-right: 0.5rem;
  @media (max-width: 700px) {
    font-size: 0.35rem;
  }
`;

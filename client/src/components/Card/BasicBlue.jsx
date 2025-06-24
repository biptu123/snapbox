import React from "react";
import styled from "styled-components";

// Styled component for the Card with gradient background
const Card = styled.div`
  width: 100%;
  height: 100%;
  background: radial-gradient(
    circle,
    #012382 10%,
    #000b40 100%
  ); /* Gradient background */
  color: #fff; /* White text */
  border-radius: inherit;
  padding: inherit;
  box-shadow: inherit;
  display: inherit;
  flex-direction: inherit;
  justify-content: inherit;
  align-items: inherit;
  text-align: inherit;
  overflow: hidden;
`;

// The Card Component
const BasicBlue = ({ children }) => {
  return <Card>{children}</Card>;
};

export default BasicBlue;

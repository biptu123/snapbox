import styled from "styled-components";

export const Title = styled.h2`
  color: #f3eded;
  text-align: center;
  margin: 20px 0;
`;

export const SubTitle = styled.p`
  color: #f3eded;
  text-align: center;
  line-height: 5px;
`;

export const Description = styled.p`
  color: #f3eded;
  margin: 20px 0;
  text-align: center;
  overflow: hidden;
`;
export const MoreButton = styled.button`
  width: 200px;
  height: 50px;
  display: flex;
  justify-content: center;
  align-items: center;
  font-weight: bolder;
  border-radius: 10px;
  gap: 5px;
  border: none;
  transition: all 0.5s ease-in-out;
  &:hover {
    background: #c4bdbd;
  }
`;

export const Heading = styled.h5`
  color: #f3eded;
  text-align: center;
  margin: 20px 0;
`;

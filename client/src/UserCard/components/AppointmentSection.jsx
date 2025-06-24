import React, { useState } from "react";
import { Heading, MoreButton, Title } from "../styles/global";
import styled from "styled-components";
import { FaCalendarAlt } from "react-icons/fa"; // Import calendar icon from FontAwesome
import axios from "axios";
import { toast } from "react-toastify";

const AppointmentForm = styled.form`
  width: 100%;
  margin-bottom: 20px;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 10px;
`;

const Input = styled.input`
  width: 95%;
  padding: 10px;
  border: 2px solid white;
  border-radius: 10px;
  background: none;
  color: white;
`;

const HourWrapper = styled.div`
  width: 95%;
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  row-gap: 20px;
  margin-bottom: 20px;
`;

const HourSelector = styled.div`
  width: 47%;
  padding: 10px;
  border: 2px solid white;
  border-radius: 10px;
  background: ${(props) => (props.isselected ? "white" : "none")};
  color: ${(props) => (props.isselected ? "black" : "white")};
  cursor: pointer;
  transition: all 0.5s ease-in;
  &:hover {
    background: white;
    color: black;
  }
`;

const AppointmentSection = (props) => {
  const [time, setTime] = useState(null);
  const [phoneno, setPhoneno] = useState("");
  const [name, setName] = useState("");
  const [date, setDate] = useState("");
  const [loading, setLoading] = useState(false);

  const handleClick = (time) => {
    setTime(time);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const response = await axios.post(`/api/v1/cardInfo/appointment`, {
        name,
        date,
        time,
        phoneno,
        user: props?.user,
      });
      console.log(response);

      if (response.data.success) {
        toast.success("Your appointment has been booked We will call you back");
      } else {
        toast.error(response.data.message || "Failed to book appointment");
      }
    } catch (error) {
      console.error("Error :", error);
      toast.error(
        error?.response?.data?.message || "Failed to book appointment"
      );
    }
    setLoading(false);
  };
  return (
    <>
      <Title>
        Make <br />
        an appointment
      </Title>
      <AppointmentForm onSubmit={handleSubmit}>
        <Heading>Date:</Heading>
        <Input
          type="date"
          value={date}
          onChange={(e) => setDate(e.target.value)}
        />
        <Input
          type="text"
          placeholder="Enter Your Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
        <Input
          type="text"
          placeholder="Enter Your Phone Number"
          value={phoneno}
          onChange={(e) => setPhoneno(e.target.value)}
        />

        <Heading>Hour:</Heading>
        <HourWrapper>
          {props?.visiting_hours?.map((hour, index) => (
            <HourSelector
              type="text"
              key={index}
              onClick={() => handleClick(hour)}
              isselected={hour === time}
            >
              {hour}
            </HourSelector>
          ))}
        </HourWrapper>
        <MoreButton type="submit" disabled={loading}>
          Make an appointment
        </MoreButton>
      </AppointmentForm>
    </>
  );
};

export default AppointmentSection;

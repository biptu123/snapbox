import React, { useState } from "react";
import { Modal, Form, Input, Button } from "antd";
import styled from "styled-components";
import axios from "axios";
import { toast } from "react-toastify";

const StyledModal = styled(Modal)`
  .ant-modal-content {
    border-radius: 8px;
    box-shadow: 0px 4px 16px rgba(0, 0, 0, 0.1);
  }

  .ant-modal-body {
    padding: 20px;
  }

  .ant-form-item {
    margin-bottom: 16px;
  }

  .ant-btn-primary {
    background-color: #ff3c3c;
    border-color: #ff3c3c;
  }

  .ant-btn-primary:hover,
  .ant-btn-primary:focus {
    background-color: #ff2a2a;
    border-color: #ff2a2a;
  }
`;

const ModalForm = ({ visible, setVisible, service }) => {
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    email: "",
    service,
  });

  const handleCancel = () => {
    setVisible(false);
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prevData) => ({
      ...prevData,
      [name]: value,
    }));
  };

  const onFinish = async () => {
    setLoading(true);

    try {
      const response = await axios.post(`/api/v1/user/apply`, {
        name: formData.name,
        phoneno: formData.phone,
        email: formData.email,
        service,
      });
      if (response.data.success) {
        toast.success(response.data.message);
      }
    } catch (error) {
      toast.error(error?.response?.data?.message);
    }
    setVisible(false); // Close the modal after form submission
    setLoading(false);
  };

  return (
    <StyledModal
      title={`Contact Us - ${service}`}
      open={visible}
      onCancel={handleCancel}
      footer={null}
    >
      <Form onFinish={onFinish} layout="vertical">
        <Form.Item label="Name" required>
          <Input
            name="name"
            value={formData.name}
            onChange={handleChange}
            placeholder="Enter your name"
            size="large"
          />
        </Form.Item>
        <Form.Item label="Phone Number" required>
          <Input
            name="phone"
            value={formData.phone}
            onChange={handleChange}
            placeholder="Enter your phone number"
            size="large"
          />
        </Form.Item>
        <Form.Item label="Email" required>
          <Input
            name="email"
            value={formData.email}
            onChange={handleChange}
            placeholder="Enter your email"
            size="large"
          />
        </Form.Item>
        <Form.Item label="Service">
          <Input name="service" value={service} size="large" />
        </Form.Item>
        <Form.Item>
          <Button
            type="primary"
            htmlType="submit"
            size="large"
            disabled={loading}
          >
            Submit
          </Button>
        </Form.Item>
      </Form>
    </StyledModal>
  );
};

export default ModalForm;

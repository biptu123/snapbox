import React, { useState } from "react";
import { SubTitle, Title } from "../styles/global";
import styled from "styled-components";
import html2canvas from "html2canvas";
import { saveAs } from "file-saver";
import { Modal } from "antd";
import QRCode from "qrcode.react";
import { FaCopy } from "react-icons/fa";

export const MoreButton = styled.button`
  width: 95%;
  height: 50px;
  display: flex;
  justify-content: center;
  align-items: center;
  font-weight: bolder;
  border-radius: 10px;
  gap: 5px;
  margin-bottom: 10px;
  border: none;
  transition: all 0.5s ease-in-out;
  &:hover {
    background: #c4bdbd;
  }
`;

const More = ({ cardRef, phone }) => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [copied, setCopied] = useState(false);

  const currentUrl = window.location.href;

  const handleCopyToClipboard = () => {
    navigator.clipboard.writeText(currentUrl);
    setCopied(true);
    setTimeout(() => {
      setCopied(false);
    }, 2000);
  };
  const showModal = () => {
    setIsModalOpen(true);
  };

  const handleOk = () => {
    setIsModalOpen(false);
  };

  const handleCancel = () => {
    setIsModalOpen(false);
  };
  const handleSaveAsImage = () => {
    const element = cardRef.current;

    html2canvas(element, {
      scrollX: 0,
      scrollY: 0,
      useCORS: true,
      logging: true,
      scale: 2,
    }).then((canvas) => {
      canvas.toBlob((blob) => {
        saveAs(blob, "smartVcard.png");
      });
    });
  };
  const handleCall = () => {
    window.location.href = `tel:${phone}`;
  };
  return (
    <>
      <Title>More</Title>
      <MoreButton onClick={handleSaveAsImage}>Save Card</MoreButton>
      <MoreButton onClick={showModal}>Share Card</MoreButton>
      <MoreButton onClick={handleCall}>Contact</MoreButton>
      <Title>Thank You.....!</Title>
      <Title></Title>
      <SubTitle>Copyright uniquesnapbox 2024</SubTitle>
      <Modal
        open={isModalOpen}
        onCancel={handleCancel}
        footer={null}
        closeIcon={null}
      >
        <div className="d-flex flex-column justify-content-center align-items-center">
          <QRCode value={currentUrl} />
          <div className="input-group mt-3">
            <input
              id="link"
              type="text"
              className="form-control"
              readOnly
              value={currentUrl}
              onClick={handleCopyToClipboard}
            />
            <div className="input-group-append" onClick={handleCopyToClipboard}>
              <span htmlFor="link" className="input-group-text">
                <FaCopy />
                {copied ? "Copied!" : "Copy"}
              </span>
            </div>
          </div>
        </div>
      </Modal>
    </>
  );
};

export default More;

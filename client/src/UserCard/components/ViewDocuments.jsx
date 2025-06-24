import React, { useState } from "react";
import { Button, Modal } from "antd";
import {
  DownloadOutlined,
  DeleteOutlined,
  FolderOutlined,
  LeftOutlined,
  EyeOutlined,
} from "@ant-design/icons"; // Import the DownloadOutlined and DeleteOutlined icons
import styled from "styled-components";
import axios from "axios";
import { toast } from "react-toastify";

export const MoreButton = styled.button`
  width: 95%;
  height: 50px;
  display: flex;
  justify-content: center;
  align-items: center;
  font-weight: bolder;
  border-radius: 10px;
  gap: 5px;
  margin-top: 10px;
  margin-bottom: 10px;
  border: none;
  transition: all 0.5s ease-in-out;
  &:hover {
    background: #c4bdbd;
  }
`;
const FormContainer = styled.form`
  margin-left: auto;
  margin-right: auto;
  max-width: 300px;
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 20px;
  border: 1px solid #ccc;
  border-radius: 10px;
  background-color: #f9f9f9;
`;

const StyledInput = styled.input`
  width: 100%;
  margin-bottom: 10px;
  padding: 10px;
  border: 1px solid #ccc;
  border-radius: 5px;
`;

const StyledButton = styled(Button)`
  background-color: black;
  width: 100%;
  margin-top: 10px;
`;

const FullHeightModal = styled(Modal)`
  .ant-modal-content {
    height: 100vh;
    width: 100vw;
    top: 0;
    left: 0;
    position: fixed;
  }
`;

const ViewDocuments = ({ cardInfo }) => {
  const [visible, setVisible] = useState(false);
  const [documents, setDocuments] = useState(null);
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [currentFolder, setCurrentFolder] = useState(null);

  const showModal = () => {
    setVisible(true);
  };

  const handleCancel = () => {
    setDocuments(null);
    setVisible(false);
  };

  const renderPreview = (url, type) => {
    if (type && type.startsWith("image")) {
      return (
        <img
          src={url}
          alt="Preview"
          style={{ width: "100%", aspectRatio: 1, objectFit: "cover" }}
        />
      );
    } else if (type === "application/pdf") {
      return (
        <iframe
          title="Document Preview"
          src={url}
          style={{ width: "100%", height: 400, border: "none" }}
        />
      );
    } else {
      return <div>No preview available</div>;
    }
  };

  const handleSubmitPassword = async (e) => {
    setLoading(true);
    e.preventDefault();
    try {
      const response = await axios.post(`/api/v1/documents/get-documents`, {
        user: cardInfo.user,
        password,
      });

      if (response.data.success) {
        setDocuments(response.data.documents);
      }
    } catch (error) {
      setDocuments(null);
      toast.error(error?.response?.data?.message);
    }
    setLoading(false);
  };

  const handleOpenFolder = (folder) => {
    setCurrentFolder(folder);
  };

  const renderDocuments = () => {
    if (!currentFolder) {
      return null; // Don't render any images if no folder is selected
    }

    const folderDocuments = documents.filter(
      (document) => document.folder === currentFolder
    );
    return folderDocuments.map((document) => (
      <div
        key={document._id}
        style={{
          marginBottom: 16,
          display: "flex",
          flexDirection: "column",
          width: "200px",
          border: "1px solid gray",
          padding: 10,
          borderRadius: 10,
          gap: 10,
        }}
      >
        <div>{document.name}</div>
        <div>{document.type}</div>
        <img
          src={document.url}
          alt="Preview"
          style={{
            width: "100%",
            aspectRatio: 3 / 2,
            objectFit: "cover",
          }}
        />
        <div>
          <Button
            type="link"
            icon={<EyeOutlined />}
            onClick={() => window.open(document.url, "_blank")}
          />
          <Button
            type="link"
            href={document.url}
            target="_blank"
            rel="noopener noreferrer"
            icon={<DownloadOutlined />}
          />
          {/* <Button
            type="danger"
            icon={<DeleteOutlined />}
            onClick={() => handleDelete(document._id)}
            disabled={loading}
          /> */}
        </div>
      </div>
    ));
  };

  const renderFolders = () => {
    if (currentFolder) {
      return null; // Don't render any images if a folder is selected
    }
    const foldersSet = new Set(documents.map((document) => document.folder));
    const foldersArray = Array.from(foldersSet);
    return foldersArray.map((folder) => (
      <Button
        key={folder}
        icon={<FolderOutlined />}
        onClick={() => handleOpenFolder(folder)}
        style={{ marginRight: 8, marginBottom: 8 }}
      >
        {folder}
      </Button>
    ));
  };

  return (
    <>
      <MoreButton onClick={showModal}>Documents</MoreButton>
      <FullHeightModal
        title={currentFolder ? `Documents > ${currentFolder}` : "Documents"}
        open={visible}
        onCancel={handleCancel}
        footer={null}
      >
        {documents ? (
          <>
            {currentFolder ? (
              <Button
                type="primary"
                icon={<LeftOutlined />}
                onClick={() => setCurrentFolder(null)}
                style={{ marginBottom: 16, background: "black" }}
              >
                Go Back
              </Button>
            ) : (
              <Button
                type="primary"
                icon={<LeftOutlined />}
                onClick={handleCancel}
                style={{ marginBottom: 16, background: "black" }}
              >
                Go Back
              </Button>
            )}
            <div style={{ marginBottom: 16 }}>{renderFolders()}</div>
            <div
              style={{
                display: "flex",
                justifyContent: "center",
                flexWrap: "wrap",
                gap: 16,
                maxHeight: "calc(100vh - 200px)",
                overflowY: "auto",
              }}
            >
              {renderDocuments()}
            </div>
          </>
        ) : (
          <FormContainer onSubmit={handleSubmitPassword}>
            <label htmlFor="password">Enter Password:</label>
            <StyledInput
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Password"
            />
            <StyledButton type="primary" htmlType="submit" disabled={loading}>
              Submit
            </StyledButton>
          </FormContainer>
        )}
      </FullHeightModal>
    </>
  );
};

export default ViewDocuments;

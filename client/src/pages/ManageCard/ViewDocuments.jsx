import React, { useState } from "react";
import { Button, Modal } from "antd";
import {
  DownloadOutlined,
  DeleteOutlined,
  FolderOutlined,
  LeftOutlined,
  EyeOutlined,
} from "@ant-design/icons";
import axios from "axios";
import { useSelector } from "react-redux";
import { toast } from "react-toastify";
import styled from "styled-components";

const FullHeightModal = styled(Modal)`
  .ant-modal-content {
    height: 100vh;
    width: 100vw;
    top: 0;
    left: 0;
    position: fixed;
  }
`;

const ViewDocuments = ({ cardInfo, setCardInfo }) => {
  const user = useSelector((state) => state.user);
  const { documents } = cardInfo;
  const [visible, setVisible] = useState(false);
  const [loading, setLoading] = useState(false);
  const [currentFolder, setCurrentFolder] = useState(null);

  const showModal = () => {
    setVisible(true);
  };

  const handleCancel = () => {
    setVisible(false);
    setCurrentFolder(null);
  };

  const handleDelete = async (id) => {
    setLoading(true);
    try {
      const response = await axios.delete(`/api/v1/documents/${id}`, {
        headers: {
          Authorization: `${user?.token}`,
          "Content-Type": "multipart/form-data",
        },
      });

      if (response.data.success) {
        setCardInfo(response.data.cardInfo);
        toast.success("Document deleted successfully");
      } else {
        toast.error(response.data.message || "Failed to delete document");
      }
    } catch (error) {
      console.error("Error deleting document:", error);
      toast.error(
        error?.response?.data?.message || "Failed to delete document"
      );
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
            download
            rel="noopener noreferrer"
            icon={<DownloadOutlined />}
          />

          <Button
            type="danger"
            icon={<DeleteOutlined />}
            onClick={() => handleDelete(document._id)}
            disabled={loading}
          />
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
    <div>
      <Button type="primary" onClick={showModal} className="m-3">
        View Documents
      </Button>
      <FullHeightModal
        title={currentFolder ? `Documents > ${currentFolder}` : "Documents"}
        open={visible}
        onCancel={handleCancel}
        footer={null}
        width={1600}
      >
        {currentFolder ? (
          <Button
            type="primary"
            icon={<LeftOutlined />}
            onClick={() => setCurrentFolder(null)}
            style={{ marginBottom: 16 }}
          >
            Go Back
          </Button>
        ) : (
          <Button
            type="primary"
            icon={<LeftOutlined />}
            onClick={handleCancel}
            style={{ marginBottom: 16 }}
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
      </FullHeightModal>
    </div>
  );
};

export default ViewDocuments;

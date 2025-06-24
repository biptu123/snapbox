import React, { useEffect, useState } from "react";
import { Card, Upload, Button, AutoComplete } from "antd";
import { UploadOutlined } from "@ant-design/icons";
import axios from "axios";
import { useSelector } from "react-redux";
import { toast } from "react-toastify";

const { Dragger } = Upload;

const DocumentSection = ({ cardInfo, setCardInfo }) => {
  const user = useSelector((state) => state.user);
  const [fileList, setFileList] = useState([]);
  const [loading, setLoading] = useState(false);
  const [folder, setFolder] = useState("");
  const [folders, setFolders] = useState([]);

  const handleFile = (info) => {
    setFileList(info.fileList);
  };

  const handleSubmit = async (e) => {
    setLoading(true);
    e.preventDefault();
    try {
      const formData = new FormData();
      fileList.forEach((file) => {
        formData.append("documents", file.originFileObj);
      });
      formData.append("folder", folder);

      console.log(formData);

      const response = await axios.post("/api/v1/documents/upload", formData, {
        headers: {
          Authorization: `${user?.token}`,
          "Content-Type": "multipart/form-data",
        },
      });

      if (response.data.success) {
        setCardInfo(response.data.cardInfo);
        toast.success(response.data.message);
        setFileList([]);
        setFolder("");
      } else {
        toast.error(response.data.message || "Failed to upload documents.");
      }
    } catch (error) {
      console.error("Error uploading documents:", error);
      toast.error(
        error?.response?.data?.message || "Failed to upload documents."
      );
    }
    setLoading(false);
  };

  useEffect(() => {
    const uniqueFolders = new Set();
    for (let document of cardInfo?.documents) {
      if (document.folder) {
        uniqueFolders.add(document.folder);
      }
    }
    setFolders(Array.from(uniqueFolders));
  }, [cardInfo]);

  return (
    <div className="container mt-5">
      <div className="row justify-content-center">
        <div className="col-lg-6">
          <Card
            title="Upload Documents"
            className="upload-card"
            headStyle={{ backgroundColor: "#f0f2f5" }}
          >
            <AutoComplete
              style={{ width: "100%", margin: 2 }}
              value={folder}
              onSearch={(value) => setFolder(value)}
              onSelect={(value) => setFolder(value)}
              placeholder="Enter the folder name"
              options={folders.map((folder) => ({
                label: folder,
                value: folder,
              }))}
              filterOption={true}
            />
            <Dragger
              fileList={fileList}
              onChange={handleFile}
              className="drag-container"
              multiple={true}
              showUploadList={{ showRemoveIcon: true, showDownloadIcon: false }}
              accept="image/*" // Restrict to image files only
            >
              <p className="ant-upload-drag-icon">
                <UploadOutlined
                  style={{ fontSize: "48px", color: "#1890ff" }}
                />
              </p>
              <p className="ant-upload-text">
                Click or drag image files to this area to upload
              </p>
            </Dragger>
            <div className="text-center mt-3">
              <Button type="primary" onClick={handleSubmit} disabled={loading}>
                Upload
              </Button>
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default DocumentSection;

import axios from "axios";
import React, { useState } from "react";
import { useSelector } from "react-redux";
import { toast } from "react-toastify";

const ImageSection = ({ cardInfo, setCardInfo }) => {
  const user = useSelector((state) => state.user);
  const [profilePicture, setProfilePicture] = useState(null);
  const [coverPicture, setCoverPicture] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleProfilePictureChange = (e) => {
    const selectedImage = e.target.files[0];
    const reader = new FileReader();

    reader.readAsDataURL(selectedImage);
    reader.onloadend = () => {
      setProfilePicture(reader.result);
    };
  };

  const handleCoverPictureChange = (e) => {
    const selectedImage = e.target.files[0];
    const reader = new FileReader();

    reader.readAsDataURL(selectedImage);
    reader.onloadend = () => {
      setCoverPicture(reader.result);
    };
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      setLoading(true);
      const response = await axios.post(
        `/api/v1/cardinfo/upload`,
        {
          profilePicture,
          coverPicture,
        },
        {
          headers: {
            Authorization: `${user?.token}`,
          },
        }
      );
      if (response.data.success) {
        toast.success(response.data.message);
        setCardInfo(response.data.cardInfo);
      }
      setLoading(false);
    } catch (error) {
      setLoading(false);
      toast.error(error?.response?.data?.message);
    }
  };

  return (
    <div>
      <h3 className="text-secondary mt-5">Image Section</h3>
      <hr />
      <form className="d-flex flex-column jumbotron" onSubmit={handleSubmit}>
        <div className="d-flex justify-content-around flex-wrap">
          <div className="form-group">
            <label htmlFor="profilePicture">Profile Picture</label>
            <input
              type="file"
              className="form-control-file"
              id="profilePicture"
              accept="image/*"
              onChange={handleProfilePictureChange}
            />

            <img
              src={profilePicture || cardInfo.profile_img?.url}
              alt="Profile Preview"
              style={{ marginTop: "10px", maxWidth: "200px" }}
            />
          </div>
          <div className="form-group">
            <label htmlFor="coverPicture">Cover Picture</label>
            <input
              type="file"
              className="form-control-file"
              id="coverPicture"
              accept="image/*"
              onChange={handleCoverPictureChange}
            />

            <img
              src={coverPicture || cardInfo.cover_img?.url}
              alt="Cover Preview"
              style={{ marginTop: "10px", maxWidth: "200px" }}
            />
          </div>
        </div>
        <div className="form-group d-flex justify-content-center">
          <button
            className="btn btn-secondary"
            type="submit"
            disabled={loading}
          >
            Upload
          </button>
        </div>
      </form>
    </div>
  );
};

export default ImageSection;

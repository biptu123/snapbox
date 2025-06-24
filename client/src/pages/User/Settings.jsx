import axios from "axios";
import React, { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { toast } from "react-toastify";
import { setUser } from "../../slices/userSlice";

const Settings = () => {
  const user = useSelector((state) => state.user);
  const [name, setName] = useState(user.name);
  const [image, setImage] = useState(null);
  const [loading, setLoading] = useState(false);

  const dispatch = useDispatch();

  const handleProfilePictureChange = (e) => {
    const selectedImage = e.target.files[0];
    const reader = new FileReader();

    reader.readAsDataURL(selectedImage);
    reader.onloadend = () => {
      setImage(reader.result);
    };
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      setLoading(true);
      const response = await axios.put(
        `/api/v1/user`,
        {
          image,
          name,
        },
        {
          headers: {
            Authorization: `${user?.token}`,
          },
        }
      );
      if (response.data.success) {
        toast.success(response.data.message);
        dispatch(setUser(response.data.user));

        localStorage.removeItem("user");
        localStorage.setItem("user", JSON.stringify(user));
        window.location.reload();
      }
      setLoading(false);
    } catch (error) {
      setLoading(false);
      toast.error(error?.response?.data?.message);
    }
  };

  return (
    <div className="tab-pane" id="settings">
      <form className="form-horizontal  text-dark" onSubmit={handleSubmit}>
        <div className="form-group row">
          <label htmlFor="inputName" className="col-sm-2 col-form-label">
            Name
          </label>
          <div className="col-sm-10">
            <input
              type="text"
              className="form-control"
              id="inputName"
              placeholder="Name"
              value={name}
              onChange={(e) => setName(e.target.value)}
            />
          </div>
        </div>
        <div className="form-group row">
          <label htmlFor="inputExperience" className="col-sm-2 col-form-label">
            Profile photo
          </label>
          <div className="col-sm-10">
            <input
              type="file"
              className="form-control"
              id="inputExperience"
              placeholder="profile_photo"
              accept="image/*"
              onChange={handleProfilePictureChange}
            />
            <img
              src={image || user.image?.url || "../../dist/img/avatar5.png"}
              alt="Profile Preview"
              style={{ marginTop: "10px", maxWidth: "200px" }}
            />
          </div>
        </div>
        <div className="form-group row">
          <div className="offset-sm-2 col-sm-10">
            <button type="submit" className="btn btn-danger">
              Edit profile
            </button>
          </div>
        </div>
      </form>
    </div>
  );
};

export default Settings;

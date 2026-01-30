
import React, { useState } from "react";
import EntrepriseNavbar from "../../shared/EntrepriseNavbar";
import SideHeader from "../../shared/SideHeader";
import "./Settings.css";

const Settings = () => {
  const [profile, setProfile] = useState({
    companyName: "",
    email: "",
    location: "",
    description: "",
    phone: "",
    website: "",
    oldPassword: "",
    newPassword: "",
    confirmPassword: "",
  });

  const handleChange = (e) => {
    setProfile({ ...profile, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log(profile);
    alert("Profile updated (frontend only)");
  };

  return (
    <>
      <SideHeader title="Settings" navbar={<EntrepriseNavbar />} />
      <div className="settings-container container mt-4">
      <div className="settings-box p-4">

        {/* PERSONAL DETAILS */}
        <h4 className="mb-4">Company Profile :</h4>

        <div className="row">
          <div className="col-md-6 mb-3">
            <label>Company Name *</label>
            <input
              type="text"
              className="form-control"
              name="companyName"
              placeholder="Company Name"
              onChange={handleChange}
            />
          </div>

          <div className="col-md-6 mb-3">
            <label>Email *</label>
            <input
              type="email"
              className="form-control"
              name="email"
              placeholder="Email"
              onChange={handleChange}
            />
          </div>

          <div className="col-md-6 mb-3">
            <label>Location</label>
            <input
              type="text"
              className="form-control"
              name="location"
              placeholder="Location"
              onChange={handleChange}
            />
          </div>

          <div className="col-md-6 mb-3">
            <label>Upload Logo</label>
            <input type="file" className="form-control" />
          </div>

          <div className="col-12 mb-3">
            <label>Company Description</label>
            <textarea
              className="form-control"
              rows="4"
              name="description"
              placeholder="About your company..."
              onChange={handleChange}
            ></textarea>
          </div>
        </div>

        <button className="btn btn-success px-4 mb-4" onClick={handleSubmit}>Save Changes</button>

        {/* CONTACT INFO + PASSWORD */}
        <div className="row mt-4">

          {/* Contact Info */}
          <div className="col-md-6">
            <h5>Contact Info :</h5>

            <div className="mb-3">
              <label>Phone</label>
              <input
                type="text"
                className="form-control"
                name="phone"
                placeholder="Phone"
                onChange={handleChange}
              />
            </div>

            <div className="mb-3">
              <label>Website</label>
              <input
                type="text"
                className="form-control"
                name="website"
                placeholder="Website URL"
                onChange={handleChange}
              />
            </div>

            <button className="btn btn-success">Add</button>
          </div>

          {/* Change Password */}
          <div className="col-md-6">
            <h5>Change Password :</h5>

            <div className="mb-3">
              <label>Old Password</label>
              <input
                type="password"
                className="form-control"
                name="oldPassword"
                onChange={handleChange}
              />
            </div>

            <div className="mb-3">
              <label>New Password</label>
              <input
                type="password"
                className="form-control"
                name="newPassword"
                onChange={handleChange}
              />
            </div>

            <div className="mb-3">
              <label>Confirm New Password</label>
              <input
                type="password"
                className="form-control"
                name="confirmPassword"
                onChange={handleChange}
              />
            </div>

            <button className="btn btn-success">Save Password</button>
          </div>

        </div>
        </div>
      </div>
    </>
  );
};

export default Settings;

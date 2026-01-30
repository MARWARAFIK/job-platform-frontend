import React, { useEffect, useState } from "react";
import CandidatNavbar from "../../shared/CandidatNavbar";
import SideHeader from "../../shared/SideHeader";
import "./Settings.css";

const Settings = () => {
  const [form, setForm] = useState({
    name: "",
    email: "",
    job: "",
    bio: "",
    skills: "",
    dob: "",
    address: "",
    city: "",
    country: "",
    phone: "",
    image: ""
  });

  useEffect(() => {
    const saved = JSON.parse(localStorage.getItem("candidatProfile"));
    if (saved) setForm(saved);
  }, []);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    localStorage.setItem("candidatProfile", JSON.stringify(form));
    alert("Profile updated!");
  };

  return (
    <>
      <SideHeader
        title="Settings"
        navbar={<CandidatNavbar />}
      />

      <div className="publish-container">
        <div className="container">
          <div className="publish-box p-4">
            <h4>Edit Profile</h4>
            <form onSubmit={handleSubmit}>
              <div className="row">
                <div className="col-md-6">
                  <label>Name</label>
                  <input
                    type="text"
                    name="name"
                    value={form.name}
                    onChange={handleChange}
                    className="form-control"
                    required
                  />
                </div>
                <div className="col-md-6">
                  <label>Email</label>
                  <input
                    type="email"
                    name="email"
                    value={form.email}
                    onChange={handleChange}
                    className="form-control"
                    required
                  />
                </div>
              </div>

              <div className="row">
                <div className="col-md-6">
                  <label>Job Title</label>
                  <input
                    type="text"
                    name="job"
                    value={form.job}
                    onChange={handleChange}
                    className="form-control"
                  />
                </div>
                <div className="col-md-6">
                  <label>Phone</label>
                  <input
                    type="tel"
                    name="phone"
                    value={form.phone}
                    onChange={handleChange}
                    className="form-control"
                  />
                </div>
              </div>

              <label>Bio</label>
              <textarea
                name="bio"
                value={form.bio}
                onChange={handleChange}
                className="form-control"
                rows="3"
              ></textarea>

              <label>Skills (comma separated)</label>
              <input
                type="text"
                name="skills"
                value={form.skills}
                onChange={handleChange}
                className="form-control"
                placeholder="e.g. JavaScript, React, Node.js"
              />

              <div className="row">
                <div className="col-md-6">
                  <label>Date of Birth</label>
                  <input
                    type="date"
                    name="dob"
                    value={form.dob}
                    onChange={handleChange}
                    className="form-control"
                  />
                </div>
                <div className="col-md-6">
                  <label>Image URL</label>
                  <input
                    type="url"
                    name="image"
                    value={form.image}
                    onChange={handleChange}
                    className="form-control"
                    placeholder="https://..."
                  />
                </div>
              </div>

              <label>Address</label>
              <input
                type="text"
                name="address"
                value={form.address}
                onChange={handleChange}
                className="form-control"
              />

              <div className="row">
                <div className="col-md-6">
                  <label>City</label>
                  <input
                    type="text"
                    name="city"
                    value={form.city}
                    onChange={handleChange}
                    className="form-control"
                  />
                </div>
                <div className="col-md-6">
                  <label>Country</label>
                  <input
                    type="text"
                    name="country"
                    value={form.country}
                    onChange={handleChange}
                    className="form-control"
                  />
                </div>
              </div>

              <button type="submit" className="btn btn-success mt-3">
                Save Profile
              </button>
            </form>
          </div>
        </div>
      </div>
    </>
  );
};

export default Settings;


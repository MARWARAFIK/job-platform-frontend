import React, { useState } from "react";
import "./ApplyJob.css";

const ApplyJob = () => {
  const [form, setForm] = useState({
    category: "",
    name: "",
    email: "",
    phone: "",
    location: "",
    message: "",
    resume: null,
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm({ ...form, [name]: value });
  };

  const handleFile = (e) => {
    setForm({ ...form, resume: e.target.files[0] });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Form Data:", form);
    alert("Application sent successfully!");
  };

  return (
    <div className="apply-container">
      <div className="apply-box container">
        <h3 className="mb-4">Apply For This Job</h3>

        <form onSubmit={handleSubmit}>
          {/* Category */}
          <div className="mb-3">
            <label>Categories</label>
            <select
              className="form-control"
              name="category"
              onChange={handleChange}
            >
              <option>Web Designer</option>
              <option>Frontend Developer</option>
              <option>Backend Developer</option>
              <option>Full Stack Developer</option>
            </select>
          </div>

          {/* Name */}
          <div className="mb-3">
            <label>Your Name</label>
            <input
              type="text"
              className="form-control"
              name="name"
              placeholder="Harry"
              onChange={handleChange}
            />
          </div>

          {/* Email */}
          <div className="mb-3">
            <label>Email Address</label>
            <input
              type="email"
              className="form-control"
              name="email"
              placeholder="name@example.com"
              onChange={handleChange}
            />
          </div>

          {/* Phone */}
          <div className="mb-3">
            <label>Phone No.</label>
            <input
              type="text"
              className="form-control"
              name="phone"
              placeholder="+458 854-8965"
              onChange={handleChange}
            />
          </div>

          {/* Location */}
          <div className="mb-3">
            <label>Location</label>
            <select
              className="form-control"
              name="location"
              onChange={handleChange}
            >
              <option>New York</option>
              <option>London</option>
              <option>Paris</option>
              <option>Casablanca</option>
            </select>
          </div>

          {/* Cover Letter */}
          <div className="mb-3">
            <label>Coverting Letter</label>
            <textarea
              className="form-control"
              name="message"
              rows="5"
              placeholder="Message..."
              onChange={handleChange}
            ></textarea>
          </div>

          {/* Upload CV */}
          <div className="mb-3">
            <label>Upload Resume</label>
            <input
              type="file"
              className="form-control"
              onChange={handleFile}
            />
          </div>

          <button className="btn btn-success px-4">Send</button>
        </form>
      </div>
    </div>
  );
};

export default ApplyJob;

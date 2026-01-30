import { useState } from "react";
import EntrepriseNavbar from "../../shared/EntrepriseNavbar";
import SideHeader from "../../shared/SideHeader";
import "./PublierOffre.css";

export default function PublierOffre() {
  const [title, setTitle] = useState("");
  const [company, setCompany] = useState("");
  const [description, setDescription] = useState("");
  const [jobType, setJobType] = useState("");
  const [category, setCategory] = useState("");
  const [minSalary, setMinSalary] = useState("");
  const [maxSalary, setMaxSalary] = useState("");
  const [salaryType, setSalaryType] = useState("");
  const [skills, setSkills] = useState("");
  const [experience, setExperience] = useState("");
  const [qualifications, setQualifications] = useState("");
  const [industry, setIndustry] = useState("Banking");
  const [address, setAddress] = useState("");
  const [state, setState] = useState("California");
  const [country, setCountry] = useState("New York");
  const [logo, setLogo] = useState(null);

  // Convert image to base64
  const handleLogoUpload = (e) => {
    const file = e.target.files[0];
    const reader = new FileReader();
    reader.onloadend = () => {
      setLogo(reader.result);
    };
    if (file) reader.readAsDataURL(file);
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const newOffer = {
      id: Date.now(),
      title,
      company,
      description,
      jobType,
      category,
      minSalary,
      maxSalary,
      salaryType,
      skills,
      experience,
      qualifications,
      industry,
      address,
      state,
      country,
      logo,
      salary: `${minSalary}$ - ${maxSalary}$`,
      location: `${state}, ${country}`,
      rating: 4.8,
    };

    const offers = JSON.parse(localStorage.getItem("offers")) || [];
    offers.push(newOffer);
    localStorage.setItem("offers", JSON.stringify(offers));

    alert("Offer published successfully ✅");
    // Clear form
    setTitle("");
    setCompany("");
    setDescription("");
    setJobType("");
    setCategory("");
    setMinSalary("");
    setMaxSalary("");
    setSalaryType("");
    setSkills("");
    setExperience("");
    setQualifications("");
    setIndustry("Banking");
    setAddress("");
    setState("California");
    setCountry("New York");
    setLogo(null);
  };

  return (
    <>
      {/* HEADER / HERO */}
      <SideHeader
        title="Publier Offre"
        subtitle="Formulaire pour publier une nouvelle offre"
        navbar={<EntrepriseNavbar />}
      />

      {/* PAGE CONTENT */}
      <div className="page-content">
        <div className="publish-container container mt-5">
          <div className="publish-box p-4 shadow-sm">
            <h4 className="mb-4">Job Details</h4>

            <form onSubmit={handleSubmit}>
              {/* Job Title */}
              <div className="mb-3">
                <label>Job Title</label>
                <input
                  type="text"
                  className="form-control"
                  placeholder="Web Developer"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  required
                />
              </div>

              {/* Company Name */}
              <div className="mb-3">
                <label>Company Name</label>
                <input
                  type="text"
                  className="form-control"
                  placeholder="Company Name"
                  value={company}
                  onChange={(e) => setCompany(e.target.value)}
                  required
                />
              </div>

              {/* Description */}
              <div className="mb-3">
                <label>Job Description</label>
                <textarea
                  className="form-control"
                  rows="4"
                  placeholder="Write job description"
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                />
              </div>

              {/* Type & Category */}
              <div className="row">
                <div className="col-md-6 mb-3">
                  <label>Job Type</label>
                  <select
                    className="form-select"
                    value={jobType}
                    onChange={(e) => setJobType(e.target.value)}
                  >
                    <option>Remote</option>
                    <option>Full Time</option>
                    <option>Part Time</option>
                  </select>
                </div>

                <div className="col-md-6 mb-3">
                  <label>Category</label>
                  <input
                    type="text"
                    className="form-control"
                    placeholder="e.g. Web Development"
                    value={category}
                    onChange={(e) => setCategory(e.target.value)}
                  />
                </div>
              </div>

              {/* Salary */}
              <div className="row">
                <div className="col-md-4 mb-3">
                  <label>Min Salary</label>
                  <input
                    type="number"
                    className="form-control"
                    value={minSalary}
                    onChange={(e) => setMinSalary(e.target.value)}
                  />
                </div>

                <div className="col-md-4 mb-3">
                  <label>Max Salary</label>
                  <input
                    type="number"
                    className="form-control"
                    value={maxSalary}
                    onChange={(e) => setMaxSalary(e.target.value)}
                  />
                </div>

                <div className="col-md-4 mb-3">
                  <label>Salary Type</label>
                  <input
                    type="text"
                    className="form-control"
                    placeholder="e.g. Monthly"
                    value={salaryType}
                    onChange={(e) => setSalaryType(e.target.value)}
                  />
                </div>
              </div>

              {/* Skills */}
              <h5 className="mt-4">Skill & Experience</h5>

              <div className="mb-3">
                <label>Skills</label>
                <input
                  type="text"
                  className="form-control"
                  placeholder="React, Node, UI/UX"
                  value={skills}
                  onChange={(e) => setSkills(e.target.value)}
                />
              </div>

              <div className="row">
                <div className="col-md-6 mb-3">
                  <label>Experience</label>
                  <input
                    type="text"
                    className="form-control"
                    value={experience}
                    onChange={(e) => setExperience(e.target.value)}
                  />
                </div>

                <div className="col-md-6 mb-3">
                  <label>Qualifications</label>
                  <input
                    type="text"
                    className="form-control"
                    value={qualifications}
                    onChange={(e) => setQualifications(e.target.value)}
                  />
                </div>
              </div>

              <div className="mb-3">
                <label>Industry</label>
                <select
                  className="form-select"
                  value={industry}
                  onChange={(e) => setIndustry(e.target.value)}
                >
                  <option>Banking</option>
                  <option>IT</option>
                  <option>Marketing</option>
                </select>
              </div>

              {/* Logo Upload */}
              <div className="mb-3">
                <label>Company Logo</label>
                <input type="file" className="form-control" onChange={handleLogoUpload} />
                {logo && <img src={logo} alt="logo" className="logo-preview" />}
              </div>

              {/* Address */}
              <h5 className="mt-4">Address</h5>

              <div className="mb-3">
                <label>Address</label>
                <input
                  type="text"
                  className="form-control"
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                />
              </div>

              <div className="row">
                <div className="col-md-6 mb-3">
                  <label>State</label>
                  <select
                    className="form-select"
                    value={state}
                    onChange={(e) => setState(e.target.value)}
                  >
                    <option>California</option>
                    <option>Texas</option>
                  </select>
                </div>

                <div className="col-md-6 mb-3">
                  <label>Country</label>
                  <select
                    className="form-select"
                    value={country}
                    onChange={(e) => setCountry(e.target.value)}
                  >
                    <option>New York</option>
                    <option>USA</option>
                  </select>
                </div>
              </div>

              <button className="btn btn-success mt-3 px-4">Post Now</button>
            </form>
          </div>
        </div>
      </div>
    </>
  );
}

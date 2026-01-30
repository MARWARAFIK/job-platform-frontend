import { useState, useEffect } from "react";
import EntrepriseNavbar from "../../shared/EntrepriseNavbar";
import SideHeader from "../../shared/SideHeader";
import "./EntrepriseProfile.css";

export default function Profile() {
  const [profile, setProfile] = useState({
    companyName: "Google Company",
    email: "company@gmail.com",
    phone: "+212 600 000 000",
    website: "www.company.com",
    description: "We are a modern IT company",
    address: "New York, USA",
    logo: ""
  });

  useEffect(() => {
    const stored = JSON.parse(localStorage.getItem("entrepriseProfile"));
    if (stored) setProfile(stored);
  }, []);

  const handleChange = (e) => {
    setProfile({ ...profile, [e.target.name]: e.target.value });
  };

  const handleLogoUpload = (e) => {
    const file = e.target.files[0];
    const reader = new FileReader();
    reader.onloadend = () => {
      setProfile({ ...profile, logo: reader.result });
    };
    if (file) reader.readAsDataURL(file);
  };

  const handleSave = (e) => {
    e.preventDefault();
    localStorage.setItem("entrepriseProfile", JSON.stringify(profile));
    alert("Profile updated successfully ✅");
  };

  return (
    <>
      <SideHeader title="Entreprise Profile" navbar={<EntrepriseNavbar />} />

      <div className="page-content">
        <div className="container mt-5 profile-container">
          <div className="profile-box p-4 shadow-sm">

            <h4 className="mb-4">Company Information</h4>

            <form onSubmit={handleSave}>
              <div className="mb-3">
                <label>Company Name</label>
                <input className="form-control" name="companyName" value={profile.companyName} onChange={handleChange} />
              </div>

              <div className="mb-3">
                <label>Email</label>
                <input className="form-control" name="email" value={profile.email} onChange={handleChange} />
              </div>

              <div className="mb-3">
                <label>Phone</label>
                <input className="form-control" name="phone" value={profile.phone} onChange={handleChange} />
              </div>

              <div className="mb-3">
                <label>Website</label>
                <input className="form-control" name="website" value={profile.website} onChange={handleChange} />
              </div>

              <div className="mb-3">
                <label>Description</label>
                <textarea className="form-control" rows="3" name="description" value={profile.description} onChange={handleChange} />
              </div>

              <div className="mb-3">
                <label>Address</label>
                <input className="form-control" name="address" value={profile.address} onChange={handleChange} />
              </div>

              <div className="mb-3">
                <label>Company Logo</label>
                <input type="file" className="form-control" onChange={handleLogoUpload} />
                {profile.logo && <img src={profile.logo} alt="Company Logo" className="logo-preview mt-2" />}
              </div>

              <button className="btn btn-success px-4">Save Profile</button>
            </form>

          </div>
        </div>
      </div>
    </>
  );
}

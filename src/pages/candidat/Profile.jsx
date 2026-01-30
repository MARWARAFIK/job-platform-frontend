import React, { useEffect, useState } from "react";
import CandidatNavbar from "../../shared/CandidatNavbar";
import SideHeader from "../../shared/SideHeader";
import "./Profile.css";

const Profile = () => {
  const [profile, setProfile] = useState(null);

  useEffect(() => {
    const saved = JSON.parse(localStorage.getItem("candidatProfile"));
    setProfile(saved);
  }, []);

  if (!profile) return (
    <>
      <SideHeader
        title="Profile"
        subtitle="Votre profil"
        navbar={<CandidatNavbar />}
      />
      <h3 className="text-center mt-5">No Profile Data</h3>
    </>
  );

  return (
    <>
      <SideHeader
        title="Profile"
        subtitle="Votre profil"
        navbar={<CandidatNavbar />}
      />

      <div className="profile-page container mt-4">
        <div className="profile-header d-flex align-items-center">
          <img src={profile.image || "https://via.placeholder.com/120"} className="profile-avatar" />
          <div className="ms-3">
            <h3>{profile.name}</h3>
            <p>{profile.job}</p>
          </div>
        </div>

        <div className="row mt-4">
          {/* LEFT */}
          <div className="col-md-8">
            <h4>About Me</h4>
            <p>{profile.bio}</p>

            <h4>Skills</h4>
            <div className="skills-list">
              {profile.skills?.split(",").map((s, i) => (
                <span key={i} className="skill-badge">{s.trim()}</span>
              ))}
            </div>
          </div>

          {/* RIGHT BOX */}
          <div className="col-md-4">
            <div className="profile-box">
              <h5>Personal Detail</h5>
              <p>Email: {profile.email}</p>
              <p>D.O.B: {profile.dob}</p>
              <p>Address: {profile.address}</p>
              <p>City: {profile.city}</p>
              <p>Country: {profile.country}</p>
              <p>Mobile: {profile.phone}</p>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Profile;

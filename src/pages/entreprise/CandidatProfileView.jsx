import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import SideHeader from "../../shared/SideHeader";
import EntrepriseNavbar from "../../shared/EntrepriseNavbar";
import ContactModal from "../../components/ContactModal";
import "./CandidatProfile.css";
import { FaEnvelope, FaMapMarkerAlt, FaPhone, FaGlobe } from "react-icons/fa";

export default function CandidatProfileView() {
  const { id } = useParams();
  const [candidat, setCandidat] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const handleSendMessage = (message) => {
    // Get existing notifications
    const existingNotifs = JSON.parse(localStorage.getItem("candidatNotifications")) || [];

    // Create new notification
    const newNotif = {
      id: Date.now(),
      title: "Nouveau message d'une entreprise",
      message: `Message de contact: ${message}`,
      date: new Date().toLocaleDateString('fr-FR'),
      type: "contact"
    };

    // Add to notifications
    const updatedNotifs = [newNotif, ...existingNotifs];
    localStorage.setItem("candidatNotifications", JSON.stringify(updatedNotifs));

    // Show success feedback (you could add a toast notification here)
    alert("Message envoyé avec succès!");
  };

  useEffect(() => {
    // Fake data - in real app this would come from API
    const fakeCandidates = [
      {
        id: 1,
        name: "Harry Smith",
        title: "Full-stack Developer",
        email: "harry.smith@email.com",
        phone: "+1 234 567 8900",
        address: "123 Main St",
        city: "New York",
        country: "USA",
        about: "Passionate full-stack developer with 3 years of experience in React, Node.js, and modern web technologies.",
        skills: [
          { name: "React", level: 90 },
          { name: "JavaScript", level: 85 },
          { name: "Node.js", level: 80 },
        ],
        photo: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face",
      },
      {
        id: 2,
        name: "Sara Johnson",
        title: "Backend Developer",
        email: "sara.johnson@email.com",
        phone: "+44 20 7946 0958",
        address: "456 Oak Ave",
        city: "London",
        country: "UK",
        about: "Experienced backend developer specializing in Python and Django with a strong background in database design.",
        skills: [
          { name: "Python", level: 95 },
          { name: "Django", level: 90 },
          { name: "PostgreSQL", level: 85 },
        ],
        photo: "https://images.unsplash.com/photo-1494790108755-2616b612b786?w=150&h=150&fit=crop&crop=face",
      },
      {
        id: 3,
        name: "Mike Chen",
        title: "UI/UX Designer",
        email: "mike.chen@email.com",
        phone: "+1 415 555 0123",
        address: "789 Pine St",
        city: "San Francisco",
        country: "USA",
        about: "Creative UI/UX designer with a passion for user-centered design and modern design tools.",
        skills: [
          { name: "UI/UX Design", level: 90 },
          { name: "Figma", level: 85 },
          { name: "Adobe XD", level: 80 },
        ],
        photo: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face",
      }
    ];

    const found = fakeCandidates.find(c => c.id === Number(id));
    setCandidat(found);
  }, [id]);

  if (!candidat) return (
    <>
      <SideHeader
        title="Profile Candidat"
        subtitle="Détails du candidat"
        navbar={<EntrepriseNavbar />}
      />
      <h3 className="text-center mt-5">Candidat non trouvé</h3>
    </>
  );

  return (
    <>
      <SideHeader
        title="Profile Candidat"
        subtitle="Détails du candidat"
        navbar={<EntrepriseNavbar />}
      />

      <div className="container candidat-profile-container mt-4">

        {/* Header */}
        <div className="profile-header card p-4">
          <div className="d-flex align-items-center">
            <img src={candidat.photo} className="profile-avatar" />
            <div className="ms-3">
              <h3>{candidat.name}</h3>
              <p className="text-muted">{candidat.title}</p>
            </div>
          </div>
        </div>

        <div className="row mt-4">
          {/* LEFT CONTENT */}
          <div className="col-md-8">
            <div className="card p-4 mb-3">
              <h4>About Me</h4>
              <p className="text-muted">{candidat.about}</p>
            </div>

            <div className="card p-4">
              <h4>Skills</h4>
              {candidat.skills.map((s, index) => (
                <div key={index} className="mb-3">
                  <div className="d-flex justify-content-between">
                    <span>{s.name}</span>
                    <span>{s.level}%</span>
                  </div>
                  <div className="progress">
                    <div
                      className="progress-bar bg-success"
                      style={{ width: s.level + "%" }}
                    ></div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* RIGHT SIDEBAR */}
          <div className="col-md-4">
            <div className="card p-4 profile-sidebar">
              <h5>Personal Details</h5>

              <p><FaEnvelope /> {candidat.email}</p>
              <p><FaPhone /> {candidat.phone}</p>
              <p><FaMapMarkerAlt /> {candidat.address}</p>
              <p><FaGlobe /> {candidat.city}, {candidat.country}</p>

              <button
                className="btn btn-success w-100 mt-3"
                onClick={() => setIsModalOpen(true)}
              >
                Contact Candidate
              </button>
            </div>
          </div>
        </div>
      </div>

      <ContactModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        candidate={candidat}
        onSendMessage={handleSendMessage}
      />
    </>
  );
}

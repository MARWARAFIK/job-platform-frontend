import { useEffect, useState } from "react";
import EntrepriseNavbar from "../../shared/EntrepriseNavbar";
import SideHeader from "../../shared/SideHeader";
import "./CandidaturesRecues.css";
import { FaUser, FaEnvelope, FaPhone, FaFilePdf, FaTrash, FaEye } from "react-icons/fa";
import { Link } from "react-router-dom";

export default function CandidaturesRecues() {
  const [candidatures, setCandidatures] = useState([]);

  useEffect(() => {
    // Fake applications from localStorage
    const stored = JSON.parse(localStorage.getItem("applications")) || [
      {
        id: 1,
        offerTitle: "Web Designer",
        name: "Harry Smith",
        email: "harry@gmail.com",
        phone: "+212 654 789 123",
        location: "New York",
        message: "I am very interested in this job.",
        resume: "resume-harry.pdf",
        date: "2 days ago",
        status: "en attente"
      },
      {
        id: 2,
        offerTitle: "Marketing Director",
        name: "Sara Johnson",
        email: "sara@gmail.com",
        phone: "+212 600 222 111",
        location: "London",
        message: "I have 5 years experience in marketing.",
        resume: "resume-sara.pdf",
        date: "1 day ago",
        status: "en attente"
      }
    ];
    setCandidatures(stored);
  }, []);

  const handleDelete = (id) => {
    if (window.confirm("Supprimer cette candidature ?")) {
      const updated = candidatures.filter(c => c.id !== id);
      setCandidatures(updated);
      localStorage.setItem("applications", JSON.stringify(updated));
    }
  };

  const handleStatusChange = (id, newStatus) => {
    const updated = candidatures.map(c =>
      c.id === id ? { ...c, status: newStatus } : c
    );
    setCandidatures(updated);
    localStorage.setItem("applications", JSON.stringify(updated));
  };

  return (
    <>
      <SideHeader title="Candidatures Reçues" navbar={<EntrepriseNavbar />} />

      <div className="page-content">
        <div className="container mt-4">

          {candidatures.length === 0 && (
            <p className="text-center text-muted">Aucune candidature reçue.</p>
          )}

          <div className="row">
            {candidatures.map((c) => (
              <div className="col-md-6 mb-4" key={c.id}>
                <div className="candidate-card shadow-sm">

                  {/* HEADER */}
                  <div className="candidate-header">
                    <h5>{c.name}</h5>
                    <span className="job-badge">{c.offerTitle}</span>
                    <span className={`status-badge status-${c.status.replace(' ', '-')}`}>
                      {c.status}
                    </span>
                  </div>

                  {/* BODY */}
                  <div className="candidate-body">
                    <p><FaEnvelope /> {c.email}</p>
                    <p><FaPhone /> {c.phone}</p>
                    <p><FaUser /> {c.location}</p>

                    <div className="candidate-message">
                      <strong>Cover Letter:</strong>
                      <p>{c.message}</p>
                    </div>
                  </div>

                  {/* FOOTER */}
                  <div className="candidate-footer">
                    <div className="footer-buttons">
                      <select
                        className="form-select status-select"
                        value={c.status}
                        onChange={(e) => handleStatusChange(c.id, e.target.value)}
                      >
                        <option value="en attente">En attente</option>
                        <option value="accept">Accepté</option>
                        <option value="refuse">Refusé</option>
                      </select>

                      <Link to={`/entreprise/candidat/${c.id}`} className="btn btn-profile">
                        <FaEye /> Voir Profile
                      </Link>

                      <button className="btn btn-resume">
                        <FaFilePdf /> View Resume
                      </button>

                      <button
                        className="btn btn-delete"
                        onClick={() => handleDelete(c.id)}
                      >
                        <FaTrash /> Delete
                      </button>
                    </div>

                    <span className="date-text">{c.date}</span>
                  </div>

                </div>
              </div>
            ))}
          </div>

        </div>
      </div>
    </>
  );
}

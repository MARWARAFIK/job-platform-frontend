import React, { useState, useEffect } from "react";
import CandidatNavbar from "../../shared/CandidatNavbar";
import SideHeader from "./SideHeader";
import "./Candidatures.css";

const Candidatures = () => {
  const [applications, setApplications] = useState([
    {
      id: 1,
      title: "Frontend Developer",
      company: "Google",
      status: "pending",
      date: "2026-01-20",
    },
    {
      id: 2,
      title: "Backend Developer",
      company: "Microsoft",
      status: "accepted",
      date: "2026-01-15",
    },
    {
      id: 3,
      title: "UI Designer",
      company: "Amazon",
      status: "refused",
      date: "2026-01-10",
    },
  ]);

  const [filter, setFilter] = useState("all");
  const [notification, setNotification] = useState("");

  // Simulate status change notification
  useEffect(() => {
    const timer = setTimeout(() => {
      setApplications((prev) =>
        prev.map((app) =>
          app.id === 1 ? { ...app, status: "accepted" } : app
        )
      );
      setNotification("🎉 Your application for Frontend Developer was Accepted!");
    }, 5000);

    return () => clearTimeout(timer);
  }, []);

  const filteredApps =
    filter === "all"
      ? applications
      : applications.filter((app) => app.status === filter);

  const statusColor = (status) => {
    if (status === "accepted") return "accepted";
    if (status === "refused") return "refused";
    return "pending";
  };

  return (
    <>
      <SideHeader
        title="Candidatures"
        subtitle="Liste de vos candidatures"
        navbar={<CandidatNavbar />}
      />

      <div className="candidature-container">
        <div className="candidature-box p-4">
          <h3>Mes Candidatures</h3>

          {/* Notification */}
          {notification && (
            <div className="notif-box">
              {notification}
            </div>
          )}

          {/* Filter */}
          <div className="filter-buttons my-3">
            <button onClick={() => setFilter("all")} className={filter === "all" ? "active" : ""}>All</button>
            <button onClick={() => setFilter("pending")} className={filter === "pending" ? "active" : ""}>Pending</button>
            <button onClick={() => setFilter("accepted")} className={filter === "accepted" ? "active" : ""}>Accepted</button>
            <button onClick={() => setFilter("refused")} className={filter === "refused" ? "active" : ""}>Refused</button>
          </div>

          {/* Cards */}
          <div className="row">
            {filteredApps.map((app) => (
              <div key={app.id} className="col-md-4 mb-3">
                <div className="application-card">
                  <h5>{app.title}</h5>
                  <p className="company">{app.company}</p>
                  <p className="date">Applied: {app.date}</p>

                  <span className={`status ${statusColor(app.status)}`}>
                    {app.status.toUpperCase()}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </>
  );
};

export default Candidatures;

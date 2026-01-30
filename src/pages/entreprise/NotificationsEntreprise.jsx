import React, { useEffect, useState } from "react";
import "./NotificationsEntreprise.css";

export default function NotificationsEntreprise() {
  const [notifs, setNotifs] = useState([]);

  useEffect(() => {
    const data = JSON.parse(localStorage.getItem("entrepriseNotifications")) || [];
    setNotifs(data);
  }, []);

  const deleteNotif = (id) => {
    const filtered = notifs.filter((n) => n.id !== id);
    setNotifs(filtered);
    localStorage.setItem("entrepriseNotifications", JSON.stringify(filtered));
  };

  return (
    <div className="notif-container">
      <div className="container">
        <div className="notif-box p-4">

          <h4>🔔 Candidatures reçues</h4>

          {notifs.length === 0 ? (
            <p className="text-muted text-center">Aucune candidature...</p>
          ) : (
            notifs.map((n) => (
              <div key={n.id} className="notif-card p-3 mb-3">
                <h6>{n.candidat} a postulé</h6>
                <p>Email: {n.email}</p>
                <p>Offre: <b>{n.jobTitle}</b></p>
                <p className="text-muted">{n.date}</p>

                <button className="btn btn-sm btn-outline-danger"
                  onClick={() => deleteNotif(n.id)}>
                  Supprimer
                </button>
              </div>
            ))
          )}

        </div>
      </div>
    </div>
  );
}

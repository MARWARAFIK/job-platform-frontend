import React, { useEffect, useState } from "react";
import "./NotificationsCandidat.css";

export default function NotificationsCandidat() {
  const [notifs, setNotifs] = useState([]);

  useEffect(() => {
    const data = JSON.parse(localStorage.getItem("candidatNotifications")) || [];
    setNotifs(data);
  }, []);

  const deleteNotif = (id) => {
    const filtered = notifs.filter((n) => n.id !== id);
    setNotifs(filtered);
    localStorage.setItem("candidatNotifications", JSON.stringify(filtered));
  };

  return (
    <div className="notif-container">
      <div className="container">
        <div className="notif-box p-4">

          <h4>🔔 Mes Notifications</h4>

          {notifs.length === 0 ? (
            <p className="text-muted text-center">Aucune notification...</p>
          ) : (
            notifs.map((n) => (
              <div key={n.id} className="notif-card p-3 mb-3">
                <h6>{n.title}</h6>
                <p>{n.message}</p>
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

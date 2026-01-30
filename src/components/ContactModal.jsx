import React, { useState } from "react";
import "./ContactModal.css";

const ContactModal = ({ isOpen, onClose, candidate, onSendMessage }) => {
  const [message, setMessage] = useState("");

  const handleSend = () => {
    if (message.trim()) {
      onSendMessage(message);
      setMessage("");
      onClose();
    }
  };

  if (!isOpen) return null;

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <h5>Contacter {candidate?.name}</h5>
          <button className="close-btn" onClick={onClose}>×</button>
        </div>

        <div className="modal-body">
          <div className="candidate-info">
            <img src={candidate?.photo} alt={candidate?.name} className="candidate-avatar" />
            <div>
              <h6>{candidate?.name}</h6>
              <p className="text-muted">{candidate?.title}</p>
            </div>
          </div>

          <div className="form-group">
            <label htmlFor="message">Votre message</label>
            <textarea
              id="message"
              className="form-control"
              rows="4"
              placeholder="Écrivez votre message ici..."
              value={message}
              onChange={(e) => setMessage(e.target.value)}
            />
          </div>
        </div>

        <div className="modal-footer">
          <button className="btn btn-secondary" onClick={onClose}>
            Annuler
          </button>
          <button
            className="btn btn-success"
            onClick={handleSend}
            disabled={!message.trim()}
          >
            Envoyer le message
          </button>
        </div>
      </div>
    </div>
  );
};

export default ContactModal;

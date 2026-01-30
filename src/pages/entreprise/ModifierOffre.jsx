import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import EntrepriseNavbar from "../../shared/EntrepriseNavbar";
import SideHeader from "../../shared/SideHeader";
import "./PublierOffre.css";

export default function ModifierOffre() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [title, setTitle] = useState("");
  const [city, setCity] = useState("");
  const [salary, setSalary] = useState("");
  const [offer, setOffer] = useState(null);

  useEffect(() => {
    const offers = JSON.parse(localStorage.getItem("offers")) || [];
    const foundOffer = offers.find(o => o.id === parseInt(id));
    if (foundOffer) {
      setOffer(foundOffer);
      setTitle(foundOffer.title || "");
      setCity(foundOffer.city || "");
      setSalary(foundOffer.salary || "");
    }
  }, [id]);

  const handleSubmit = (e) => {
    e.preventDefault();

    const updatedOffer = {
      id: offer.id,
      title,
      city,
      salary
    };

    const offers = JSON.parse(localStorage.getItem("offers")) || [];
    const index = offers.findIndex(o => o.id === offer.id);
    if (index !== -1) {
      offers[index] = updatedOffer;
      localStorage.setItem("offers", JSON.stringify(offers));
      alert("Offre modifiée avec succès ✅");
      navigate("/entreprise/mesoffres");
    } else {
      alert("Erreur: Offre non trouvée");
    }
  };

  return (
    <>
      <SideHeader
        title="Modifier Offre"
        navbar={<EntrepriseNavbar />}
      />
      <div className="page-content">
        <div className="form-box container mt-5">
          <h3 className="page-title">Modify Job</h3>

          <form onSubmit={handleSubmit}>
            <input
              className="form-control mb-3"
              placeholder="Job Title"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
            />

            <input
              className="form-control mb-3"
              placeholder="Location"
              value={city}
              onChange={(e) => setCity(e.target.value)}
            />

            <input
              className="form-control mb-3"
              placeholder="Salary"
              value={salary}
              onChange={(e) => setSalary(e.target.value)}
            />

            <button className="btn btn-success w-100">Modify Job</button>
          </form>
        </div>
      </div>
    </>
  );
}

import { useEffect, useState } from "react";
import EntrepriseNavbar from "../../shared/EntrepriseNavbar";
import SideHeader from "../../shared/SideHeader";
import "./MesOffres.css";
import { FaMapMarkerAlt, FaDollarSign, FaEdit, FaTrash, FaSave, FaTimes, FaBuilding, FaBriefcase, FaUserGraduate } from "react-icons/fa";

export default function MesOffres() {
  const [offers, setOffers] = useState([]);
  const [editingId, setEditingId] = useState(null);
  const [editForm, setEditForm] = useState({
    title: "",
    company: "",
    description: "",
    jobType: "",
    category: "",
    minSalary: "",
    maxSalary: "",
    salaryType: "",
    skills: "",
    experience: "",
    qualifications: "",
    industry: "Banking",
    address: "",
    state: "California",
    country: "New York",
    logo: null
  });

  useEffect(() => {
    const storedOffers = JSON.parse(localStorage.getItem("offers")) || [];
    setOffers(storedOffers);
  }, []);

  const handleDelete = (id) => {
    if (window.confirm("Êtes-vous sûr de vouloir supprimer cette offre ?")) {
      const updatedOffers = offers.filter(offer => offer.id !== id);
      setOffers(updatedOffers);
      localStorage.setItem("offers", JSON.stringify(updatedOffers));
      alert("Offre supprimée avec succès ✅");
    }
  };

  const handleEdit = (offer) => {
    setEditingId(offer.id);
    setEditForm({
      title: offer.title || "",
      company: offer.company || "",
      description: offer.description || "",
      jobType: offer.jobType || "",
      category: offer.category || "",
      minSalary: offer.minSalary || "",
      maxSalary: offer.maxSalary || "",
      salaryType: offer.salaryType || "",
      skills: offer.skills || "",
      experience: offer.experience || "",
      qualifications: offer.qualifications || "",
      industry: offer.industry || "Banking",
      address: offer.address || "",
      state: offer.state || "California",
      country: offer.country || "New York",
      logo: offer.logo || null
    });
  };

  const handleSave = (id) => {
    const updatedOffers = offers.map(offer =>
      offer.id === id ? {
        ...offer,
        ...editForm,
        salary: `${editForm.minSalary}$ - ${editForm.maxSalary}$`,
        location: `${editForm.state}, ${editForm.country}`
      } : offer
    );
    setOffers(updatedOffers);
    localStorage.setItem("offers", JSON.stringify(updatedOffers));
    setEditingId(null);
    alert("Offre modifiée avec succès ✅");
  };

  const handleCancel = () => {
    setEditingId(null);
    setEditForm({
      title: "",
      company: "",
      description: "",
      jobType: "",
      category: "",
      minSalary: "",
      maxSalary: "",
      salaryType: "",
      skills: "",
      experience: "",
      qualifications: "",
      industry: "Banking",
      address: "",
      state: "California",
      country: "New York",
      logo: null
    });
  };

  const handleLogoUpload = (e) => {
    const file = e.target.files[0];
    const reader = new FileReader();
    reader.onloadend = () => {
      setEditForm({ ...editForm, logo: reader.result });
    };
    if (file) reader.readAsDataURL(file);
  };

  return (
    <>
      <SideHeader
        title="Mes Offres"
        navbar={<EntrepriseNavbar />}
      />
      <div className="page-content">
        <div className="offres-page container mt-5">
          <div className="row">
            {offers.length === 0 && <p>Aucune offre publiée pour le moment.</p>}

            {offers.map((offer) => (
              <div className="col-md-12 mb-4" key={offer.id}>
                <div className="job-card shadow-sm p-4">
                  {editingId === offer.id ? (
                    // Edit Mode
                    <div>
                      <h4 className="mb-4">Modifier l'Offre</h4>
                      <form>
                        {/* Job Title */}
                        <div className="mb-3">
                          <label>Job Title</label>
                          <input
                            type="text"
                            className="form-control"
                            value={editForm.title}
                            onChange={(e) => setEditForm({ ...editForm, title: e.target.value })}
                          />
                        </div>

                        {/* Company Name */}
                        <div className="mb-3">
                          <label>Company Name</label>
                          <input
                            type="text"
                            className="form-control"
                            value={editForm.company}
                            onChange={(e) => setEditForm({ ...editForm, company: e.target.value })}
                          />
                        </div>

                        {/* Description */}
                        <div className="mb-3">
                          <label>Job Description</label>
                          <textarea
                            className="form-control"
                            rows="3"
                            value={editForm.description}
                            onChange={(e) => setEditForm({ ...editForm, description: e.target.value })}
                          />
                        </div>

                        {/* Type & Category */}
                        <div className="row">
                          <div className="col-md-6 mb-3">
                            <label>Job Type</label>
                            <select
                              className="form-select"
                              value={editForm.jobType}
                              onChange={(e) => setEditForm({ ...editForm, jobType: e.target.value })}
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
                              value={editForm.category}
                              onChange={(e) => setEditForm({ ...editForm, category: e.target.value })}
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
                              value={editForm.minSalary}
                              onChange={(e) => setEditForm({ ...editForm, minSalary: e.target.value })}
                            />
                          </div>

                          <div className="col-md-4 mb-3">
                            <label>Max Salary</label>
                            <input
                              type="number"
                              className="form-control"
                              value={editForm.maxSalary}
                              onChange={(e) => setEditForm({ ...editForm, maxSalary: e.target.value })}
                            />
                          </div>

                          <div className="col-md-4 mb-3">
                            <label>Salary Type</label>
                            <input
                              type="text"
                              className="form-control"
                              value={editForm.salaryType}
                              onChange={(e) => setEditForm({ ...editForm, salaryType: e.target.value })}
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
                            value={editForm.skills}
                            onChange={(e) => setEditForm({ ...editForm, skills: e.target.value })}
                          />
                        </div>

                        <div className="row">
                          <div className="col-md-6 mb-3">
                            <label>Experience</label>
                            <input
                              type="text"
                              className="form-control"
                              value={editForm.experience}
                              onChange={(e) => setEditForm({ ...editForm, experience: e.target.value })}
                            />
                          </div>

                          <div className="col-md-6 mb-3">
                            <label>Qualifications</label>
                            <input
                              type="text"
                              className="form-control"
                              value={editForm.qualifications}
                              onChange={(e) => setEditForm({ ...editForm, qualifications: e.target.value })}
                            />
                          </div>
                        </div>

                        <div className="mb-3">
                          <label>Industry</label>
                          <select
                            className="form-select"
                            value={editForm.industry}
                            onChange={(e) => setEditForm({ ...editForm, industry: e.target.value })}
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
                          {editForm.logo && <img src={editForm.logo} alt="logo" className="logo-preview mt-2" style={{width: '80px', height: '80px', borderRadius: '50%'}} />}
                        </div>

                        {/* Address */}
                        <h5 className="mt-4">Address</h5>

                        <div className="mb-3">
                          <label>Address</label>
                          <input
                            type="text"
                            className="form-control"
                            value={editForm.address}
                            onChange={(e) => setEditForm({ ...editForm, address: e.target.value })}
                          />
                        </div>

                        <div className="row">
                          <div className="col-md-6 mb-3">
                            <label>State</label>
                            <select
                              className="form-select"
                              value={editForm.state}
                              onChange={(e) => setEditForm({ ...editForm, state: e.target.value })}
                            >
                              <option>California</option>
                              <option>Texas</option>
                            </select>
                          </div>

                          <div className="col-md-6 mb-3">
                            <label>Country</label>
                            <select
                              className="form-select"
                              value={editForm.country}
                              onChange={(e) => setEditForm({ ...editForm, country: e.target.value })}
                            >
                              <option>New York</option>
                              <option>USA</option>
                            </select>
                          </div>
                        </div>

                        {/* Action Buttons */}
                        <div className="mt-3">
                          <button
                            className="btn btn-success me-2"
                            onClick={() => handleSave(offer.id)}
                          >
                            <FaSave className="me-1" /> Enregistrer
                          </button>
                          <button
                            className="btn btn-secondary"
                            onClick={handleCancel}
                          >
                            <FaTimes className="me-1" /> Annuler
                          </button>
                        </div>
                      </form>
                    </div>
                  ) : (
                    // View Mode
                    <>
                      {/* HEADER */}
                      <div className="job-header d-flex align-items-center mb-3">
                        <img
                          src={offer.logo || "https://cdn-icons-png.flaticon.com/512/149/149071.png"}
                          alt="logo"
                          className="job-logo"
                        />

                        <div className="ms-3">
                          <h6 className="company-name">{offer.company}</h6>
                          <span className="job-time">Publié récemment</span>
                        </div>
                      </div>

                      {/* JOB TITLE */}
                      <h4 className="job-title">{offer.title}</h4>

                      {/* DESCRIPTION */}
                      {offer.description && (
                        <p className="job-description text-muted mb-3">{offer.description}</p>
                      )}

                      {/* JOB DETAILS */}
                      <div className="row mb-3">
                        <div className="col-md-6">
                          <div className="job-detail">
                            <FaBriefcase className="me-2" />
                            <strong>Type:</strong> {offer.jobType || 'N/A'}
                          </div>
                        </div>
                        <div className="col-md-6">
                          <div className="job-detail">
                            <FaBuilding className="me-2" />
                            <strong>Catégorie:</strong> {offer.category || 'N/A'}
                          </div>
                        </div>
                      </div>

                      {/* SALARY */}
                      <div className="job-salary mb-3">
                        <FaDollarSign /> {offer.salary || 'N/A'} {offer.salaryType && `(${offer.salaryType})`}
                      </div>

                      {/* SKILLS & EXPERIENCE */}
                      {(offer.skills || offer.experience || offer.qualifications) && (
                        <div className="mb-3">
                          <h6>Compétences & Expérience</h6>
                          {offer.skills && <div><strong>Compétences:</strong> {offer.skills}</div>}
                          {offer.experience && <div><strong>Expérience:</strong> {offer.experience}</div>}
                          {offer.qualifications && <div><strong>Qualifications:</strong> {offer.qualifications}</div>}
                        </div>
                      )}

                      {/* INDUSTRY */}
                      {offer.industry && (
                        <div className="mb-3">
                          <strong>Industrie:</strong> {offer.industry}
                        </div>
                      )}

                      {/* FOOTER */}
                      <div className="job-footer d-flex justify-content-between align-items-center mt-3">
                        <div className="job-location">
                          <FaMapMarkerAlt /> {offer.location || `${offer.state}, ${offer.country}`}
                        </div>

                        <div className="job-rating">
                          ⭐ {offer.rating || 4.8} <span className="verified">Vérifié</span>
                        </div>
                      </div>

                      {/* BUTTONS */}
                      <div className="mt-3">
                        <button
                          className="btn btn-modifier me-2"
                          onClick={() => handleEdit(offer)}
                        >
                          <FaEdit className="me-1" /> Modifier
                        </button>
                        <button
                          className="btn btn-supprimer"
                          onClick={() => handleDelete(offer.id)}
                        >
                          <FaTrash className="me-1" /> Supprimer
                        </button>
                      </div>
                    </>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </>
  );
}

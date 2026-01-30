import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import SideHeader from "../../shared/SideHeader";
import CandidatNavbar from "../../shared/CandidatNavbar";
import ApplyJob from "./ApplyJob";

export default function OffreDetails() {
  const { id } = useParams();
  const [job, setJob] = useState(null);
  const [showApplyForm, setShowApplyForm] = useState(false);

  useEffect(() => {
    let jobs = [];

    // Safe localStorage parsing
    try {
      const stored = localStorage.getItem("jobs");
      jobs = stored ? JSON.parse(stored) : [];
    } catch (err) {
      console.error("Error parsing localStorage jobs:", err);
      jobs = [];
    }

    // Default jobs if empty
    if (jobs.length === 0) {
      jobs = [
        {
          id: 1,
          title: "Développeur React Senior",
          description: "Développeur frontend expérimenté avec React, Node.js et TypeScript",
          city: "Casablanca",
          salary: "12000 MAD",
          company: "Tech Maroc",
          jobType: "Temps Plein",
          category: "Développement Web",
          skills: "React, JavaScript, Node.js, TypeScript",
          experience: "3 ans",
          qualifications: "Bac+5 en Informatique",
          industry: "IT",
          address: "123 Boulevard Hassan II",
          state: "Casablanca",
          country: "Maroc",
          logo: "https://cdn-icons-png.flaticon.com/512/149/149071.png",
          location: "Casablanca, Maroc",
          rating: 4.8
        },
        {
          id: 2,
          title: "Designer UI/UX",
          description: "Designer créatif pour applications mobiles et web",
          city: "Rabat",
          salary: "8000 MAD",
          company: "Design Studio",
          jobType: "Temps Plein",
          category: "Design",
          skills: "Figma, Adobe XD, Sketch, UI/UX",
          experience: "2 ans",
          qualifications: "Diplôme en Design",
          industry: "Design",
          address: "456 Avenue Mohammed V",
          state: "Rabat",
          country: "Maroc",
          logo: "https://cdn-icons-png.flaticon.com/512/149/149071.png",
          location: "Rabat, Maroc",
          rating: 4.6
        },
        {
          id: 3,
          title: "Data Analyst",
          description: "Analyste de données pour projets business intelligence",
          city: "Marrakech",
          salary: "10000 MAD",
          company: "Data Corp",
          jobType: "Temps Plein",
          category: "Data",
          skills: "Python, SQL, Tableau, Excel",
          experience: "2 ans",
          qualifications: "Master en Data Science",
          industry: "Finance",
          address: "789 Rue de la Kasbah",
          state: "Marrakech",
          country: "Maroc",
          logo: "https://cdn-icons-png.flaticon.com/512/149/149071.png",
          location: "Marrakech, Maroc",
          rating: 4.7
        }
      ];
    }

    const foundJob = jobs.find(j => j.id === Number(id));
    setJob(foundJob);
  }, [id]);

  // If job not found
  if (!job) {
    return <h2>❌ Job not found</h2>;
  }

  return (
    <>
      <SideHeader
        title="Détails de l'Offre"
        subtitle="Informations sur l'offre d'emploi"
        navbar={<CandidatNavbar />}
      />

      <div className="job-details container mt-4">
        <div className="details-box">
          <div className="d-flex align-items-center mb-4">
            <img src={job.logo} className="details-logo me-3" alt={job.company} />
            <div>
              <h2>{job.title}</h2>
              <p className="text-muted">{job.company}</p>
            </div>
          </div>

          <div className="row">
            <div className="col-md-8">
              <h4>Description</h4>
              <p>{job.description}</p>

              <h4>Compétences Requises</h4>
              <p>{job.skills}</p>

              <h4>Expérience Requise</h4>
              <p>{job.experience}</p>

              <h4>Qualifications</h4>
              <p>{job.qualifications}</p>
            </div>

            <div className="col-md-4">
              <div className="card p-3">
                <h5>Détails du Poste</h5>
                <p><strong>Ville:</strong> {job.city}</p>
                <p><strong>Salaire:</strong> {job.salary}</p>
                <p><strong>Type:</strong> {job.jobType}</p>
                <p><strong>Catégorie:</strong> {job.category}</p>
                <p><strong>Industrie:</strong> {job.industry}</p>
                <p><strong>Adresse:</strong> {job.address}</p>
                <p><strong>État:</strong> {job.state}</p>
                <p><strong>Pays:</strong> {job.country}</p>
                <p><strong>Note:</strong> ⭐ {job.rating}/5</p>

                <button className="btn btn-success w-100 mt-3" onClick={() => setShowApplyForm(true)}>Postuler</button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {showApplyForm && <ApplyJob />}
    </>
  );
}

import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import CandidatNavbar from "../../shared/CandidatNavbar";
import SideHeader from "./SideHeader";
import "./Offres.css";
import { FaMapMarkerAlt, FaDollarSign } from "react-icons/fa";

const Offres = () => {
  const [jobs, setJobs] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    const storedJobs = JSON.parse(localStorage.getItem("offers")) || [];
    if (storedJobs.length === 0) {
      // Default jobs if none are stored
      const defaultJobs = [
        {
          id: 1,
          company: "Google",
          title: "Marketing Director",
          salary: "4000$ - 5000$",
          location: "USA",
          rating: 4.8,
          logo: "https://cdn-icons-png.flaticon.com/512/149/149071.png"
        },
        {
          id: 2,
          company: "Facebook",
          title: "Web Designer / Developer",
          salary: "4000$ - 5000$",
          location: "Australia",
          rating: 4.8,
          logo: "https://cdn-icons-png.flaticon.com/512/149/149071.png"
        },
      ];
      setJobs(defaultJobs);
    } else {
      setJobs(storedJobs);
    }
  }, []);

  return (
    <>
      <SideHeader
        title="Offres"
        subtitle="Trouvez votre emploi idéal"
        navbar={<CandidatNavbar />}
      />

      <div className="container mt-5">
        <div className="row">
          {jobs.length === 0 && <p>No jobs available...</p>}

          {jobs.map((job) => (
            <div className="col-md-6 mb-4" key={job.id}>
              <div className="job-card shadow-sm p-4">

                {/* HEADER */}
                <div className="job-header d-flex align-items-center">
                  <img
                    src={job.logo || "https://cdn-icons-png.flaticon.com/512/149/149071.png"}
                    alt="logo"
                    className="job-logo"
                  />

                  <div className="ms-3">
                    <h6 className="company-name">{job.company}</h6>
                    <span className="job-time">2 days ago</span>
                  </div>
                </div>

                {/* JOB TITLE */}
                <h4 className="job-title mt-3">{job.title}</h4>

                {/* SALARY */}
                <div className="job-salary">
                  <FaDollarSign /> {job.salary || "4000$ - 5000$"}
                </div>

                {/* FOOTER */}
                <div className="job-footer d-flex justify-content-between align-items-center mt-3">
                  <div className="job-location">
                    <FaMapMarkerAlt /> {job.location || "USA"}
                  </div>

                  <div className="job-rating">
                    ⭐ 4.8 <span className="verified">Verified</span>
                  </div>
                </div>

                {/* VOIR PLUS BUTTON */}
                <button
                  className="btn btn-primary mt-3"
                  onClick={() => navigate(`/candidat/offres/${job.id}`)}
                >
                  Voir plus
                </button>

              </div>
            </div>
          ))}
        </div>
      </div>
    </>
  );
};

export default Offres;

import { useEffect, useState } from "react";
import Headerentreprise from "./Headerentreprise";
import TrendingServices from "../../components/TrendingServices";
import { FaUser, FaEnvelope, FaPhone, FaEye, FaComments } from "react-icons/fa";
import { Link } from "react-router-dom";
import "./Home.css";

export default function Home() {
  const [candidates, setCandidates] = useState([]);

  useEffect(() => {
    // Fake candidates data - in real app this would come from API
    const fakeCandidates = [
      {
        id: 1,
        name: "Harry Smith",
        job: "Full-stack Developer",
        avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face",
        skills: ["React", "JavaScript", "Node.js"],
        salary: "$50k - $70k",
        experience: "3 years",
        location: "New York"
      },
      {
        id: 2,
        name: "Sara Johnson",
        job: "Backend Developer",
        avatar: "https://images.unsplash.com/photo-1494790108755-2616b612b786?w=150&h=150&fit=crop&crop=face",
        skills: ["Python", "Django", "PostgreSQL"],
        salary: "$60k - $80k",
        experience: "5 years",
        location: "London"
      },
      {
        id: 3,
        name: "Mike Chen",
        job: "UI/UX Designer",
        avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face",
        skills: ["UI/UX Design", "Figma", "Adobe XD"],
        salary: "$45k - $65k",
        experience: "4 years",
        location: "San Francisco"
      }
    ];
    setCandidates(fakeCandidates);
  }, []);

  return (
    <>
      <Headerentreprise />
      <div className="candidat-container">
        <div className="container">
          <div className="row">
            {candidates.map((candidate) => (
              <div className="col-md-4 mb-4" key={candidate.id}>
                <div className="candidat-card">
                  <div className="corner-star">★ Top</div>

                  <img src={candidate.avatar} alt={candidate.name} className="candidat-avatar" />

                  <h5>{candidate.name}</h5>
                  <p className="job">{candidate.job}</p>

                  <div className="skills">
                    {candidate.skills.map((skill, index) => (
                      <span key={index}>{skill}</span>
                    ))}
                  </div>

                  <div className="info">
                    <div>
                      <small>Salary</small>
                      <p>{candidate.salary}</p>
                    </div>
                    <div>
                      <small>Experience</small>
                      <p>{candidate.experience}</p>
                    </div>
                  </div>

                  <div className="actions">
                    <Link to={`/entreprise/candidat/${candidate.id}`} className="btn-profile">
                      <FaEye /> Voir Profile
                    </Link>
                    <button className="btn-chat">
                      <FaComments />
                    </button>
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

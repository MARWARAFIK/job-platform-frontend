import CandidatNavbar from "../../shared/CandidatNavbar";
import "./SideHeader.css";

export default function SideHeader({ title, subtitle }) {
  return (
    <section className="jobstack-hero">
      <CandidatNavbar />
      <div className="jobstack-overlay"></div>
      <div className="jobstack-content">
        <h1>{title}</h1>
        {subtitle && <p>{subtitle}</p>}
      </div>
    </section>
  );
}

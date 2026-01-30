import CandidatNavbar from "../../shared/CandidatNavbar";
import "../../shared/SideHeader.css";

export default function OffresHeader({ title, subtitle }) {
  return (
    <section className="side-header">
      <CandidatNavbar />
      <div className="side-header-overlay">
        <h1>{title}</h1>
        {subtitle && <p>{subtitle}</p>}
      </div>
    </section>
  );
}

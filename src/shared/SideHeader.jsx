import "./SideHeader.css";

export default function SideHeader({ title, subtitle, navbar }) {
  return (
    <section className="jobstack-hero">
      {navbar}
      <div className="jobstack-overlay" />

      <div className="jobstack-content">
        <h1>{title}</h1>
        <p>{subtitle}</p>
      </div>

      {/* wave bottom */}
      <svg
        className="jobstack-wave"
        viewBox="0 0 1440 90"
        preserveAspectRatio="none"
      >
        <path
          fill="#ffffff"
          d="M0,50 C240,80 480,0 720,20 960,40 1200,60 1440,30 L1440,90 L0,90 Z"
        />
      </svg>
    </section>
  );
}

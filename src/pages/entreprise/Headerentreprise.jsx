import EntrepriseNavbar from "../../shared/EntrepriseNavbar";

export default function Headerentreprise() {
  return (
    <header
      style={{
        minHeight: "100vh",
        backgroundImage: `
          linear-gradient(rgba(0,0,0,0.55), rgba(0,0,0,0.55)),
          url("https://images.unsplash.com/photo-1521737604893-d14cc237f11d?auto=format&fit=crop&w=1600&q=80")
        `,
        backgroundSize: "cover",
        backgroundPosition: "center",
        display: "flex",
        flexDirection: "column",
        color: "white",
        position: "relative"
      }}
    >
      <EntrepriseNavbar />
      <div style={{ flex: 1, display: "flex", alignItems: "center", justifyContent: "center" }}>
        <div style={{ textAlign: "center", maxWidth: "1100px" }}>
          <h1 style={{ fontSize: "58px", fontWeight: "800" }}>
            Find & Hire Experts <br /> for any Job
          </h1>

          <p style={{ color: "#ddd", marginBottom: "40px" }}>
            Find Jobs, Employment & Career Opportunities.
          </p>
        </div>
      </div>
    </header>
  );
}

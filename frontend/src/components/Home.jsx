import React from "react";

function Home() {
  return (
    <div className="card" style={{ maxWidth: "100%" }}>
      {/* Company Header */}
      <div style={{ textAlign: "center", paddingBottom: "40px", borderBottom: "2px solid #e5e7eb", marginBottom: "40px" }}>
        <h1 style={{ color: "#1e3a8a", fontSize: "36px", margin: "0 0 8px 0", fontWeight: "700" }}>
          Krishnamurthy Software Solutions
        </h1>
        <p style={{ color: "#6b7280", fontSize: "13px", margin: "0" }}>
          KMSS | Krishnamurthy EdTech Private Limited
        </p>
      </div>

      {/* Statistics */}
      <div style={{ marginBottom: "40px", paddingBottom: "40px", borderBottom: "2px solid #e5e7eb" }}>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(140px, 1fr))", gap: "20px" }}>
          <div style={{ textAlign: "center", padding: "20px", background: "#f9fafb", borderRadius: "8px" }}>
            <div style={{ fontSize: "36px", color: "#2563eb", fontWeight: "bold", marginBottom: "8px" }}>3+</div>
            <p style={{ color: "#6b7280", fontSize: "13px", margin: "0" }}>Years in IT</p>
          </div>
          <div style={{ textAlign: "center", padding: "20px", background: "#f9fafb", borderRadius: "8px" }}>
            <div style={{ fontSize: "36px", color: "#2563eb", fontWeight: "bold", marginBottom: "8px" }}>100+</div>
            <p style={{ color: "#6b7280", fontSize: "13px", margin: "0" }}>Employees</p>
          </div>
          <div style={{ textAlign: "center", padding: "20px", background: "#f9fafb", borderRadius: "8px" }}>
            <div style={{ fontSize: "36px", color: "#2563eb", fontWeight: "bold", marginBottom: "8px" }}>10+</div>
            <p style={{ color: "#6b7280", fontSize: "13px", margin: "0" }}>Interns</p>
          </div>
          <div style={{ textAlign: "center", padding: "20px", background: "#f9fafb", borderRadius: "8px" }}>
            <div style={{ fontSize: "36px", color: "#2563eb", fontWeight: "bold", marginBottom: "8px" }}>50+</div>
            <p style={{ color: "#6b7280", fontSize: "13px", margin: "0" }}>Projects</p>
          </div>
        </div>
      </div>

      {/* Contact Details */}
      <div style={{ background: "#e0e7ff", padding: "28px", borderRadius: "12px", textAlign: "center" }}>
        <h3 style={{ color: "#1e3a8a", fontSize: "16px", margin: "0 0 20px 0", fontWeight: "600" }}>Contact Us</h3>
        <div style={{ display: "flex", gap: "20px", justifyContent: "center", flexWrap: "wrap" }}>
          <div>
            <p style={{ color: "#6b7280", fontSize: "12px", margin: "0 0 6px 0" }}>Email</p>
            <a href="mailto:contact@kmss.com" style={{ color: "#2563eb", textDecoration: "none", fontWeight: "600", fontSize: "14px" }}>
              contact@kmss.com
            </a>
          </div>
          <div style={{ borderLeft: "1px solid #bfdbfe", paddingLeft: "20px" }}>
            <p style={{ color: "#6b7280", fontSize: "12px", margin: "0 0 6px 0" }}>Phone</p>
            <a href="tel:+919482169636" style={{ color: "#2563eb", textDecoration: "none", fontWeight: "600", fontSize: "14px" }}>
              +91 94821 69636
            </a>
          </div>
          <div style={{ borderLeft: "1px solid #bfdbfe", paddingLeft: "20px" }}>
            <p style={{ color: "#6b7280", fontSize: "12px", margin: "0 0 6px 0" }}>Address</p>
            <p style={{ color: "#2563eb", fontWeight: "600", fontSize: "14px", margin: "0" }}>Bangalore, India</p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Home;

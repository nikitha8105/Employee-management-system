import { useState } from "react";
import api from "../api";

function AddEmployee() {
  const [employeeId, setEmployeeId] = useState("");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [department, setDepartment] = useState("");
  const [photo, setPhoto] = useState(null);
  const [photoFile, setPhotoFile] = useState(null);
  const [loading, setLoading] = useState(false);
  const [successId, setSuccessId] = useState(null);

  const addEmployee = async () => {
    try {
      setLoading(true);
      const response = await api.post("/employees", {
        id: employeeId,
        name,
        email,
        department,
      });

      const newEmployeeId = response.data.id;
      setSuccessId(newEmployeeId);

      // Upload photo if selected
      if (photoFile) {
        const formData = new FormData();
        formData.append("file", photoFile);

        await api.post(`/upload/${newEmployeeId}`, formData);
      }

      alert("✓ Employee Added Successfully");

      setEmployeeId("");
      setName("");
      setEmail("");
      setDepartment("");
      setPhoto(null);
      setPhotoFile(null);
    } catch (error) {
      alert("✗ Error adding employee");
      console.log(error);
    } finally {
      setLoading(false);
    }
  };

  const handlePhotoChange = (e) => {
    const file = e.target.files[0];
    setPhotoFile(file);
    if (file) {
      setPhoto(file.name);
    }
  };

  return (
    <div className="card">
      <h2>Add Employee</h2>

      {successId && (
        <div style={{ background: "#f0fdf4", border: "2px solid #10b981", padding: "12px 16px", borderRadius: "8px", marginBottom: "20px", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <p style={{ color: "#065f46", fontWeight: "600", margin: "0", fontSize: "14px" }}>
            ✓ Employee ID: {successId}
          </p>
          <button
            onClick={() => setSuccessId(null)}
            style={{
              padding: "6px 12px",
              backgroundColor: "#10b981",
              color: "white",
              border: "none",
              borderRadius: "6px",
              cursor: "pointer",
              fontSize: "12px",
              fontWeight: "600"
            }}
          >
            Clear
          </button>
        </div>
      )}

      <div style={{ marginBottom: "20px" }}>
        <label style={{ display: "block", fontSize: "13px", fontWeight: "600", color: "#374151", marginBottom: "6px", textTransform: "uppercase", letterSpacing: "0.3px" }}>
          Employee ID
        </label>
        <input
          placeholder="Enter employee ID (e.g., EMP001)"
          value={employeeId}
          onChange={(e) => setEmployeeId(e.target.value)}
        />
      </div>

      <div style={{ marginBottom: "20px" }}>
        <label style={{ display: "block", fontSize: "13px", fontWeight: "600", color: "#374151", marginBottom: "6px", textTransform: "uppercase", letterSpacing: "0.3px" }}>
          Full Name
        </label>
        <input
          placeholder="Enter employee name"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
      </div>

      <div style={{ marginBottom: "20px" }}>
        <label style={{ display: "block", fontSize: "13px", fontWeight: "600", color: "#374151", marginBottom: "6px", textTransform: "uppercase", letterSpacing: "0.3px" }}>
          Email Address
        </label>
        <input
          type="email"
          placeholder="Enter employee email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />
      </div>

      <div style={{ marginBottom: "20px" }}>
        <label style={{ display: "block", fontSize: "13px", fontWeight: "600", color: "#374151", marginBottom: "6px", textTransform: "uppercase", letterSpacing: "0.3px" }}>
          Department
        </label>
        <input
          placeholder="Enter department"
          value={department}
          onChange={(e) => setDepartment(e.target.value)}
        />
      </div>

      <div style={{ marginBottom: "20px" }}>
        <label style={{ display: "block", fontSize: "13px", fontWeight: "600", color: "#374151", marginBottom: "6px", textTransform: "uppercase", letterSpacing: "0.3px" }}>
          Upload Photo
        </label>
        <div style={{ display: "flex", gap: "10px", alignItems: "flex-start" }}>
          <input
            type="file"
            accept="image/*"
            onChange={handlePhotoChange}
            style={{ flex: 1 }}
          />
          {photo && (
            <button
              onClick={() => {
                setPhoto(null);
                setPhotoFile(null);
              }}
              style={{ 
                padding: "10px 16px",
                backgroundColor: "#ef4444",
                color: "white",
                border: "none",
                borderRadius: "8px",
                cursor: "pointer",
                fontSize: "13px",
                fontWeight: "600"
              }}
            >
              Clear
            </button>
          )}
        </div>
        {photo && (
          <p style={{ margin: "8px 0 0 0", fontSize: "12px", color: "#10b981" }}>
            ✓ {photo}
          </p>
        )}
      </div>

      <div style={{ display: "flex", gap: "10px", marginTop: "28px" }}>
        <button 
          onClick={addEmployee}
          disabled={loading}
          style={{ 
            flex: 1,
            opacity: loading ? 0.6 : 1,
            cursor: loading ? "not-allowed" : "pointer"
          }}
        >
          {loading ? "Adding..." : "Add Employee"}
        </button>
      </div>
    </div>
  );
}

export default AddEmployee;
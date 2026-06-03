import { useEffect, useState } from "react";
import api from "../api";

function InternList() {
  const [interns, setInterns] = useState([]);
  const [loading, setLoading] = useState(true);
  const [editingId, setEditingId] = useState(null);
  const [editData, setEditData] = useState({ name: "", email: "", department: "" });

  useEffect(() => {
    fetchInterns();
  }, []);

  const fetchInterns = async () => {
    try {
      setLoading(true);
      const response = await api.get("/all-interns");
      setInterns(response.data);
    } catch (error) {
      console.log(error);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm("Are you sure you want to delete this intern?")) {
      try {
        await api.delete(`/interns/${id}`);
        setInterns(interns.filter(intern => intern.id !== id));
        alert("Intern deleted successfully");
      } catch (error) {
        alert("Error deleting intern");
        console.log(error);
      }
    }
  };

  const handleEdit = (intern) => {
    setEditingId(intern.id);
    setEditData({
      name: intern.name,
      email: intern.email,
      department: intern.department
    });
  };

  const handleSaveEdit = async (id) => {
    try {
      await api.put(`/interns/${id}`, {
        id: id,
        ...editData
      });
      setInterns(interns.map(intern => 
        intern.id === id ? { ...intern, ...editData } : intern
      ));
      setEditingId(null);
      alert("Intern updated successfully");
    } catch (error) {
      alert("Error updating intern");
      console.log(error);
    }
  };

  return (
    <div className="card">
      <h2>Intern List</h2>

      {loading ? (
        <div style={{ textAlign: "center", padding: "40px", color: "#6b7280" }}>
          <p>Loading interns...</p>
        </div>
      ) : interns.length === 0 ? (
        <div style={{ textAlign: "center", padding: "40px", color: "#6b7280" }}>
          <p>No Interns Found</p>
        </div>
      ) : (
        <div style={{ overflowX: "auto" }}>
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(2, 1fr)",
              gap: "16px",
              minWidth: "100%",
            }}
          >
            {interns.map((intern, index) => (
              <div
                key={intern.id}
                style={{
                  padding: "16px",
                  borderRight: index % 2 === 0 ? "1px solid #e5e7eb" : "none",
                  borderBottom: "1px solid #e5e7eb",
                  background: index % 2 === 0 ? "#f9fafb" : "white",
                }}
              >
                {editingId === intern.id ? (
                  <div>
                    <div style={{ marginBottom: "12px" }}>
                      <label style={{ display: "block", fontSize: "12px", fontWeight: "600", marginBottom: "4px", color: "#374151" }}>Name</label>
                      <input
                        type="text"
                        value={editData.name}
                        onChange={(e) => setEditData({ ...editData, name: e.target.value })}
                        style={{ width: "100%", padding: "8px", borderRadius: "6px", border: "1px solid #d1d5db", fontSize: "13px" }}
                      />
                    </div>
                    <div style={{ marginBottom: "12px" }}>
                      <label style={{ display: "block", fontSize: "12px", fontWeight: "600", marginBottom: "4px", color: "#374151" }}>Email</label>
                      <input
                        type="email"
                        value={editData.email}
                        onChange={(e) => setEditData({ ...editData, email: e.target.value })}
                        style={{ width: "100%", padding: "8px", borderRadius: "6px", border: "1px solid #d1d5db", fontSize: "13px" }}
                      />
                    </div>
                    <div style={{ marginBottom: "12px" }}>
                      <label style={{ display: "block", fontSize: "12px", fontWeight: "600", marginBottom: "4px", color: "#374151" }}>Department</label>
                      <input
                        type="text"
                        value={editData.department}
                        onChange={(e) => setEditData({ ...editData, department: e.target.value })}
                        style={{ width: "100%", padding: "8px", borderRadius: "6px", border: "1px solid #d1d5db", fontSize: "13px" }}
                      />
                    </div>
                    <div style={{ display: "flex", gap: "8px" }}>
                      <button
                        onClick={() => handleSaveEdit(intern.id)}
                        style={{
                          flex: 1,
                          padding: "8px",
                          backgroundColor: "#10b981",
                          color: "white",
                          border: "none",
                          borderRadius: "6px",
                          cursor: "pointer",
                          fontSize: "12px",
                          fontWeight: "600"
                        }}
                      >
                        Save
                      </button>
                      <button
                        onClick={() => setEditingId(null)}
                        style={{
                          flex: 1,
                          padding: "8px",
                          backgroundColor: "#ef4444",
                          color: "white",
                          border: "none",
                          borderRadius: "6px",
                          cursor: "pointer",
                          fontSize: "12px",
                          fontWeight: "600"
                        }}
                      >
                        Cancel
                      </button>
                    </div>
                  </div>
                ) : (
                  <>
                    <p style={{ margin: "0 0 8px 0", fontSize: "12px", color: "#6b7280" }}>
                      Intern ID: {intern.id}
                    </p>
                    <p style={{ margin: "0 0 8px 0", fontWeight: "600", color: "#1e3a8a", fontSize: "16px" }}>
                      {intern.name}
                    </p>
                    <p style={{ margin: "0 0 6px 0", fontSize: "13px", color: "#4b5563" }}>
                      📧 {intern.email}
                    </p>
                    <p style={{ margin: "0 0 12px 0", fontSize: "13px", color: "#4b5563" }}>
                      🏢 {intern.department}
                    </p>
                    {intern.photo && (
                      <img
                        src={`data:image/jpeg;base64,${intern.photo}`}
                        alt="Intern"
                        style={{
                          width: "80px",
                          height: "80px",
                          objectFit: "cover",
                          borderRadius: "8px",
                          border: "2px solid #e5e7eb",
                          marginBottom: "12px",
                          display: "block"
                        }}
                      />
                    )}
                    <div style={{ display: "flex", gap: "8px" }}>
                      <button
                        onClick={() => handleEdit(intern)}
                        style={{
                          flex: 1,
                          padding: "8px 12px",
                          backgroundColor: "#3b82f6",
                          color: "white",
                          border: "none",
                          borderRadius: "6px",
                          cursor: "pointer",
                          fontSize: "12px",
                          fontWeight: "600"
                        }}
                      >
                        Edit
                      </button>
                      <button
                        onClick={() => handleDelete(intern.id)}
                        style={{
                          flex: 1,
                          padding: "8px 12px",
                          backgroundColor: "#ef4444",
                          color: "white",
                          border: "none",
                          borderRadius: "6px",
                          cursor: "pointer",
                          fontSize: "12px",
                          fontWeight: "600"
                        }}
                      >
                        Delete
                      </button>
                    </div>
                  </>
                )}
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

export default InternList;

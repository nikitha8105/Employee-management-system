import { useState } from "react";
import api from "../api";

function SearchEmployee() {
  const [department, setDepartment] = useState("");
  const [employees, setEmployees] = useState([]);
  const [searched, setSearched] = useState(false);

  const searchEmployee = async () => {
    try {
      const response = await api.get(
        `/employees?department=${department}`
      );
      setEmployees(response.data);
      setSearched(true);
    } catch (error) {
      console.log(error);
      setSearched(true);
    }
  };

  return (
    <div className="card">
      <h2>Search Employee</h2>

      <div style={{ display: "flex", gap: "10px", marginBottom: "20px" }}>
        <input
          placeholder="Enter Department Name"
          value={department}
          onChange={(e) => setDepartment(e.target.value)}
          style={{ flex: 1 }}
        />
        <button onClick={searchEmployee}>
          Search
        </button>
      </div>

      {searched && (
        <div>
          {employees.length === 0 ? (
            <div style={{ textAlign: "center", padding: "30px", color: "#6b7280" }}>
              <p>No employees found in this department.</p>
            </div>
          ) : (
            <div style={{ marginTop: "20px" }}>
              <h3 style={{ color: "#1e3a8a", marginBottom: "16px", fontSize: "16px" }}>
                Found {employees.length} employee(s)
              </h3>
              {employees.map((emp) => (
                <div
                  key={emp.id}
                  className="search-result"
                  style={{ marginBottom: "12px" }}
                >
                  <p style={{ margin: "0 0 8px 0", fontWeight: "600", color: "#1e3a8a" }}>
                    {emp.name}
                  </p>
                  <p style={{ margin: "0 0 4px 0", fontSize: "13px", color: "#6b7280" }}>
                    Email: {emp.email}
                  </p>
                  <p style={{ margin: "0", fontSize: "13px", color: "#6b7280" }}>
                    Department: {emp.department}
                  </p>
                </div>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
}

export default SearchEmployee;
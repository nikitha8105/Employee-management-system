import { useState } from "react";
import api from "../api";

function SearchIntern() {
  const [department, setDepartment] = useState("");
  const [interns, setInterns] = useState([]);
  const [searched, setSearched] = useState(false);

  const searchIntern = async () => {
    try {
      const response = await api.get(
        `/interns?department=${department}`
      );
      setInterns(response.data);
      setSearched(true);
    } catch (error) {
      console.log(error);
      setSearched(true);
    }
  };

  return (
    <div className="card">
      <h2>Search Intern</h2>

      <div style={{ display: "flex", gap: "10px", marginBottom: "20px" }}>
        <input
          placeholder="Enter Department Name"
          value={department}
          onChange={(e) => setDepartment(e.target.value)}
          style={{ flex: 1 }}
        />
        <button onClick={searchIntern}>
          Search
        </button>
      </div>

      {searched && (
        <div>
          {interns.length === 0 ? (
            <div style={{ textAlign: "center", padding: "30px", color: "#6b7280" }}>
              <p>No interns found in this department.</p>
            </div>
          ) : (
            <div style={{ marginTop: "20px" }}>
              <h3 style={{ color: "#1e3a8a", marginBottom: "16px", fontSize: "16px" }}>
                Found {interns.length} intern(s)
              </h3>
              {interns.map((intern) => (
                <div
                  key={intern.id}
                  className="search-result"
                  style={{ marginBottom: "12px" }}
                >
                  <p style={{ margin: "0 0 8px 0", fontWeight: "600", color: "#1e3a8a" }}>
                    {intern.name}
                  </p>
                  <p style={{ margin: "0 0 4px 0", fontSize: "13px", color: "#6b7280" }}>
                    Email: {intern.email}
                  </p>
                  <p style={{ margin: "0", fontSize: "13px", color: "#6b7280" }}>
                    Department: {intern.department}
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

export default SearchIntern;

import { useState } from "react";

import Home from "./components/Home";
import AddEmployee from "./components/AddEmployee";
import SearchEmployee from "./components/SearchEmployee";
import EmployeeList from "./components/EmployeeList";
import AddInterns from "./components/AddInterns";
import SearchIntern from "./components/SearchIntern";
import InternList from "./components/InternList";

function App() {
  const [page, setPage] = useState("home");

  const menuItems = [
    { id: "home", label: "Home", category: "Main" },
    { id: "list", label: "Employee List", category: "Employee" },
    { id: "add", label: "Add Employee", category: "Employee" },
    { id: "search", label: "Search Employee", category: "Employee" },
    { id: "intern-list", label: "Intern List", category: "Intern" },
    { id: "add-intern", label: "Add Intern", category: "Intern" },
    { id: "search-intern", label: "Search Intern", category: "Intern" },
  ];

  return (
    <div className="app">
      <header className="header">
        <div className="header-content">
          <div className="logo-section">
            <div className="logo">KMSS</div>
            <div className="company-info">
              <h1>Krishnamurthy Software Solutions</h1>
              <p>Employee & Intern Management System</p>
            </div>
          </div>
        </div>
      </header>

      <div className="main-container">
        <nav className="sidebar">
          <div className="nav-section">
            <button
              key="home"
              className={`nav-button ${page === "home" ? "active" : ""}`}
              onClick={() => setPage("home")}
              style={{ marginBottom: "20px" }}
            >
              🏠 Home
            </button>
          </div>

          <div className="nav-section">
            <h3>Employee Management</h3>
            {menuItems
              .filter((item) => item.category === "Employee")
              .map((item) => (
                <button
                  key={item.id}
                  className={`nav-button ${page === item.id ? "active" : ""}`}
                  onClick={() => setPage(item.id)}
                >
                  {item.label}
                </button>
              ))}
          </div>

          <div className="nav-section">
            <h3>Intern Management</h3>
            {menuItems
              .filter((item) => item.category === "Intern")
              .map((item) => (
                <button
                  key={item.id}
                  className={`nav-button ${page === item.id ? "active" : ""}`}
                  onClick={() => setPage(item.id)}
                >
                  {item.label}
                </button>
              ))}
          </div>
        </nav>

        <div className="content">
          {page === "home" && <Home />}
          {page === "add" && <AddEmployee />}
          {page === "search" && <SearchEmployee />}
          {page === "list" && <EmployeeList />}
          {page === "add-intern" && <AddInterns />}
          {page === "search-intern" && <SearchIntern />}
          {page === "intern-list" && <InternList />}
        </div>
      </div>

      <footer className="footer">
        <p>&copy; 2026 Krishnamurthy Software Solutions. All rights reserved.</p>
      </footer>
    </div>
  );
}

export default App;

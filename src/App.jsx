// src/App.jsx
import { useState } from "react";
import Quiz from "./Quiz";
import AdminDashboard from "./AdminDashboard";
import "./App.css";

function App() {
  const [view, setView] = useState("quiz");
  const [adminUnlocked, setAdminUnlocked] = useState(false);

  function handleAdminAccess() {
    const password = prompt("Enter admin password:");
    if (password === "admin2025") {
      setAdminUnlocked(true);
      setView("admin");
    } else {
      alert("Wrong password!");
    }
  }

  return (
    <div className="app">
      <nav className="navbar">
        <div className="nav-content">
          <h2 className="nav-title">MBTI Quiz Platform</h2>
          <div className="nav-buttons">
            <button
              className={view === "quiz" ? "nav-btn active" : "nav-btn"}
              onClick={() => setView("quiz")}
            >
              📝 Quiz
            </button>
            <button
              className={view === "admin" ? "nav-btn active" : "nav-btn"}
              onClick={() => {
                if (!adminUnlocked) {
                  handleAdminAccess();
                } else {
                  setView("admin");
                }
              }}
            >
              🔒 Admin
            </button>
          </div>
        </div>
      </nav>

      <main className="main-content">
        {view === "quiz" ? <Quiz /> : adminUnlocked ? <AdminDashboard /> : null}
      </main>

      <footer className="footer">
        <p>MBTI Personality Quiz © 2025</p>
      </footer>
    </div>
  );
}

export default App;

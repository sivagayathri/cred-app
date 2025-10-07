import React from "react";
import { Routes, Route, Link } from "react-router-dom";
import IssueCredentialsPage from "./pages/IssueCredentialsPage";
import VerifyCredentialsPage from "./pages/VerifyCredentialsPage";
import "./App.css"; 

const App: React.FC = () => {
  return (
    <div>
      <nav className="header-nav">
        <Link to="/issue" className="nav-button">
          Issue Credentials
        </Link>
        <Link to="/verify" className="nav-button">
          Verify Credentials
        </Link>
      </nav>

      <Routes>
        <Route path="/issue" element={<IssueCredentialsPage />} />
        <Route path="/verify" element={<VerifyCredentialsPage />} />
      </Routes>
    </div>
  );
};

export default App;

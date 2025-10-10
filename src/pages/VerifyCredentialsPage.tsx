import React, { useState } from "react";
import { verifyCredential } from "../api";

const VerifyCredentialsPage: React.FC = () => {
  const [showForm, setShowForm] = useState(false);
  const [showLoader, setShowLoader] = useState(false);
  const [credentialId, setCredentialId] = useState("");
  const [result, setResult] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const handleStartValidation = () => {
    setShowLoader(true);
    setTimeout(() => {
      setShowLoader(false);
      setShowForm(true);
    }, 5000); 
  };

  const handleVerify = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setResult(null);

    try {
      const res = await verifyCredential(credentialId);
      if (res.valid) {
        setResult(`Valid credential issued by ${res.worker} at ${res.timestamp}`);
      } else {
        setResult(res.message || "Invalid credential");
      }
    } catch {
      setResult("Verification failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container">
      <h1>Verify Credentials</h1>

      {!showForm && !showLoader && (
        <div>
          <p>Nice, please validate your credential here</p>
          <button onClick={handleStartValidation}>Validate</button>
        </div>
      )}

      {showLoader && <div className="spinner"></div>}

      {showForm && (
        <form onSubmit={handleVerify}>
          <label>Credential ID:</label>
          <input
            type="text"
            name="credentialid"
            value={credentialId}
            onChange={(e) => setCredentialId(e.target.value)}
            required
          />

          <button type="submit" disabled={loading}>
            {loading ? "Verifying..." : "Verify"}
          </button>
        </form>
      )}

      {loading && <div className="spinner">Verifying...</div>}
      {result && !loading && <p className="message">{result}</p>}
    </div>
  );
};

export default VerifyCredentialsPage;

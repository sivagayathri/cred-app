import React, { useState } from "react";
import { verifyCredential } from "../api";

const VerifyCredentialsPage: React.FC = () => {
  const [credentialId, setCredentialId] = useState("");
  const [result, setResult] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const handleVerify = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setResult(null);

    try {
      const res = await verifyCredential(credentialId);
      if (res.valid) {
        setResult(`✅ Valid credential issued by ${res.worker} at ${res.timestamp}`);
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

      {loading && <div className="spinner"></div>}  
      {result && !loading && <p className="message">{result}</p>}
    </div>
  );
};

export default VerifyCredentialsPage;

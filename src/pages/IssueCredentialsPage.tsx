import React, { useState } from "react";
import { issueCredential } from "../api";

const IssueCredentialsPage: React.FC = () => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);
  const [credentialid, setCredentialid] = useState("");
  const [result, setResult] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setResult(null);
    setCopied(false);

    try {
      await issueCredential(name, email, credentialid);
      setResult(`Credential issued! ID: ${credentialid}`);
    } catch {
      setResult("Failed to issue credential");
    } finally {
      setLoading(false);
    }
  };

  const handleCopy = async () => {
    if (result) {
      await navigator.clipboard.writeText(credentialid);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000); 
    }
  };

  return (
    <div className="container">
      <h1>Issue Credentials</h1>
      <form onSubmit={handleSubmit}>
        <label>Name:</label>
        <input
          type="text"
          name="name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          required
        />

        <label>Email:</label>
        <input
          type="email"
          name="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />

        <label>Credential:</label>
        <input
          type="text"
          name="credentialid"
          value={credentialid}
          onChange={(e) => setCredentialid(e.target.value)}
          required
        />

        <button type="submit" disabled={loading}>
          {loading ? "Issuing..." : "Issue Credential"}
        </button>
      </form>

      {loading && <div className="spinner"></div>}

      {result && !loading && (
        <p
          className="message"
          style={{ cursor: "pointer", color: copied ? "green" : "blue" }}
          onClick={handleCopy}
        >
          {copied ? "✅ Copied to clipboard!" : result}
        </p>
      )}
    </div>
  );
};

export default IssueCredentialsPage;

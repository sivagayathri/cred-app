import React, { useState } from "react";
import { v4 as uuidv4 } from "uuid";
import { issueCredential } from "../api";

const IssueCredentialsPage: React.FC = () => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setResult(null);

    const credentialId = uuidv4();

    try {
    await issueCredential(name, email, credentialId);
      setResult(`Credential issued! ID: ${credentialId}`);
    } catch {
      setResult("Failed to issue credential");
    } finally {
      setLoading(false);
    }
  };

  return (
<div className="container">
  <h1>Issue Credentials</h1>
  <form onSubmit={handleSubmit}>
    <label>Name:</label>
    <input type="text" value={name} onChange={(e) => setName(e.target.value)} required />

    <label>Email:</label>
    <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} required />

    <button type="submit">{loading ? "Issuing..." : "Issue Credential"}</button>
  </form>
  {result && <p className="message">{result}</p>}
</div>

  );
};

export default IssueCredentialsPage;

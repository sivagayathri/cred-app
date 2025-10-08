import React, { useState } from "react";
import { issueCredential } from "../api";

const IssueCredentialsPage: React.FC = () => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);
  const [credentialid,setCredentialid] = useState("")
  const [result, setResult] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setResult(null);

    try {
    await issueCredential(name, email, credentialid);
      setResult(`Credential issued! ID: ${credentialid}`);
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
        
      <label>Credential:</label>
    <input type="credentialid" value={credentialid} onChange={(e) => setCredentialid(e.target.value)} required />

    <button type="submit">{loading ? "Issuing..." : "Issue Credential"}</button>
  </form>
  {result && <p className="message">{result}</p>}
</div>

  );
};

export default IssueCredentialsPage;

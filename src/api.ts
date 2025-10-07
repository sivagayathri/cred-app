const ISSUANCE_API = "https://issuance-service.onrender.com";
const VERIFICATION_API = "https://verification-service.onrender.com/api";

export async function issueCredential(name: string, email: string, credentialId: string) {
  const response = await fetch(`${ISSUANCE_API}/issue`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ name, email }),
  });
  return response.json();
}

export async function verifyCredential(credentialId: string) {
  const response = await fetch(`${VERIFICATION_API}/verify`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ credentialid: credentialId }),
  });
  return response.json();
}

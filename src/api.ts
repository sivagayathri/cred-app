const ISSUANCE_API = process.env.REACT_APP_ISSUANCE_API;
const VERIFICATION_API = process.env.REACT_APP_VERIFICATION_API;

export async function issueCredential(name: string, email: string, credentialid: string) {
  const response = await fetch(ISSUANCE_API!, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ name, email, credentialid }),
  });
  return response.json();
}

export async function verifyCredential(credentialId: string) {
  const response = await fetch(VERIFICATION_API!, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ credentialid: credentialId }),
  });
  return response.json();
}

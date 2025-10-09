Credential App - Frontend
-------------------------------
This is the frontend application for the Credential Issuance & Verification System. It is built with React (Create React App) and provides a simple interface for:
Issuing credentials
Verifying credentials
The app communicates with two backend microservices (Issuance and Verification), which are deployed separately.


Features
--------------------------------
Form to issue new credentials (Name, Email, Credential ID)
Form to verify credentials by Credential ID
Loading states with spinners for API calls
Click-to-copy credential IDs after issuance
Integration with backend APIs hosted on Render



Tech Stack
---------------------------------
React (Create React App)
TypeScript
CSS (basic styling + spinner)
Jest (for tests)


Project Structure
-----------------------------------
frontend/
│── src/
│   ├── api/            # API call functions
│   ├── pages/          # React pages (IssueCredentialsPage, VerifyCredentialsPage)
│   ├── App.tsx         # App entry
│   ├── index.tsx       # Main React entry point
│── .env.local          # Example environment variables
│── package.json        # Dependencies & scripts
│── README.md  


Environment Variables
------------------------------------
REACT_APP_ISSUANCE_API=https://issuance-service.onrender.com/api/issue
REACT_APP_VERIFICATION_API=https://verification-service.onrender.com/api/verify


Getting Started
-----------------------------------
git clone <your-frontend-repo-url>
npm install
npm start        
npx cypress run        #for testing(end to end)
npm run build

local:    http://localhost:3000/
prod:     https://cred-7ohghty94-sivagayathri-ks-projects.vercel.app/



Author
------------------------------------
Name: Sivagayathri k
Email: shivagayathrik2000@gmail.com





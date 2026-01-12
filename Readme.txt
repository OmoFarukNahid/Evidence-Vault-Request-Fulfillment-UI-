🚀 How to Run the Project Locally
Follow these steps to run the project on your local machine:

1. Open the project in VS Code
  Navigate to the project folder in the terminal. Example: cd "D:\Web Development\For job\job project 2\job"
2. Install dependencies
  npm install

3. Start development server
  npm run dev

4. Open in browser
  • Evidence Vault: http://localhost:5173
  • Buyer Requests: http://localhost:5173/requests





  

📁 Evidence Vault + Buyer Request UI (Phase A)
Project Overview
This project is a Phase A UI prototype for SentryLink Comply, built to demonstrate how a Factory user manages compliance evidence and fulfills buyer document requests.

The focus is on:
• UI flow
• User experience
• Mocked data
• Local state (no backend)
No real API or database is used.

🎯 What This Project Demonstrates

The application shows three main screens:
1. Evidence Vault (List)
2. Evidence Detail & Versions
3. Buyer Request To-Do
All functionality is built using mocked JSON data and local state, as required.

🧱 Tech Stack Used
• Preact (lightweight React alternative)
• Vite (fast development server)
• Tailwind CSS (styling)
• Preact Router (navigation)
• No backend (mock data only)

📂 Project Structure
src/
├── data/
│   ├── evidence.js        # Mock evidence data
│   └── requests.js        # Mock buyer request data

          
🖥 Screen Details & Functionality
🟦 Screen A — Evidence Vault (List)

This screen displays all compliance documents stored by the factory.

Features:
• Table with columns:

  • Document Name
  • Document Type
  • Status
  • Expiry Date
  • Versions count
  • Last Updated
  • Actions

• Filters:

  • Document Type
  • Status
  • Expiry (expired / expiring soon / all)
  • Search by name
• Filters persist in the URL query string
• Bulk selection using checkboxes
• “Add to Pack” button shows the number of selected documents

📌 Note:
The “Add to Pack” button is intentionally UI-only and only displays selected count, as required in Phase A.

🟦 Screen B — Evidence Detail + Versions

This screen shows detailed information for a single document.
Features:
• Document metadata and status chip
• List of document versions (v1, v2, v3):

  • Upload date
  • Uploader
  • Notes
  • File size

• Upload New Version button opens a modal
• Upload modal fields:

  • Notes (required)
  • Expiry date (optional)
  • File input (mock / fake allowed)

• New version is added using local state

🟦 Screen C — Buyer Request To-Do

This screen shows buyer document requests that need fulfillment.

Features:
• List of requests with:

  • Document type
  • Due date
  • Status

• Fulfill button opens a modal

• Modal explains two options:

  • Use existing evidence from vault
  • Create new evidence (mock)

• Mark as Fulfilled updates request status locally

📌 Note:
No real evidence linking is implemented, as mocked behavior is allowed and expected.

♻ Reusable Components

The project includes reusable UI components:
• Table – used for structured data display
• Modal – used for upload and fulfill actions
• StatusChip – visual indicator for status




🔍 How to Verify All Requirements

Evidence Vault loads with filters and bulk select

URL updates when filters change

Clicking a document opens detail screen

Upload modal adds new versions

Buyer Requests page allows fulfilling requests

All interactions work without backend

If all above work → All requirements are fulfilled

📌 Notes & Assumptions

All data is mocked using local JSON files

No backend, authentication, or API integration

UI behavior matches Phase A expectations

Focus is on clarity, usability, and scope control

✅ Conclusion

This project fulfills all requirements of:

“Evidence Vault + Request Fulfillment UI (Phase A)”

It demonstrates:

Clean UI flow

Proper state handling

Reusable components

Scoped implementation without unnecessary complexity

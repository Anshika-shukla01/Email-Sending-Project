# Email Sending Web Application (Assignment)

This is a full-stack web application built as part of an assignment.  
It allows users to register, log in, send emails using a test SMTP service, and view previously sent emails.

---

## 🚀 Features

- User registration and login
- JWT-based authentication
- Protected dashboard and routes
- Send emails using Nodemailer (Ethereal SMTP)
- View sent email history (user-specific)
- Logout functionality
- Clean and minimal UI

---

## 🛠 Tech Stack

### Frontend
- SvelteKit
- TypeScript
- Fetch API
- Basic CSS

### Backend
- Node.js
- Hono framework
- SQLite (better-sqlite3)
- JWT for authentication
- Bcrypt for password hashing
- Nodemailer for email sending

---

## 🔐 Authentication

- JWT is used for session management
- Token is stored in `localStorage`
- Protected routes require `Authorization: Bearer <token>`

---

## 📂 Project Structure

assignment/
├── backend/
│ ├── index.ts
│ ├── db.ts
│ ├── auth.ts
│ └── database.db
│
├── frontend/
│ ├── src/
│ │ ├── routes/
│ │ └── lib/api/
│
└── README.


---

## ▶️ How to Run the Project Locally

### Backend
```bash
cd backend
npm install
npm run dev

Backend will run on:
http://localhost:3000

-------------------------------------------
### Frontend
cd frontend
npm install
npm run dev

Frontend will run on:
http://localhost:5173

📧 Email Testing

Emails are sent using Ethereal

After sending an email, a preview URL is generated

Click the preview link to view the email in browser

✅ Extra Improvements Added

JWT-based authentication (not explicitly required)

User-specific email history

Protected routes (dashboard & emails page)

Clean API structure

📝 Notes

This project focuses on functionality and clarity rather than heavy UI styling, keeping the implementation easy to understand and explain.

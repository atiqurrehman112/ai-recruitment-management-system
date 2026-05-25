# AI Recruitment Management System

<div align="center">

![React](https://img.shields.io/badge/React-19-61DAFB?style=for-the-badge&logo=react&logoColor=0B1020)
![Node.js](https://img.shields.io/badge/Node.js-Backend-339933?style=for-the-badge&logo=node.js&logoColor=white)
![Express](https://img.shields.io/badge/Express.js-API-000000?style=for-the-badge&logo=express&logoColor=white)
![MongoDB](https://img.shields.io/badge/MongoDB-Database-47A248?style=for-the-badge&logo=mongodb&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind-Dark_UI-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white)
![JWT](https://img.shields.io/badge/JWT-Auth-000000?style=for-the-badge&logo=jsonwebtokens&logoColor=white)
![Groq AI](https://img.shields.io/badge/Groq_AI-CV_Review-F55036?style=for-the-badge&logo=groq&logoColor=white)

### A full-stack, AI-powered recruitment platform for modern hiring teams.

Built with a dark, professional dashboard experience, intelligent CV analysis, role-based workflows, and automated candidate communication.

</div>

---

## ✨ Overview

**AI Recruitment Management System** is a MERN stack hiring platform designed to help recruiters manage job postings, receive candidate applications, parse PDF resumes, and generate AI-assisted CV reviews using the Groq API.

The system includes a dedicated **admin workspace** for recruitment teams and a clean **candidate portal** for job discovery, application tracking, and status updates.

> Dark UI. Structured hiring workflows. AI-powered candidate review. Built for portfolio-grade presentation and real-world extensibility.

---

## 🚀 Features

- 🔐 **JWT Authentication** with secure password hashing using `bcryptjs`
- 🧑‍💼 **Admin dashboard** for hiring pipeline visibility
- 👤 **Candidate dashboard** for tracking applications and statuses
- 🧠 **AI-powered CV analysis** with Groq API
- 📄 **PDF CV upload** using `multer`
- 🔎 **CV text extraction** using `pdf-parse`
- 📊 **AI review output** with score, matched skills, missing skills, summary, and recommendation
- 🧾 **Job posting management** for admins
- ✅ **Shortlist/reject candidates** from the admin panel
- 📅 **Interview scheduling** with interview details
- 📧 **Email notifications** using Nodemailer and Gmail App Password
- 📈 **Reports & analytics** for applications, jobs, scores, and pipeline status
- 🛡️ **Role-based access control** for admin and candidate routes
- 📱 **Responsive dark-theme UI** built with React, Vite, and Tailwind CSS
- 🧩 Clean backend architecture with models, controllers, routes, middleware, services, and utilities

---

## 🧱 Tech Stack

| Layer | Technology |
| --- | --- |
| Frontend | React, Vite, Tailwind CSS, React Router |
| Backend | Node.js, Express.js |
| Database | MongoDB, Mongoose |
| Authentication | JWT, bcryptjs |
| File Upload | multer |
| CV Parsing | pdf-parse |
| AI Review | Groq API |
| Email | Nodemailer, Gmail App Password |
| Deployment | Vercel, Render/Railway, MongoDB Atlas |

---

## 📁 Folder Structure

```text
ai-recruitment-system/
├── backend/
│   ├── config/
│   ├── controllers/
│   ├── middleware/
│   ├── models/
│   ├── routes/
│   ├── scripts/
│   ├── services/
│   ├── uploads/
│   ├── utils/
│   ├── .env.example
│   ├── package.json
│   └── server.js
│
├── frontend/
│   ├── src/
│   │   ├── api/
│   │   ├── components/
│   │   ├── context/
│   │   ├── pages/
│   │   ├── App.jsx
│   │   ├── index.css
│   │   └── main.jsx
│   ├── .env.example
│   ├── package.json
│   └── vite.config.js
│
├── screenshots/
│   ├── dashboard.png
│   ├── jobs.png
│   ├── applications.png
│   ├── candidate-dashboard.png
│   └── ai-review.png
│
├── .gitignore
└── README.md
```

---

## 🖼️ Screenshots

Add screenshots from your running app to the `screenshots/` folder using these filenames.

| Admin Dashboard | Jobs |
| --- | --- |
| ![Admin Dashboard](screenshots/dashboard.png) | ![Jobs](screenshots/jobs.png) |

| Applications | Candidate Dashboard |
| --- | --- |
| ![Applications](screenshots/applications.png) | ![Candidate Dashboard](screenshots/candidate-dashboard.png) |

| AI Review |
| --- |
| ![AI Review](screenshots/ai-review.png) |

### Recommended Screenshots To Capture

1. `screenshots/dashboard.png` — admin dashboard with stats and recent applications
2. `screenshots/jobs.png` — job listing or admin job management page
3. `screenshots/applications.png` — admin applications pipeline
4. `screenshots/candidate-dashboard.png` — candidate application status dashboard
5. `screenshots/ai-review.png` — AI score, matched skills, missing skills, and recommendation section

---

## ⚙️ Installation Guide

### 1. Clone the Repository

```bash
git clone https://github.com/atiqurrehman112/ai-recruitment-management-system
cd ai-recruitment-system
```

### 2. Install Backend Dependencies

```bash
cd backend
npm install
```

### 3. Configure Backend Environment

Create a `.env` file from the example:

```bash
cp .env.example .env
```

Update the values in `backend/.env`.

### 4. Seed an Admin Account

```bash
npm run seed:admin
```

### 5. Start the Backend

```bash
npm run dev
```

The backend runs at:

```text
http://localhost:5000
```

### 6. Install Frontend Dependencies

```bash
cd ../frontend
npm install
```

### 7. Configure Frontend Environment

```bash
cp .env.example .env
```

### 8. Start the Frontend

```bash
npm run dev
```

The frontend runs at:

```text
http://localhost:5173
```

---

## 🔑 Environment Variables

### Backend `.env.example`

```env
NODE_ENV=development
PORT=5000
CLIENT_URL=http://localhost:5173
MONGO_URI=mongodb://127.0.0.1:27017/ai-recruitment-system
JWT_SECRET=replace-with-a-long-random-secret
JWT_EXPIRES_IN=7d

ADMIN_INVITE_CODE=replace-with-admin-invite-code
ADMIN_NAME=System Admin
ADMIN_EMAIL=admin@example.com
ADMIN_PASSWORD=change-this-password

GROQ_API_KEY=your-groq-api-key
GROQ_MODEL=llama-3.1-70b-versatile

EMAIL_USER=your-gmail-address@gmail.com
EMAIL_APP_PASSWORD=your-gmail-app-password
EMAIL_FROM_NAME=AI Recruitment
```

### Frontend `.env.example`

```env
VITE_API_URL=http://localhost:5000/api
```

### Environment Notes

- `MONGO_URI` must start with `mongodb://` or `mongodb+srv://`.
- `JWT_SECRET` should be a long, random value in production.
- `GROQ_API_KEY` enables AI CV review generation.
- `EMAIL_APP_PASSWORD` must be a Gmail App Password, not your regular Gmail password.
- `ADMIN_INVITE_CODE` allows admin registration through the UI.
- `ADMIN_EMAIL` and `ADMIN_PASSWORD` are used by `npm run seed:admin`.

---

## 🔌 API Overview

| Method | Endpoint | Access | Description |
| --- | --- | --- | --- |
| `POST` | `/api/auth/register` | Public | Register candidate or admin with invite code |
| `POST` | `/api/auth/login` | Public | Login and receive JWT |
| `GET` | `/api/auth/me` | Authenticated | Get current user profile |
| `GET` | `/api/jobs` | Public/Auth | List available jobs |
| `GET` | `/api/jobs/:id` | Public/Auth | Get job details |
| `POST` | `/api/jobs` | Admin | Create job post |
| `PUT` | `/api/jobs/:id` | Admin | Update job post |
| `DELETE` | `/api/jobs/:id` | Admin | Delete job with no applications |
| `POST` | `/api/applications/jobs/:jobId/apply` | Candidate | Apply to a job with PDF CV |
| `GET` | `/api/applications/me` | Candidate | View candidate applications |
| `GET` | `/api/applications` | Admin | View all applications |
| `PATCH` | `/api/applications/:id/status` | Admin | Shortlist or reject candidate |
| `PATCH` | `/api/applications/:id/interview` | Admin | Schedule interview and email candidate |
| `GET` | `/api/reports` | Admin | Generate analytics and statistics |

---

## 🧠 AI CV Review Workflow

```text
Candidate applies to a job
        ↓
Uploads PDF CV
        ↓
Backend stores file with multer
        ↓
pdf-parse extracts CV text
        ↓
Job title, description, requirements, and CV text are sent to Groq
        ↓
AI returns structured review:
  - Score
  - Matched skills
  - Missing skills
  - Summary
  - Recommendation
        ↓
Admin reviews candidate in dashboard
        ↓
Candidate is shortlisted, rejected, or scheduled for interview
```

### AI Review Output

```json
{
  "score": 86,
  "matchedSkills": ["React", "Node.js", "MongoDB"],
  "missingSkills": ["AWS", "Docker"],
  "summary": "The candidate is a strong match for the role with relevant full-stack experience.",
  "recommendation": "Shortlist"
}
```

---

## 🧪 Useful Commands

### Backend

```bash
cd backend
npm install
npm run dev
npm run seed:admin
```

### Frontend

```bash
cd frontend
npm install
npm run dev
npm run build
```

---

## 🚢 Deployment

### Frontend: Vercel

1. Push the repository to GitHub.
2. Import the `frontend` folder into Vercel.
3. Set the build command:

```bash
npm run build
```

4. Set the output directory:

```text
dist
```

5. Add environment variable:

```env
VITE_API_URL=https://your-backend-url.com/api
```

### Backend: Render or Railway

1. Create a new Node.js web service.
2. Set the root directory to `backend`.
3. Set the start command:

```bash
npm start
```

4. Add all backend environment variables from `backend/.env.example`.
5. Ensure `CLIENT_URL` points to your deployed Vercel frontend URL.

### Database: MongoDB Atlas

1. Create a MongoDB Atlas cluster.
2. Create a database user.
3. Allow access from your deployment provider.
4. Copy your Atlas connection string into:

```env
MONGO_URI=mongodb+srv://...
```

---

## 🌙 Dark UI Philosophy

The interface is designed around a focused, low-glare hiring workspace:

- High-contrast dashboards for scanning candidate status quickly
- Calm slate surfaces with teal action accents
- Dense but readable admin views for repeated recruiter workflows
- Responsive layouts for desktop and mobile review sessions

---

## 🛣️ Future Improvements

- Resume/CV preview inside admin dashboard
- CSV/PDF export for recruitment reports
- Job-specific scoring calibration
- Candidate messaging history
- Calendar integration for interview scheduling
- Multi-admin organization support
- Advanced search and filters for applications
- Audit logs for admin actions
- Cloud file storage using S3 or Cloudinary
- Test suite with Vitest, Supertest, and Playwright

---

## 👤 Author

**Your Name**

- GitHub: [@your-username](https://github.com/your-username)
- LinkedIn: [Your LinkedIn](https://linkedin.com/in/your-profile)
- Portfolio: [your-portfolio.com](https://your-portfolio.com)

---

## 📄 License

This project is licensed under the **MIT License**.

You are free to use, modify, and distribute this project with attribution.

---

<div align="center">

### ⭐ If this project helps you, consider starring the repository.

Built with MERN, Groq AI, and a recruiter-first dark dashboard experience.

</div>

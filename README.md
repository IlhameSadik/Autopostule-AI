#  AutoPostule AI

> **An AI-powered platform that automates resume analysis and helps candidates discover the best job opportunities.**

---

##  Overview

AutoPostule AI is an intelligent recruitment assistant designed to simplify the job search process.

The application analyzes a candidate's resume using AI, extracts the most relevant information, matches the profile with available job opportunities, and presents personalized recommendations through an interactive dashboard.

The project also integrates **n8n** to automate the entire recruitment workflow.

---

##  Main Features

*  Upload a PDF resume
*  AI resume analysis
*  Automatic skill extraction
*  Intelligent job matching
*  Candidate dashboard
*  Job search & filtering
*  Location detection
*  Candidate profile insights
*  Automated workflow with n8n
*  Direct application links

---

## Architecture

```text
                Resume (PDF)
                      │
                      ▼
            Next.js Frontend
                      │
                      ▼
               n8n Webhook
                      │
       ┌──────────────┴──────────────┐
       ▼                             ▼
 Resume Analysis               Job Matching
       │                             │
       └──────────────┬──────────────┘
                      ▼
               JSON Response
                      │
                      ▼
         Dashboard • Jobs • Pipeline
```

---

#  Tech Stack

### Frontend

* Next.js
* React
* TypeScript
* Tailwind CSS

### Automation

* n8n
* Webhooks

### Artificial Intelligence

* OpenAI API

### Storage

* LocalStorage (MVP)

---

#  Project Structure

```text
app/
components/
lib/
public/
types/
```

---

#  Getting Started

Clone the repository



Install dependencies

```bash
npm install
```

Create the environment file

```env
NEXT_PUBLIC_N8N_WEBHOOK_URL=YOUR_WEBHOOK_URL
```

Start the development server

```bash
npm run dev
```

---

#  Dashboard

The dashboard provides:

* Resume overview
* AI profile summary
* Technical skills
* Soft skills
* Languages
* Education
* Experience
* Job statistics
* Recommended opportunities

---

#  Job Discovery

Candidates can:

* Browse AI-matched jobs
* Search by keyword
* Filter by location
* Filter by employment type
* Access the original application page

---

#  Workflow

1. Upload a resume.
2. The resume is sent to an n8n webhook.
3. AI analyzes the document.
4. Skills and profile information are extracted.
5. Matching jobs are retrieved.
6. Results are returned as JSON.
7. The dashboard is updated automatically.

---

#  Future Improvements

* User authentication
* Resume scoring
* One-click job application
* AI-generated cover letters
* Email notifications
* PostgreSQL integration
* Docker deployment
* Analytics dashboard

---

#  Screenshots

Add screenshots of:

* Home page
* Resume upload
* Dashboard
* Job Discovery
* Application Pipeline

---

#  Author

**Ilham Sadik**

Engineering Student in Mathematical Engineering & Computer Science
AI • Full Stack Development • Workflow Automation

---

##  Support

If you found this project useful, consider giving it a ⭐ on GitHub.

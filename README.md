# Resume & Remote QA Jobs Platform

This is a simple static web platform that lets users:

- **Upload a resume file** (client-side only; nothing is uploaded to a server).
- **Find remote Quality Assurance (QA) jobs** via the [RemoteJobs.org API](https://remotejobs.org/api-access). Jobs mentioning **Israel** in their location are automatically filtered out.
- The site links to open‑source tools like **Reactive Resume** and **OpenResume** so users can optimize their resumes for applicant‑tracking systems (ATS).

## How it works

- The **Search Jobs** button makes a GET request to `https://remotejobs.org/api/v1/jobs` with a query for `quality assurance`. The response is a JSON list of jobs.
- Jobs are displayed with title, company, location and an **Apply** link. If a job location contains `Israel` (case insensitive), it is skipped.
- All functionality runs in the browser – there is no back‑end server for this demo.

## Running locally

Just open `index.html` in your browser. No build steps are required.

## Deployment

This site can be deployed as a static site on platforms like **GitHub Pages**, **Vercel**, **Netlify**, or **Render**. On Vercel, simply import the repository and set the project framework to *Other* (static files).

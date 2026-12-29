# Personal Portfolio + Coding Tracker

## 📌 Project Overview

The **Personal Portfolio + Coding Tracker** is a full-stack web application built using React, Tailwind CSS, and Node.js. It showcases personal information, technical skills, projects, and resume while providing a coding tracker to monitor DSA problem-solving progress and coding activity.

The application also integrates GitHub and LeetCode APIs to display coding profiles and activity.

## 🚀 Features

### 1. Personal Portfolio
- Professional Home section.
- About Me and Education details.
- Technical Skills showcase.
- Project Showcase.
- Resume download option.

### 2. DSA & Coding Tracker
- Add and manage coding problems.
- Track programming languages: Java, JavaScript, Python, and DSA.
- Categorize problems by topic.
- Set difficulty levels: Easy, Medium, and Hard.
- Mark problems as Solved or Not Solved.
- Track total solved and remaining problems.
- View topic-wise progress.
- Analyze difficulty-wise performance.
- Monitor daily coding activity and streaks.
- Filter problems by language, difficulty, and status.
- Store tracker data using browser localStorage.

### 3. GitHub Integration
- Display GitHub profile information.
- Show public repositories, followers, and following.
- Display latest repositories.
- Display recent coding activity.
- Provide links to GitHub repositories.

### 4. LeetCode Integration
- Display total problems solved.
- Show Easy, Medium, and Hard problem statistics.
- Display recent accepted problems.
- Provide a link to the LeetCode profile.

## 🛠️ Technologies Used

**Frontend**
- React.js
- JavaScript
- Tailwind CSS
- HTML5
- CSS3
- Vite

**Backend**
- Node.js
- Express.js
- GitHub REST API
- LeetCode GraphQL API

**Tools**
- Git and GitHub
- Browser localStorage
- Netlify
- Render

## 📂 Project Structure

```text
portfolio-tracker/
├── backend/
│   ├── node_modules/
│   ├── server.js
│   ├── package.json
│   └── package-lock.json
│
├── frontend/
│   ├── public/
│   ├── src/
│   │   ├── assets/
│   │   │   └── hero.png
│   │   ├── components/
│   │   │   ├── BackendStatus.jsx
│   │   │   ├── Footer.jsx
│   │   │   ├── GitHubStats.jsx
│   │   │   ├── LeetCodeProblems.jsx
│   │   │   ├── LeetCodeStats.jsx
│   │   │   ├── Navbar.jsx
│   │   │   └── PlatformActivity.jsx
│   │   ├── pages/
│   │   │   ├── About.jsx
│   │   │   ├── Home.jsx
│   │   │   ├── Projects.jsx
│   │   │   ├── Resume.jsx
│   │   │   ├── Skills.jsx
│   │   │   └── Tracker.jsx
│   │   ├── App.css
│   │   ├── App.jsx
│   │   ├── index.css
│   │   └── main.jsx
│   ├── index.html
│   ├── package.json
│   ├── package-lock.json
│   └── vite.config.js
│
├── .gitignore
└── README.md
```

## ⚙️ Installation and Setup

### 1. Clone the repository

```bash
git clone https://github.com/udhaya1996v/portfolio-tracker.git
```

### 2. Navigate to the project folder

```bash
cd portfolio-tracker
```

### 3. Start the backend

```bash
cd backend
npm install
npm run dev
```

The backend runs at:

```text
http://localhost:5000
```

### 4. Start the frontend

Open a new terminal from the project root:

```bash
cd frontend
npm install
npm run dev
```

The frontend runs at:

```text
http://localhost:5173
```

## 🔗 Backend API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | `/` | Backend status |
| GET | `/api/github` | GitHub profile |
| GET | `/api/github/repos` | GitHub repositories |
| GET | `/api/github/activity` | GitHub coding activity |
| GET | `/api/leetcode` | LeetCode statistics |
| GET | `/api/leetcode/recent` | Recent accepted problems |

## 📊 DSA Progress Tracking

The tracker helps users maintain consistency in coding practice by recording solved problems, monitoring daily activity, and analyzing progress through visual statistics.

Problem records are stored in browser localStorage.

## 🌐 Deployment

- **Frontend:** Netlify
- **Backend:** Render

The frontend communicates with the deployed backend using the `VITE_API_URL` environment variable.

For local development, the frontend uses `http://localhost:5000` as its backend URL by default.

## 👩‍💻 Developer

**Udhaya Vadivel**

- GitHub: https://github.com/udhaya1996v

## 🎯 Project Objective

To build a professional personal portfolio while developing a practical coding tracker that encourages consistent DSA practice and helps monitor programming progress through GitHub and LeetCode integrations.
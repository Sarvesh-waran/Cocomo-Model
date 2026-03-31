# 📐 COCOMO Software Cost Estimation System
### Full-Stack: React + Spring Boot + MySQL

---

## 🚀 QUICK START — Copy & Paste to Run

### Prerequisites (install once)
| Tool | Version | Download |
|------|---------|----------|
| Java JDK | 17+ | https://adoptium.net |
| Maven | 3.8+ | https://maven.apache.org |
| Node.js | 18+ | https://nodejs.org |
| MySQL | 8.0+ | https://dev.mysql.com/downloads/ |

---

## Step 1 — Database Setup

Open MySQL and run:
```sql
CREATE DATABASE cocomo_db;
CREATE USER 'cocomo_user'@'localhost' IDENTIFIED BY 'CocomoPass@123';
GRANT ALL PRIVILEGES ON cocomo_db.* TO 'cocomo_user'@'localhost';
FLUSH PRIVILEGES;
```

> Tables are auto-created by Spring Boot (JPA DDL auto = update)

---

## Step 2 — Backend (Spring Boot)

```bash
cd backend
mvn clean install -DskipTests
mvn spring-boot:run
```

Backend runs at: **http://localhost:8080**

---

## Step 3 — Frontend (React + Vite)

```bash
cd frontend
npm install
npm run dev
```

Frontend runs at: **http://localhost:5173**

---

## Step 4 — Open App

Navigate to **http://localhost:5173**

### Default Login Credentials
| Role | Email | Password |
|------|-------|----------|
| Admin | admin@cocomo.com | Admin@123 |
| Project Manager | manager@cocomo.com | Manager@123 |
| Developer | dev@cocomo.com | Dev@123 |

---

## Project Structure

```
cocomo-fullstack/
├── README.md
├── backend/                          # Spring Boot API
│   ├── pom.xml
│   └── src/main/
│       ├── java/com/cocomo/
│       │   ├── CocomoApplication.java
│       │   ├── config/
│       │   │   ├── SecurityConfig.java
│       │   │   └── CorsConfig.java
│       │   ├── controller/
│       │   │   ├── AuthController.java
│       │   │   ├── ProjectController.java
│       │   │   ├── ProgressController.java
│       │   │   └── ReportController.java
│       │   ├── model/
│       │   │   ├── User.java
│       │   │   ├── Project.java
│       │   │   └── Progress.java
│       │   ├── dto/
│       │   │   ├── LoginRequest.java
│       │   │   ├── LoginResponse.java
│       │   │   ├── ProjectRequest.java
│       │   │   └── ProgressRequest.java
│       │   ├── repository/
│       │   │   ├── UserRepository.java
│       │   │   ├── ProjectRepository.java
│       │   │   └── ProgressRepository.java
│       │   ├── service/
│       │   │   ├── AuthService.java
│       │   │   ├── ProjectService.java
│       │   │   ├── ProgressService.java
│       │   │   └── CocomoService.java
│       │   └── security/
│       │       ├── JwtUtil.java
│       │       └── JwtFilter.java
│       └── resources/
│           ├── application.properties
│           └── data.sql
└── frontend/                         # React + Vite
    ├── package.json
    ├── vite.config.js
    ├── index.html
    └── src/
        ├── main.jsx
        ├── App.jsx
        ├── index.css
        ├── components/
        │   ├── Navbar.jsx
        │   ├── Sidebar.jsx
        │   ├── StatCard.jsx
        │   ├── ProgressBar.jsx
        │   ├── BarChart.jsx
        │   └── Modal.jsx
        ├── pages/
        │   ├── HomePage.jsx
        │   ├── LoginPage.jsx
        │   ├── DashboardPage.jsx
        │   ├── EstimationPage.jsx
        │   ├── ProgressPage.jsx
        │   └── ReportsPage.jsx
        ├── services/
        │   └── api.js
        ├── hooks/
        │   └── useAuth.js
        └── utils/
            └── cocomo.js
```

---

## API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | /api/auth/login | Login |
| POST | /api/auth/register | Register |
| GET | /api/projects | Get all projects |
| POST | /api/projects | Create project |
| GET | /api/projects/{id} | Get project |
| PUT | /api/projects/{id} | Update project |
| DELETE | /api/projects/{id} | Delete project |
| GET | /api/progress | Get all progress |
| POST | /api/progress | Submit progress |
| GET | /api/reports/summary | Analytics summary |

---

## Tech Stack

- **Frontend**: React 18, Vite, React Router, Axios, Recharts, Tailwind CSS
- **Backend**: Spring Boot 3, Spring Security, Spring Data JPA, JWT
- **Database**: MySQL 8 (H2 for testing)
- **Build**: Maven, npm

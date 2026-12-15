# EventHub — Campus Event Management System

> ⚠️ **ACADEMIC INTEGRITY NOTICE**  
> This is a **team university project** completed for **RMIT University - COSC2299**.  
> **See [LICENSE](LICENSE) for full terms.** This code is NOT licensed for academic reuse.

---

## 🎓 Project Information

**Course:** COSC2299 - Software Engineering: Process and Tools  
**Institution:** RMIT University  
**Semester:** 2025  
**Team:** Group P03-08 (6 members)  
**Methodology:** Agile Scrum (3 Sprints)  
**Grade:** High Distinction (HD)  
**Status:** ✅ Completed and Deployed

---

## 👥 Team Members

- Lakshay Arora
- Lakshay Sachdeva
- Wong Hon Jun
- Low Wei Hong
- **Jatanjeet Singh** - *Portfolio Showcase*
- Dinesh Amarakone

---

## 👨‍💻 My Contributions (Jatanjeet Singh)

As a full-stack developer on this Scrum team, I contributed across all layers of the application:

### Backend Development
- Implemented RESTful API endpoints for event management and user authentication
- Created comprehensive input validation and error handling middleware
- Created complex and easily expandable badges feature

### Frontend Development
- Developed user dashboard with RSVP history and personalized recommendations
- Implemented calendar view and event gallery features
- Implemented Profile viewer and badges

### DevOps & Quality Assurance
- Configured CI/CD pipelines using GitHub Actions for automated testing and deployment
- Wrote JUnit 5 unit tests achieving comprehensive coverage of business logic
- Participated in code reviews and pair programming sessions

### Agile Process Participation
- Active contributor in all Scrum ceremonies (daily standups, sprint planning, retrospectives, reviews)
- Maintained GitHub Project board with detailed task breakdowns and estimates
- Documented sprint meetings and architecture decisions
- Collaborated effectively using Git branching strategies and pull request workflows

---

## 📋 About EventHub

EventHub is a modern web platform designed for RMIT University's campus community to discover, manage, and participate in student events. The system enables:

- **Students** to browse events, RSVP, and provide feedback
- **Organizers** to create events, track attendance, upload galleries, and gather insights
- **Administrators** to moderate content, manage users, and access analytics

**Key Features:** Event management, smart recommendations, RSVP tracking, calendar view, photo galleries, admin dashboard, and public REST API.

📄 **For complete requirements and specifications, see [SRS.pdf](SRS.pdf)**

---

## 🛠️ Technology Stack

**Backend**
- Java 17 + Spring Boot 3.3 (Spring Web, Spring Data JPA)
- MySQL 8 (H2 in-memory for tests)
- JWT authentication with BCrypt password hashing
- Maven (wrapper included)

**Frontend**
- React 19 + Vite 7
- TanStack Query, React Router, Recharts

**DevOps**
- Docker (multi-stage build) + Docker Compose
- Kubernetes manifests (`k8s/`)
- GitHub Actions CI: backend and frontend tests, lint, full build, Docker image build
- JUnit 5 + MockMvc tests (99 backend tests)
- Vitest + React Testing Library frontend tests, ESLint

**Architecture**
- Modular monolith: Spring Boot serves the REST API and the built React app from one jar
- MVC pattern, RESTful API

📄 **For architecture decisions and system design, see Section 6 of [SRS.pdf](SRS.pdf)**

---

## 📦 Running It

### Prerequisites
- Java 17+ (the Maven wrapper downloads Maven, and the build downloads its own Node.js)
- Docker, for the MySQL database (or your own MySQL 8 server)

### Option 1: Everything in Docker

```bash
git clone https://github.com/Wincerys/EventHub-Campus-Management-System.git
cd EventHub-Campus-Management-System
docker compose -f docker/docker-compose.yml up --build
```

- App: http://localhost:8080
- Adminer (database UI): http://localhost:8081

### Option 2: Local development

```bash
# 1. Start just the database
docker compose -f docker/docker-compose.yml up -d mysql

# 2. Build the frontend into the app and start the backend on :8080
./mvnw spring-boot:run          # Windows: mvnw.cmd spring-boot:run

# 3. (Optional) frontend with hot reload on :5173, proxying /api to :8080
cd frontend
npm ci
npm run dev
```

On first start the app seeds an admin account: `admin@eventhub.com` / `Admin123!`.

### Configuration

Defaults are for local development only. Override them with environment variables:

| Variable | Default | Purpose |
|---|---|---|
| `SPRING_DATASOURCE_URL` | `jdbc:mysql://localhost:3306/eventsdb...` | Database connection |
| `SPRING_DATASOURCE_USERNAME` / `_PASSWORD` | `events` / `abc` | Database credentials |
| `APP_JWT_SECRET` | `dev-super-secret-change-me` | JWT signing key: **change it outside local dev** |
| `APP_UPLOADDIR` | `uploads` | Where uploaded photos are stored |
| `VITE_API_BASE_URL` (build time) | same origin | Point the frontend at a backend on another host |

---

## 🧪 Testing

```bash
# Backend tests: run on an in-memory H2 database, no MySQL needed
./mvnw test -Dskip.installnodenpm -Dskip.npm

# Full build (tests + frontend + runnable jar in target/)
./mvnw package

# Frontend tests (Vitest + jsdom) and lint
cd frontend
npm ci
npm test
npm run lint
```

`-Dskip.installnodenpm -Dskip.npm` skips the frontend build for faster backend-only runs.

---

## 📚 Documentation

- **[SRS.pdf](SRS.pdf)** - Complete system requirements and architecture
- **[DEPLOYMENT.md](DEPLOYMENT.md)** - Docker and Kubernetes deployment
- **[IMPLEMENTATION_SUMMARY.md](IMPLEMENTATION_SUMMARY.md)** - Admin UI/UX feature summary
- **[LICENSE](LICENSE)** - Usage terms and academic integrity notice

---

## Demo

**[Demo](https://youtu.be/NrZqOlVlhFA)** - Note in the demo the pages were modified by an extension to be darker and the badges were not shown off to their full extent

---

## 🎯 Key Achievements

✅ **Agile Excellence:** Successfully delivered 3 major sprints with shippable products  
✅ **High Code Quality:** Comprehensive testing, code reviews, and refactoring periods  
✅ **Production-Ready:** Fully containerized, CI/CD pipeline, and deployment-ready  
✅ **Team Collaboration:** Effective use of Scrum practices and collaborative tools  
✅ **Technical Depth:** Modern architecture with Spring Boot, React, Docker, MySQL  
✅ **Academic Success:** High Distinction grade demonstrating quality execution

---

## 📧 Contact

**For Employers/Recruiters:**

This project demonstrates my ability to:
- Develop full-stack applications using modern frameworks (Spring Boot + React)
- Work effectively in Agile/Scrum teams with proper version control and CI/CD
- Design scalable system architectures and RESTful APIs
- Write clean, tested, maintainable code following best practices
- Collaborate on complex projects from requirements to deployment

**Jatanjeet Singh**  
📧 Email: jsgk1056@gmail.com  
💼 LinkedIn: [linkedin.com/in/jatanjeet-singh](https://www.linkedin.com/in/jatanjeet-singh-317961332/)  
🐙 GitHub: [github.com/Wincerys](https://github.com/Wincerys)

Feel free to reach out to discuss technical implementation details or my specific contributions.

---

## ⚠️ Academic Integrity

**For Students:** This code is **NOT** available for academic use. See [LICENSE](LICENSE) for full terms. Copying this code constitutes plagiarism and will be detected. Write your own code.

**For Recruiters:** This was a collaborative team project. My specific contributions are detailed above. I can explain any component I worked on and demonstrate understanding of the full system.

---

## 📄 License

Copyright (c) 2025 COSC2299 Group P03-08 - RMIT University  
All Rights Reserved - Academic Project Only

See [LICENSE](LICENSE) file for complete terms.

---


**Status:** ✅ Completed | 🎓 Graded (HD) | 📦 Deployed | 🔒 Academic Portfolio Only

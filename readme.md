# QA Automation Portfolio - API Project (Cypress)

This project is part of my QA portfolio and demonstrates API testing automation using **Cypress**.  
The focus is on validating a complete user flow, including authentication, authorization, resource listing, booking, and user details retrieval.

![Project Badge](https://github.com/rafael-de-paiva/desafio-demoqa-api/actions/workflows/cypress-pipeline.yml/badge.svg)

Target API base: [https://demoqa.com/swagger/](https://demoqa.com/swagger/)

---

## 🚀 Technologies and Tools

- **Cypress 15+** – API and E2E testing framework  
- **Mocha/Chai** – Assertions integrated with Cypress  
- **Node.js / npm** – Runtime and dependency manager  
- **GitHub Actions** – Continuous Integration pipeline  

---

## 📂 Project Structure
```
project-root/
├── .github/workflows/
│ └── cypress-pipeline.yml # CI pipeline with GitHub Actions
│
├── cypress/
│ ├── e2e/
│ │ └── crud.cy.js # Main CRUD test suite
│ │
│ └── support/
│ └── commands.js # Custom Cypress commands for API calls
│
├── cypress.config.js # Cypress configuration file
├── package.json # Project dependencies and scripts
└── README.md # You are here
```

---

## 🧪 Test Scenarios Implemented

### 1. User Management
- **Create a new user** (`POST /Account/v1/User`):contentReference[oaicite:2]{index=2}  
- **Generate a token** (`POST /Account/v1/GenerateToken`):contentReference[oaicite:3]{index=3}  
- **Verify authorization** (`POST /Account/v1/Authorized`):contentReference[oaicite:4]{index=4}  
- **Login for session data** (`POST /Account/v1/Login`):contentReference[oaicite:5]{index=5}  

### 2. Bookstore
- **List all available books** (`GET /BookStore/v1/Books`):contentReference[oaicite:6]{index=6}  
- **Reserve a book for the user** (`POST /BookStore/v1/Books`):contentReference[oaicite:7]{index=7}  

### 3. User Details
- **Retrieve user information including reserved books** (`GET /Account/v1/User/{userID}`):contentReference[oaicite:8]{index=8}  

---

## ⚙️ How to Run This Project

### 1. Clone the repository
```bash
cd your-project-folder-path
git clone https://github.com/rafael-de-paiva/desafio-demoqa-api.git
```

### 2. Install dependencies
```bash
npm install
```

### 3. Run the tests

- **Run all scenarios**
```bash
npx cypress run
```
or
```bash
npm run test:all
```

- **Run in interactive mode (UI)**
```bash
npx cypress open
```
Step 1: Open E2E Testing
Step 2: Choose a browser
Step 3: Choose a scenario

## 🙏 Thanks for Visiting
Thank you for checking out my project! Feel free to reach out:

- Email: **rafael123paiva@gmail.com**
- LinkedIn: [https://www.linkedin.com/in/rafael-paiva-49b88430a](https://www.linkedin.com/in/rafael-paiva-49b88430a)

---

With care and attention to detail,  
**Rafael** 🐉
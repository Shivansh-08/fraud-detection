# 🛡️ FraudGuard AI - Real-Time Financial Security System

![License](https://img.shields.io/badge/license-MIT-blue.svg)
![Status](https://img.shields.io/badge/status-Production%20Ready-green.svg)
![Tech](https://img.shields.io/badge/tech-MERN%20%2B%20Gemini%20AI-orange.svg)

**FraudGuard AI** is a high-performance dashboard that detects fraudulent transactions in real-time. It uses a **Hybrid Intelligence Engine** combining **Local Rule-Based Logic** (for <5ms latency) and **Google Gemini AI** (for deep pattern analysis) to secure financial data.

---

## 🚀 Key Innovations & Features

### 🧠 1. Hybrid AI Architecture
* **Fast Path:** Instant rule-based checks for obvious fraud (high amounts, location mismatch).
* **Smart Path:** Periodically batches complex transactions to **Google Gemini 1.5 Flash** for deep analysis.
* **Benefit:** Achieves 0ms lag for UI updates while maintaining AI-level accuracy.

### 🔊 2. "Jarvis" Voice Alert System
* Built-in **Text-to-Speech Engine**.
* Announces threats audibly: *"Critical Alert! Fraud detected in London. Risk Score 95."*
* Allows security teams to monitor the system eyes-free.

### ⛔ 3. The "Kill Switch" (System Lockdown)
* **Emergency Protocol:** A physical toggle that instantly cuts the WebSocket connection.
* **Server-Side Halt:** Sends a signal to the backend to stop processing *all* transactions immediately.
* **Visual Feedback:** Interface shifts to "Red Alert" mode and displays a lockdown banner.

### 📄 4. Enterprise Reporting
* **Audit Logs:** One-click generation of multi-page PDF reports containing all detected fraud incidents.
* **Incident Reports:** Download detailed forensic PDFs for individual transactions.

---

## 📸 Screenshots

### 1. Live Dashboard (Monitoring Mode)
<img width="1920" height="1080" alt="image" src="https://github.com/user-attachments/assets/307c91fd-20e0-4b52-9efe-6af4173ae381" />

*Real-time visualization of transaction volume and risk levels.*

### 2. Threat Detection (AI Analysis)
<img width="1920" height="1080" alt="image" src="https://github.com/user-attachments/assets/a6805d7c-bd3b-461e-9a36-48d47907f48b" />

*AI identifies a high-risk transaction and triggers the Voice Alert.*

### 3. Emergency Lockdown (Kill Switch Active)
<img width="1920" height="1080" alt="image" src="https://github.com/user-attachments/assets/8431b416-5e74-4a83-a931-edff049c7641" />

*System frozen by administrator to prevent further data loss.*

### 4. Enterprise Reporting (Generated PDFs)
The system automatically generates professional-grade forensic reports for compliance teams.

| Single Incident Report | Full Audit Log |
| :---: | :---: |
| <img width="1027" height="900" alt="image" src="https://github.com/user-attachments/assets/8533a102-4836-48d3-bc67-734b1aa7fc7a" />| <img width="813" height="899" alt="image" src="https://github.com/user-attachments/assets/439b0ca9-b6b9-4ecf-b25b-493815a0e279" />|
| *Auto-generated PDF with risk analysis* | *Batch export of all detected threats* |

---

## 🛠️ Tech Stack

* **Frontend:** React.js, Tailwind CSS, Redux Toolkit, Framer Motion, Recharts.
* **Backend:** Node.js, Express.js, Socket.io (WebSockets).
* **Database:** MongoDB (Time-series data storage).
* **AI Engine:** Google Gemini 1.5 Flash API.
* **DevOps:** Docker, Docker Compose, Nginx.

---

## ⚙️ Installation & Setup

### Prerequisites
* Node.js (v18+)
* MongoDB (Local or Atlas)

### 1. Clone the Repository
```bash
git clone [https://github.com/your-username/fraud-detection.git](https://github.com/your-username/fraud-detection.git)
cd fraud-detection

```

### 2. Backend Setup

```bash
cd backend
npm install

# Create a .env file
echo "PORT=5000" > .env
echo "MONGO_URI=mongodb://localhost:27017/fraudDB" >> .env
echo "JWT_SECRET=your_secret_key" >> .env
echo "GEMINI_API_KEY=your_google_ai_key" >> .env

# Start Server
npm start

```

### 3. Frontend Setup

```bash
cd frontend
npm install
npm run dev

```

---

## 🐳 Running with Docker (Production)

The entire application is containerized. To run the full stack with one command:

1. Ensure Docker Desktop is running.
2. Run the compose file:

```bash
docker-compose up --build

```

The application will be available at:

* **Frontend:** `http://localhost:5173`
* **Backend API:** `http://localhost:5000`

---

## 🔒 Security Measures

1. **JWT Authentication:** Secure login for admin access.
2. **Environment Isolation:** API keys injected at runtime (not baked into Docker images).
3. **WebSocket Security:** Real-time data stream is protected behind auth middleware.

---

## 👥 Authors

Built by **[Shivansh Singhania]** 


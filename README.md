# PollPath – Election Process & Timeline Assistant

### AI-Powered Civic Information Platform for India

PollPath is an AI-powered civic-tech platform designed to help citizens understand the Indian election process through simple explanations, structured election guides, chronological timelines, and an interactive AI assistant.

The project combines React, Node.js, Express, Ollama, and the Qwen3:1.7B language model to provide an accessible election information experience.

---
## Project Screenshots

### AI Assistant
![PollPath AI Assistant](ai-assistant.png)

### Election Guides
![PollPath Election Guides](election-guides.png)

## Key Features

### 1. AI Election Assistant
- Interactive AI assistant for election-related questions.
- AI response generation using Qwen3:1.7B.
- Local AI execution through Ollama.
- Backend integration for processing questions and responses.
- Retrieval and grounding guardrails to improve response relevance and reliability.

### 2. Election Guides
- Five structured election guides.
- Simple explanations of election procedures.
- Voter registration information.
- Electoral roll verification guidance.
- Information about important election stages.
- Official Election Commission of India references.

### 3. Election Timeline
- Chronological presentation of the election process.
- Structured explanation of important election stages.
- Helps users understand the overall election workflow.

### 4. Hindi and English Support
- Bilingual information support.
- Simple and understandable explanations.
- Makes election information more accessible.

### 5. Official References
- Election Commission of India resource links.
- Official references in relevant guides and informational sections.
- Encourages verification through authoritative sources.

### 6. Backend API
- Node.js and Express.js backend.
- REST API integration.
- Backend health monitoring.
- AI provider connectivity checks.
- Model availability checks.
- Request validation and response processing.

### 7. Responsive Interface
- React-based frontend.
- Mobile-friendly layout.
- Tested on a 390 × 844 mobile viewport.
- Simple navigation and user-friendly presentation.

---

## Technology Stack

| Technology | Purpose |
|---|---|
| React.js | Frontend user interface |
| Vite | Frontend development and build |
| JavaScript | Application programming |
| Node.js | Backend runtime |
| Express.js | Backend API framework |
| Ollama | Local AI model runtime |
| Qwen3:1.7B | AI language model |
| Node.js Test Runner | Automated backend testing |

---

## AI Architecture – How Ollama Works

PollPath uses Ollama to run the Qwen3:1.7B language model locally.

### AI Request Flow

1. User submits an election-related question.
2. React frontend sends the request to the backend.
3. Express backend processes the request.
4. Backend communicates with the Ollama service.
5. Qwen3:1.7B generates the AI response.
6. Backend returns the response to the frontend.
7. User sees the generated answer.

### AI Configuration

| Setting | Current Value |
|---|---|
| AI Runtime | Ollama |
| Model | Qwen3:1.7B |
| Local AI URL | http://localhost:11434 |
| Backend URL | http://localhost:5000 |
| AI Timeout | 90000 ms |

**Important:** The current configuration uses local Ollama. A public deployment requires a separately hosted AI service or cloud-accessible model endpoint.

---

## Project Structure

```text
PollPath/
│
├── client/
│   ├── public/
│   ├── src/
│   │   ├── components/
│   │   ├── services/
│   │   └── ...
│   ├── .env.example
│   └── package.json
│
├── server/
│   ├── src/
│   ├── tests/
│   ├── .env.example
│   └── package.json
│
├── .gitignore
└── README.md
```

---

# Installation and Local Setup

## Prerequisites

Install the following:

- Node.js (LTS recommended)
- npm
- Git
- Visual Studio Code (recommended)
- Ollama (for local AI functionality)

## Step 1 – Clone the Repository

```bash
git clone https://github.com/Ayushkumar600/PollPath.git
cd PollPath
```

Open the project in VS Code:

```bash
code .
```

## Step 2 – Backend Setup

Open a terminal:

```bash
cd server
npm install
```

Create a `.env` file inside the server folder using `.env.example`.

Example configuration:

```env
PORT=5000
NODE_ENV=development
CORS_ORIGIN=http://localhost:5173,http://127.0.0.1:5173
RATE_LIMIT_WINDOW_MS=900000
RATE_LIMIT_MAX=100
OLLAMA_BASE_URL=http://localhost:11434
OLLAMA_MODEL=qwen3:1.7b
OLLAMA_TIMEOUT_MS=90000
```

Start the backend:

```bash
npm run dev
```

Backend address:

http://localhost:5000

## Step 3 – Frontend Setup

Open a second terminal:

```bash
cd client
npm install
```

Create a `.env` file inside the client folder:

```env
VITE_API_BASE_URL=http://localhost:5000
```

Start the frontend:

```bash
npm run dev
```

Frontend address:

http://localhost:5173

## Step 4 – Ollama AI Setup

Download and install Ollama:

https://ollama.com/download

Download the Qwen model:

```bash
ollama pull qwen3:1.7b
```

Ensure the Ollama service is running locally.

Ollama address:

http://localhost:11434

---

## Running the Complete Application

For local development, run these three services:

| Service | Command | Local Address |
|---|---|---|
| Ollama | Start Ollama service | localhost:11434 |
| Backend | `cd server` → `npm run dev` | localhost:5000 |
| Frontend | `cd client` → `npm run dev` | localhost:5173 |

Keep the services running while testing the application.

---

## Backend Health Check

Open the following endpoint:

http://localhost:5000/api/health

The health endpoint reports backend availability and AI provider/model connectivity.

---

## Testing and Build

### Backend Tests

```bash
cd server
npm test
```

### Backend Syntax Check

```bash
npm run check
```

### Frontend Production Build

```bash
cd client
npm run build
```

### Verified Development Results

- 15 backend automated tests passed.
- Frontend production build completed successfully.
- Backend health endpoint returned HTTP 200.
- Local Ollama connectivity verified.
- Qwen3:1.7B model availability verified.
- Production preview tested locally.
- Mobile viewport testing completed.

---

# Open Source Development and Contribution

Developers can explore, run, modify, and improve the PollPath source code.

### How to Modify the Project

| Project Area | Location |
|---|---|
| React components | `client/src/components/` |
| Frontend API services | `client/src/services/` |
| Frontend application | `client/src/` |
| Backend logic and routes | `server/src/` |
| Automated tests | `server/tests/` |
| Environment configuration | `.env.example` files |

### Contribution Steps

1. Fork the repository.
2. Clone your fork.
3. Create a new branch.
4. Make changes.
5. Run available tests.
6. Commit your changes.
7. Push your branch.
8. Submit a Pull Request.

Example:

```bash
git checkout -b feature/your-feature
git add .
git commit -m "Add new feature"
git push origin feature/your-feature
```

After pushing, open a Pull Request on GitHub.

---

## Deployment Status

The project has been developed and tested locally.

The following tasks are required for public deployment:

- Hosted backend configuration.
- Cloud-accessible AI configuration.
- Frontend public deployment.
- Backend public deployment.
- Live website verification.

Local Ollama cannot automatically serve AI requests to visitors on a publicly hosted website.

---

## Security Notes

- Never commit `.env` files.
- Never expose private API keys in frontend code.
- Keep production credentials on the backend.
- Configure CORS for the actual deployed frontend domain.
- Use a hosted AI endpoint for public deployment.

---

## Project Objective

To make election-related information in India easier to understand and accessible through an interactive, bilingual, AI-powered digital platform.

## Disclaimer

PollPath is an independent educational and informational civic-tech project. It is not an official Election Commission of India website or application.

For authoritative election information, users should refer to official Election Commission of India resources.

## Author

**Ayush Kumar Mishra**

GitHub: https://github.com/Ayushkumar600

Repository: https://github.com/Ayushkumar600/PollPath

---

**PollPath – Making Election Information Easier to Understand.**

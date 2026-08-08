\# Cortex AI 🧠



\*\*Cortex AI\*\* is a full-stack AI platform designed around a modular, microservice-based architecture. It combines AI-powered agent orchestration with conversational chat, authentication, billing, and shared infrastructure to provide a scalable foundation for building intelligent applications.



🚀 \*\*Live Demo:\*\* https://cortex-frontend-xyeo.onrender.com



\---



\## ✨ Features



\* 🤖 \*\*AI Agent System\*\* — Graph-based agent orchestration for handling complex AI workflows

\* 💬 \*\*AI Chat\*\* — Interactive conversational interface with AI

\* 🔐 \*\*Authentication\*\* — Secure user authentication and authorization

\* 💳 \*\*Billing Service\*\* — Dedicated service for handling billing-related functionality

\* 🌐 \*\*API Gateway\*\* — Centralized entry point for communication with backend services

\* ⚡ \*\*Redis Integration\*\* — Shared Redis infrastructure for fast and distributed data operations

\* 🐳 \*\*Dockerized Backend\*\* — Containerized services for consistent development and deployment

\* 🧩 \*\*Microservice Architecture\*\* — Authentication, chat, agent, and billing functionality are independently structured

\* 💻 \*\*Modern Frontend\*\* — React-based interface with state management, Markdown rendering, syntax highlighting, and interactive UI components



\---



\## 🏗️ Architecture



Cortex AI follows a modular microservice architecture:



```text

&#x20;                        ┌──────────────────────┐

&#x20;                        │      React Client    │

&#x20;                        │      Frontend        │

&#x20;                        └──────────┬───────────┘

&#x20;                                   │

&#x20;                                   ▼

&#x20;                        ┌──────────────────────┐

&#x20;                        │     API Gateway      │

&#x20;                        └──────────┬───────────┘

&#x20;                                   │

&#x20;             ┌─────────────────────┼─────────────────────┐

&#x20;             │                     │                     │

&#x20;             ▼                     ▼                     ▼

&#x20;      ┌─────────────┐       ┌─────────────┐       ┌─────────────┐

&#x20;      │    Auth     │       │    Chat     │       │   Billing   │

&#x20;      │   Service   │       │   Service   │       │   Service   │

&#x20;      └─────────────┘       └──────┬──────┘       └─────────────┘

&#x20;                                   │

&#x20;                                   ▼

&#x20;                           ┌───────────────┐

&#x20;                           │ Agent Service │

&#x20;                           │ Graph Engine  │

&#x20;                           └───────┬───────┘

&#x20;                                   │

&#x20;                                   ▼

&#x20;                           ┌───────────────┐

&#x20;                           │     Redis     │

&#x20;                           │ Shared Infra  │

&#x20;                           └───────────────┘

```



The architecture separates core responsibilities into independent services, making the system easier to maintain, extend, and scale.



\---



\## 🛠️ Tech Stack



\### Frontend



\* React

\* Redux Toolkit

\* React Router

\* Axios

\* Tailwind CSS

\* Framer Motion

\* React Markdown

\* Monaco Editor

\* Syntax Highlighting



\### Backend



\* Node.js

\* Express.js

\* Microservices

\* REST APIs

\* API Gateway

\* Redis

\* Docker

\* PM2



\### AI



\* AI/LLM APIs

\* Graph-based agent orchestration

\* Agent workflows

\* Tool-based AI processing



\### Infrastructure



\* Docker

\* Docker Compose

\* Redis

\* Render



\---



\## 📂 Project Structure



```text

cortex-ai/

│

├── backend/

│   ├── gateway/

│   │   ├── controllers/

│   │   ├── middlewares/

│   │   └── utils/

│   │

│   ├── services/

│   │   ├── agent/

│   │   ├── auth/

│   │   ├── billing/

│   │   └── chat/

│   │

│   ├── shared/

│   │   └── redis/

│   │

│   ├── docker-compose.yml

│   └── ecosystem.config.cjs

│

└── frontend/

&#x20;   ├── components/

&#x20;   ├── features/

&#x20;   ├── hooks/

&#x20;   ├── pages/

&#x20;   ├── redux/

&#x20;   └── utils/

```



\---



\## 🔄 How Cortex AI Works



1\. The user interacts with the React frontend.

2\. Requests are sent through the centralized API Gateway.

3\. The gateway routes requests to the appropriate backend service.

4\. Authentication, chat, billing, and agent functionality are handled independently.

5\. AI requests are processed through the Agent Service.

6\. The agent graph manages the required AI workflow.

7\. Redis provides shared infrastructure for fast data access and service coordination.

8\. The response is returned through the gateway to the frontend.



\---



\## 🚀 Running Locally



\### 1. Clone the repository



```bash

git clone https://github.com/Anand17093/cortex-ai.git

cd cortex-ai

```



\### 2. Install dependencies



Install dependencies for the frontend and backend services according to their respective `package.json` files.



\### 3. Configure environment variables



Create the required `.env` files for the frontend and backend services.



> Never commit production secrets or API keys to the repository.



\### 4. Start Redis



If using Docker:



```bash

docker compose up

```



\### 5. Start the backend services



Start the gateway and required microservices.



\### 6. Start the frontend



```bash

npm run dev

```



The application should then be available locally.



\---



\## 🌐 Deployment



The current frontend deployment is hosted on Render.



\*\*Live Application:\*\* https://cortex-frontend-xyeo.onrender.com



\---



\## 🎯 Why Cortex AI?



Most AI applications begin as a single server that sends a prompt to an LLM and returns the response.



Cortex AI is designed with a more modular backend architecture, separating concerns such as:



\* Authentication

\* Chat

\* AI agent execution

\* Billing

\* API routing

\* Shared infrastructure



This structure provides a foundation for adding additional AI agents, tools, services, and integrations without tightly coupling the entire application.



\---



\## 🔮 Future Improvements



\* \[ ] Automated unit and integration testing

\* \[ ] CI/CD pipeline

\* \[ ] API documentation with Swagger/OpenAPI

\* \[ ] Enhanced observability and logging

\* \[ ] Distributed rate limiting

\* \[ ] Agent tool marketplace

\* \[ ] More AI model integrations

\* \[ ] Improved service-to-service authentication

\* \[ ] Production-grade monitoring

\* \[ ] Horizontal service scaling



\---



\## 👨‍💻 Author



\*\*Arpit Anand\*\*



Built as a full-stack exploration of AI agents, distributed backend architecture, and scalable web applications.



\---



⭐ If you find the project interesting, consider giving the repository a star.




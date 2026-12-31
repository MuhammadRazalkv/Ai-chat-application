# AI Chat Application

A full-stack AI chat application powered by Groq, featuring intelligent model routing, real-time streaming responses, and persistent conversation history.

## Features

- **AI-powered conversations:** Interact with AI models through a clean chat interface.
- **Intelligent model routing:** Automatically selects an appropriate model based on the user's message.
- **Streaming responses:** Displays AI responses incrementally using Server-Sent Events (SSE).
- **Conversation management:** Create new conversations, switch between previous conversations, and access chat history.
- **Persistent history:** Stores conversations and messages in MongoDB.
- **Anonymous authentication:** Allows users to start chatting without creating an account.
- **Markdown support:** Renders formatted responses, including code blocks and lists.
- **Responsive interface:** Designed to work across desktop and mobile devices.
- **Error handling:** Handles API errors, invalid conversations, and streaming failures.

## Tech Stack

### Frontend
- React
- TypeScript
- Vite
- Tailwind CSS
- shadcn/ui
- Zustand
- React Markdown
- Lucide React

### Backend
- Node.js
- Express.js
- TypeScript
- MongoDB
- Mongoose
- Groq SDK
- JSON Web Tokens (JWT)
- Zod
- Helmet
- Express Rate Limit

### Deployment
- Frontend: Vercel
- Backend: Render
- Database: MongoDB Atlas
- AI Provider: Groq

## Architecture

The application follows a layered backend architecture to separate responsibilities and improve maintainability.

```text
                    Frontend
                React + TypeScript
                       |
                       | HTTP / SSE
                       |
                    Backend
                 Express + Node.js
                       |
              ---------------------
              |                   |
         Controllers           Middleware
              |
           Services
              |
         Repositories
              |
        MongoDB Database
```

The AI response flow:

1. The frontend sends a message to the backend.
2. The backend validates the request and authenticates the user.
3. The model router selects a suitable Groq model.
4. The backend requests a streamed response from Groq.
5. The response is processed and streamed to the frontend using SSE.
6. Once generation completes, the conversation and messages are persisted in MongoDB.

## Project Structure

```text
AI-Chat-Application/
│
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   ├── pages/
│   │   ├── services/
│   │   ├── store/
│   │   ├── hooks/
│   │   └── ...
│   └── package.json
│
├── backend/
│   ├── src/
│   │   ├── config/
│   │   ├── controllers/
│   │   ├── services/
│   │   ├── repositories/
│   │   ├── models/
│   │   ├── middlewares/
│   │   ├── routes/
│   │   └── ...
│   └── package.json
│
└── README.md
```

## Getting Started

### Prerequisites

- Node.js
- npm
- MongoDB database
- Groq API key

### 1. Clone the Repository

```bash
git clone <your-repository-url>
cd AI-Chat-Application
```

### 2. Backend Setup

```bash
cd backend
npm install
```

Create a `.env` file in the backend directory:

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
GROQ_API_KEY=your_groq_api_key
JWT_SECRET=your_jwt_secret
CLIENT_URL=http://localhost:5173
```

Start the backend development server:

```bash
npm run dev
```

### 3. Frontend Setup

Open another terminal:

```bash
cd frontend
npm install
```

Create a `.env` file in the frontend directory:

```env
VITE_API_URL=http://localhost:5000
```

Start the frontend development server:

```bash
npm run dev
```

The application should now be available at:

```text
http://localhost:5173
```

## Environment Variables

### Backend

| Variable | Description |
|---|---|
| `PORT` | Backend server port |
| `MONGO_URI` | MongoDB connection string |
| `GROQ_API_KEY` | Groq API key |
| `JWT_SECRET` | Secret used for JWT signing |
| `CLIENT_URL` | Frontend origin allowed by CORS |

### Frontend

| Variable | Description |
|---|---|
| `VITE_API_URL` | Backend API base URL |

**Important:** Never expose your Groq API key or JWT secret in frontend environment variables or commit `.env` files to GitHub.

## API Overview

| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/auth/anonymous` | Create an anonymous user session |
| POST | `/api/chat` | Send a message and receive a streamed response |
| GET | `/api/chat/conversations` | Retrieve user's conversations |
| GET | `/api/chat/conversations/:conversationId/messages` | Retrieve conversation messages |

Protected endpoints require a valid Bearer token in the Authorization header.

## Deployment

The application is deployed using:

- **Frontend:** Vercel
- **Backend:** Render
- **Database:** MongoDB Atlas

Configure the production environment variables on each hosting platform. Make sure the frontend's `VITE_API_URL` points to the deployed backend and the backend's `CLIENT_URL` matches the deployed frontend origin.

## Future Improvements

- User registration and login.
- Conversation deletion and renaming.
- Model selection through the UI.
- Improved conversation search.
- Retry and recovery for interrupted streaming responses.

## License

This project is intended for educational and portfolio purposes.

# 🏥 AI-First CRM HCP Module

An AI-powered Healthcare Professional (HCP) Interaction Logging System built using **React**, **FastAPI**, **LangGraph**, and **Groq LLM**.

This project enables medical representatives to log interactions with healthcare professionals through a structured CRM interface integrated with AI-generated insights.

# 🚀 Features

✅ Log HCP interactions  
✅ AI-generated interaction summaries  
✅ Sentiment analysis  
✅ Follow-up recommendations  
✅ FastAPI backend APIs  
✅ React frontend interface  
✅ LangGraph AI workflow integration  
✅ Groq LLM integration  
✅ Swagger API documentation  


# 🛠️ Tech Stack

## Frontend
- React.js
- Axios
- Redux Toolkit
- Vite

## Backend
- FastAPI
- Python
- SQLAlchemy

## AI & Agent Framework
- LangGraph
- Groq API
- Llama 3.1 Instant Model

## Database
- SQLite


# 📂 Project Structure

```bash
ai-crm-hcp/
│
├── frontend/
│   ├── src/
│   ├── public/
│   └── package.json
│
├── backend/
│   ├── app/
│   │   ├── main.py
│   │   ├── routes.py
│   │   ├── agent.py
│   │   ├── tools.py
│   │   ├── database.py
│   │   └── models.py
│   │
│   ├── venv/
│   ├── requirements.txt
│   └── .env
│
└── README.md
```

# 🤖 AI Tools Implemented

The LangGraph AI agent uses the following tools:

| Tool | Description |
|------|-------------|
| Log Interaction | Stores HCP interaction details |
| Edit Interaction | Modifies existing interaction data |
| Summarize Interaction | Generates AI summary from discussion |
| Sentiment Analysis | Detects interaction sentiment |
| Follow-up Recommendation | Suggests next follow-up actions |


# ⚙️ Frontend Setup

## Navigate to frontend

```bash
cd frontend
```

## Install dependencies

```bash
npm install
```

## Run frontend

```bash
npm run dev
```

Frontend runs on:

```bash
http://localhost:5173
```

# ⚙️ Backend Setup

## Navigate to backend

```bash
cd backend
```

## Create virtual environment

```bash
python -m venv venv
```

## Activate virtual environment

### Windows

```bash
venv\Scripts\activate
```

## Install dependencies

```bash
pip install -r requirements.txt
```

## Run backend

```bash
uvicorn app.main:app --reload
```

Backend runs on:

```bash
http://127.0.0.1:8000
```

Swagger API Docs:

```bash
http://127.0.0.1:8000/docs
```

# 🔑 Environment Variables

Create `.env` file inside backend folder:

```env
GROQ_API_KEY=your_api_key_here
```

# 🧠 Groq Model Used

```python
llama-3.1-8b-instant
```

# 📡 API Endpoint

## Log Interaction

```http
POST /log
```

### Sample Request

```json
{
  "hcp_name": "Dr. Sharma",
  "interaction_type": "In-person Meeting",
  "discussion": "Discussed Product X benefits.",
  "sentiment": "Positive",
  "follow_up": "Follow up next week"
}
```

# 💡 Workflow Architecture

```text
React Frontend
      ↓
FastAPI Backend
      ↓
LangGraph AI Agent
      ↓
Groq LLM
      ↓
AI Response & Summary
```

# 🎥 Demo Features

- HCP interaction logging
- AI-generated summaries
- Sentiment tracking
- Follow-up recommendations
- Backend API testing using Swagger

# 📌 Future Improvements

- Authentication & authorization
- Dashboard analytics
- Voice interaction logging
- Real-time AI suggestions
- PostgreSQL integration
- Deployment on cloud

# 👩‍💻 Developed By

Subhasree Sahu

# 📜 License

This project is developed for educational and assessment purposes.
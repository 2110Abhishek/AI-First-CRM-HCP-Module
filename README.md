# AI-First CRM HCP Module

Welcome to the **AI-First CRM HCP Module**. This project is designed for life science field representatives to log and manage interactions with Healthcare Professionals (HCPs) using a dual approach: a structured form and a conversational AI assistant.

## Features

- **Dual-Logging Interface**: Choice between a detailed structured form and a natural language chat.
- **LangGraph AI Agent**: Powered by Groq's `gemma2-9b-it` model, the agent can search for HCPs, log interactions, and modify records.
- **Premium UI**: Modern, glassmorphic design using Vanilla CSS and Google Inter font.
- **Redux State Management**: Centralized store for HCP data and interaction logs.
- **FastAPI Backend**: High-performance Python backend with PostgreSQL/MySQL support.

## Tech Stack

- **Frontend**: React 18, Redux Toolkit, Lucide React, Vite.
- **Backend**: FastAPI, LangGraph, Groq SDK, SQLModel (SQLAlchemy + Pydantic).
- **Database**: PostgreSQL (Default) or SQLite (Fallback).
- **LLM**: Groq (`gemma2-9b-it`).

## Project Structure

```
├── backend/
│   ├── main.py          # FastAPI entry point
│   ├── models.py        # Database schemas
│   ├── database.py      # Connection logic
│   ├── agent.py         # LangGraph workflow
│   ├── tools.py         # AI Agent tools (5 tools)
│   └── requirements.txt
├── frontend/
│   ├── src/
│   │   ├── components/  # Form and Chat components
│   │   ├── store/       # Redux slices
│   │   └── App.jsx      # Main layout
│   └── package.json
└── README.md
```

## Setup Instructions

### Backend Setup

1. Navigate to `backend/`.
2. Install dependencies:
   ```bash
   pip install -r requirements.txt
   ```
3. Set your Groq API Key in a `.env` file:
   ```env
   GROQ_API_KEY=your_key_here
   DATABASE_URL=postgresql://postgres:postgres@localhost:5432/hcp_crm
   ```
4. Run the server:
   ```bash
   python main.py
   ```

### Frontend Setup

1. Navigate to `frontend/`.
2. Install dependencies:
   ```bash
   npm install
   ```
3. Run the development server:
   ```bash
   npm run dev
   ```

## LangGraph Tools

The AI Agent utilizes 5 specialized tools:
1. `log_interaction`: Summarizes and captures interaction data.
2. `edit_interaction`: Modifies existing logs.
3. `search_hcp`: Finds HCPs by name or specialty.
4. `get_interaction_history`: Retrieves past session context.
5. `schedule_followup`: Manages next steps and task assignments.

---

## Task 2: QMS Module Understanding

For the non-technical portion of the assignment, please refer to the detailed analysis provided in the repository:
- **QMS Analysis**: [analysis_results.md](./analysis_results.md)
- **Flowcharts**: Included in the analysis document using Mermaid.

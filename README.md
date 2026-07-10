# AI-First CRM HCP Module – Log Interaction Screen

This repository contains the solution for the AI-First CRM HCP Module assignment, focusing on creating a "Log Interaction Screen" for Life Science sales representatives.

## 🚀 Features

- **Automated Logging**: The left-panel interaction form is fully automated. Users interact with the AI assistant, which extracts data and populates the form fields in real-time, preventing manual data entry errors.
- **Clean UI Design**: A crisp, light-mode interface built exactly to the assignment's design specifications using the Google Inter font.
- **AI Co-Pilot**: Powered by LangGraph and the `llama-3.3-70b-versatile` model via Groq, the assistant autonomously logs and manages interactions.
- **Full Stack Architecture**: React + Redux on the frontend, Python FastAPI on the backend.
- **Database**: Configured to support PostgreSQL or MySQL, with a seamless SQLite fallback for instantaneous testing.

---

## 🛠️ Tech Stack

- **Frontend**: React (Vite), Redux Toolkit, Vanilla CSS
- **Backend**: Python, FastAPI, SQLModel
- **AI Framework**: LangGraph, LangChain
- **LLM**: Groq API (`llama-3.3-70b-versatile`)
- **Database**: PostgreSQL / SQLite
- **Font**: Google Inter

---

## 🤖 LangGraph Agent & Tools

The LangGraph agent acts as an intelligent co-pilot for the sales representative. When the user types into the chat, the agent uses a suite of tools to look up records, modify the database, and manage post-call actions. 

Here are the **5 specific tools** defined in `backend/tools.py` for sales-related activities:

1. **`search_hcp`**: 
   - *Role*: Pre-call planning & targeting.
   - *Action*: Searches the database for healthcare professionals by name or specialty to ensure the rep is engaging the right target.
2. **`log_interaction`** (Core Requirement): 
   - *Role*: Capturing core interaction data.
   - *Action*: Logs a new interaction by extracting discussion topics, sentiment, attendees, and outcomes directly from the user's natural language input.
3. **`edit_interaction`** (Core Requirement): 
   - *Role*: Correcting records.
   - *Action*: Allows the rep to ask the AI to modify or append data to an existing interaction if they forgot a detail.
4. **`get_interaction_history`**: 
   - *Role*: Pre-call context review.
   - *Action*: Retrieves recent interactions for a specific HCP so the rep knows exactly what was discussed last time.
5. **`schedule_followup`**: 
   - *Role*: Post-call engagement.
   - *Action*: Adds actionable follow-up items (like sending a medical PDF or scheduling another call) to ensure continuity of the sales process.

---

## ⚙️ Getting Started

### 1. Database Setup (MySQL/PostgreSQL)

You can run this app with PostgreSQL or MySQL installed locally on your machine.
If neither are available, the application is configured to seamlessly fall back to a local SQLite database (`hcp_crm.db`) for immediate testing, so no database setup is strictly necessary to get started!

### 2. Backend Setup

Open a terminal in the `backend` directory:
```bash
cd backend
python -m venv venv
# Activate venv:
# Windows: venv\Scripts\activate
# Mac/Linux: source venv/bin/activate

pip install -r requirements.txt
```

**Configure Environment Variables:**
Create a `.env` file in the `backend` directory:
```env
# Your Groq API key is required for the AI Assistant to function
GROQ_API_KEY=your_groq_api_key_here

# PostgreSQL connection string
DATABASE_URL=postgresql://user:password@localhost:5432/hcp_crm
```

**Start the API:**
```bash
uvicorn main:app --reload --port 8000
```

### 3. Frontend Setup

Open a new terminal in the `frontend` directory:
```bash
cd frontend
npm install
npm run dev
```

The application will be available at `http://localhost:3000` (or whichever port Vite provides).

---

## 🎥 Deliverables

- This repository contains both Frontend and Backend code.
- Please refer to the submitted video recording for a complete walkthrough of the UI and the 5 LangGraph tools in action.

from fastapi import FastAPI, Depends, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from sqlmodel import Session, select
from typing import List
from database import engine, create_db_and_tables, get_session
from models import HCP, Interaction, Material, Sample
from agent import agent_app
from pydantic import BaseModel

app = FastAPI(title="AI-First CRM HCP API")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.on_event("startup")
def on_startup():
    create_db_and_tables()
    # Seed data if empty
    with Session(engine) as session:
        if not session.exec(select(HCP)).first():
            hcp1 = HCP(name="Dr. Sarah Sharma", specialty="Oncology", hospital="St. Jude Medical Center")
            hcp2 = HCP(name="Dr. James Wilson", specialty="Cardiology", hospital="City Heart Institute")
            session.add(hcp1)
            session.add(hcp2)
            session.commit()

@app.get("/health")
def health_check():
    import os
    key = os.getenv("GROQ_API_KEY")
    return {
        "status": "ok",
        "key_loaded": bool(key and "your_groq_api_key_here" not in key),
        "key_preview": f"{key[:5]}..." if key else "None"
    }

# --- API Endpoints ---

@app.get("/hcps", response_model=List[HCP])
def get_hcps(session: Session = Depends(get_session)):
    return session.exec(select(HCP)).all()

@app.get("/interactions", response_model=List[Interaction])
def get_interactions(session: Session = Depends(get_session)):
    return session.exec(select(Interaction)).all()

@app.post("/interactions")
def create_interaction(interaction: Interaction, session: Session = Depends(get_session)):
    session.add(interaction)
    session.commit()
    session.refresh(interaction)
    return interaction

# --- AI Agent Endpoint ---

class ChatRequest(BaseModel):
    messages: List[dict]

@app.post("/chat")
async def chat_with_agent(request: ChatRequest):
    try:
        # We simplify history handling for this demo
        initial_state = {"messages": request.messages}
        result = await agent_app.ainvoke(initial_state)
        response_text = result["messages"][-1].content
        # Provide a robust regex fallback to clean lingering XML function tags that bypass system prompt instructions
        import re
        clean_response = re.sub(r'<function=.*?</function>', '', response_text, flags=re.DOTALL)
        clean_response = re.sub(r'<function=.*?$', '', clean_response, flags=re.DOTALL)
        
        return {"response": clean_response.strip() or "Interaction successfully processed and logged."}
    except Exception as e:
        print(f"Chat Error: {str(e)}")
        raise HTTPException(status_code=500, detail=str(e))

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8000)

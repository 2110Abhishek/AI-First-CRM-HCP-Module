from langchain_core.tools import tool
from sqlmodel import Session, select
from database import engine
from models import Interaction, HCP, Material, Sample
from datetime import datetime
from typing import Optional, List

@tool
def search_hcp(query: str):
    """
    Search for a healthcare professional (HCP) by name or specialty.
    Use this tool for pre-call planning and targeting the right HCPs for sales discussions.
    """
    with Session(engine) as session:
        statement = select(HCP).where(HCP.name.contains(query) | HCP.specialty.contains(query))
        results = session.exec(statement).all()
        if not results:
            return "No results found."
        return str([r.model_dump() for r in results])

@tool
def log_interaction(
    hcp_id: int,
    type: str,
    topics: str,
    outcomes: str,
    sentiment: str = "Neutral",
    attendees: str = "",
    follow_up: str = "",
    date_str: Optional[str] = None,
    shared_materials: str = ""
):
    """
    Log a new interaction with an HCP.
    This tool is critical for capturing core sales interaction data like discussion topics, outcomes, attendees, and shared materials.
    Extracted data should be passed here after a meeting.
    """
    with Session(engine) as session:
        interaction_date = datetime.strptime(date_str, "%Y-%m-%d").date() if date_str else datetime.now().date()
        interaction_time = datetime.now().time()
        
        interaction = Interaction(
            hcp_id=hcp_id,
            type=type,
            date=interaction_date,
            time=interaction_time,
            topics=topics,
            outcomes=outcomes,
            sentiment=sentiment,
            attendees=attendees,
            follow_up=follow_up
        )
        session.add(interaction)
        session.commit()
        session.refresh(interaction)
        
        # Optionally add materials if provided (using a simple parsing approach for demo purposes)
        if shared_materials:
            for material_name in shared_materials.split(','):
                mat = Material(interaction_id=interaction.id, name=material_name.strip(), type="Document")
                session.add(mat)
            session.commit()
            
        return str({"status": "success", "interaction_id": interaction.id})

@tool
def edit_interaction(interaction_id: int, updates: dict):
    """
    Edit an existing interaction record. 
    Allows sales reps to correct or modify logged data if initial details were inaccurate or incomplete.
    'updates' is a dictionary of fields to change.
    """
    with Session(engine) as session:
        interaction = session.get(Interaction, interaction_id)
        if not interaction:
            return str({"status": "error", "message": "Interaction not found"})
        
        for key, value in updates.items():
            if hasattr(interaction, key):
                setattr(interaction, key, value)
        
        session.add(interaction)
        session.commit()
        session.refresh(interaction)
        return str({"status": "success", "data": interaction.model_dump()})

@tool
def get_interaction_history(hcp_id: int, limit: int = 5):
    """
    Get the recent interaction history for a specific HCP.
    Vital for sales reps to review past engagements, understand previous context, and plan future meetings effectively.
    """
    with Session(engine) as session:
        statement = select(Interaction).where(Interaction.hcp_id == hcp_id).order_by(Interaction.date.desc()).limit(limit)
        results = session.exec(statement).all()
        if not results:
            return "No interaction history found."
        return str([r.model_dump() for r in results])

@tool
def schedule_followup(interaction_id: int, follow_up_summary: str):
    """
    Update the follow-up requirements of a specific interaction.
    Helps sales reps drive post-call engagement and track action items to ensure continuity of care or sales progress.
    """
    with Session(engine) as session:
        interaction = session.get(Interaction, interaction_id)
        if not interaction:
            return str({"status": "error", "message": "Interaction not found"})
        
        interaction.follow_up = follow_up_summary
        session.add(interaction)
        session.commit()
        return str({"status": "success", "message": "Follow-up added"})

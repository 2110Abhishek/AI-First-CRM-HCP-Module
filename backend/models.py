from sqlmodel import SQLModel, Field, Relationship
from typing import Optional, List
from datetime import datetime, date, time

class HCP(SQLModel, table=True):
    id: Optional[int] = Field(default=None, primary_key=True)
    name: str
    specialty: str
    hospital: str
    email: Optional[str] = None
    phone: Optional[str] = None
    
    interactions: List["Interaction"] = Relationship(back_populates="hcp")

class Interaction(SQLModel, table=True):
    id: Optional[int] = Field(default=None, primary_key=True)
    hcp_id: int = Field(foreign_key="hcp.id")
    type: str  # Meeting, Email, Call, Video, etc.
    date: date
    time: time
    attendees: str  # Comma separated or JSON string
    topics: str
    sentiment: str  # Positive, Neutral, Negative
    outcomes: str
    follow_up: str
    created_at: datetime = Field(default_factory=datetime.utcnow)

    hcp: HCP = Relationship(back_populates="interactions")
    materials: List["Material"] = Relationship(back_populates="interaction")
    samples: List["Sample"] = Relationship(back_populates="interaction")

class Material(SQLModel, table=True):
    id: Optional[int] = Field(default=None, primary_key=True)
    interaction_id: int = Field(foreign_key="interaction.id")
    name: str
    type: str  # Brochure, PDF, etc.

    interaction: Interaction = Relationship(back_populates="materials")

class Sample(SQLModel, table=True):
    id: Optional[int] = Field(default=None, primary_key=True)
    interaction_id: int = Field(foreign_key="interaction.id")
    name: str
    quantity: int

    interaction: Interaction = Relationship(back_populates="samples")

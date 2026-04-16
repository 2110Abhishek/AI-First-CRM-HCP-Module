import os
from sqlmodel import SQLModel, create_engine, Session
from dotenv import load_dotenv

load_dotenv()

# Fallback to SQLite if POSTGRES_URL is not provided
# Using SQLite for immediate demonstration
DATABASE_URL = os.getenv("DATABASE_URL", "sqlite:///./hcp_crm.db")

engine = create_engine(DATABASE_URL)

def create_db_and_tables():
    SQLModel.metadata.create_all(engine)

def get_session():
    with Session(engine) as session:
        yield session

import os
from sqlmodel import SQLModel, create_engine, Session
from dotenv import load_dotenv

load_dotenv()

# Use PostgreSQL by default, with SQLite fallback if not set and Postgres fails
DATABASE_URL = os.getenv("DATABASE_URL", "postgresql://user:password@localhost:5432/hcp_crm")

engine = create_engine(DATABASE_URL)

def create_db_and_tables():
    SQLModel.metadata.create_all(engine)

def get_session():
    with Session(engine) as session:
        yield session

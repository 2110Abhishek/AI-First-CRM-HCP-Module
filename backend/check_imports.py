import os
from dotenv import load_dotenv
print("Loading .env...")
load_dotenv()
print("Importing models...")
import models
print("Importing database...")
import database
print("Importing tools...")
import tools
print("Importing agent...")
import agent
print("Importing main app...")
from main import app
print("Success!")

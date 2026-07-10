import os
from typing import Annotated, TypedDict
from langgraph.graph import StateGraph, START, END
from langgraph.graph.message import add_messages
from langchain_groq import ChatGroq
from langgraph.prebuilt import ToolNode, tools_condition
from tools import search_hcp, log_interaction, edit_interaction, get_interaction_history, schedule_followup
from dotenv import load_dotenv

load_dotenv()

class State(TypedDict):
    messages: Annotated[list, add_messages]

# Initialize tools
tools = [search_hcp, log_interaction, edit_interaction, get_interaction_history, schedule_followup]
tool_node = ToolNode(tools)

# Initialize LLM
api_key = os.getenv("GROQ_API_KEY")
if not api_key or "your_groq_api_key_here" in api_key:
    # Dummy LLM for initial UI testing if no key is provided
    from langchain_core.language_models import FakeListChatModel
    llm = FakeListChatModel(responses=["Please set your `GROQ_API_KEY` in the `backend/.env` file to enable the AI features. Once set, I can help you log interactions and manage HCP data."])
else:
    llm = ChatGroq(
        model="llama-3.3-70b-versatile",
        temperature=0,
        api_key=api_key
    ).bind_tools(tools)

def call_model(state: State):
    if llm is None:
        return {"messages": [{"role": "assistant", "content": "Please set your `GROQ_API_KEY` in the `backend/.env` file to enable the AI features. Once set, I can help you log interactions and manage HCP data."}]}
    
    system_prompt = (
        "You are an AI assistant for a Life Science sales representative. "
        "Your goal is to help them log and manage interactions with Healthcare Professionals (HCPs). "
        "Use ONLY the explicitly provided tools. Do NOT invent or call external tools like 'brave_search'. "
        "To log a meeting, first use 'search_hcp' to find the HCP, then use 'log_interaction'. "
        "Extract discussion topics, sentiment, and outcomes from the input. "
        "VERY IMPORTANT: When replying to the user, speak naturally in plain text. NEVER output raw XML or tool-call tags like <function=...> in your final reply content."
    )
    messages = [{"role": "system", "content": system_prompt}] + state["messages"]
    response = llm.invoke(messages)
    return {"messages": [response]}

# Build the graph
workflow = StateGraph(State)

workflow.add_node("agent", call_model)
workflow.add_node("tools", tool_node)

workflow.add_edge(START, "agent")
workflow.add_conditional_edges("agent", tools_condition)
workflow.add_edge("tools", "agent")

agent_app = workflow.compile()

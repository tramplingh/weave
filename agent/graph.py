from dotenv import load_dotenv
load_dotenv()

from typing import TypedDict, Optional

from langchain_groq import ChatGroq
from prompts import *
from states import *
from tools import *
from langgraph.constants import END
from langgraph.graph import StateGraph
from langchain_core.globals import set_verbose, set_debug
from langchain.agents import create_agent

set_verbose(True)
set_debug(True)

llm = ChatGroq(
    model="openai/gpt-oss-120b",
    max_retries=3,
    timeout=120,
)


class AgentState(TypedDict, total=False):
    user_prompt: str
    plan: Plan
    task_plan: TaskPlan
    coder_state: CoderState
    status: str


def planner_agent(state: AgentState) -> dict:
    user_prompt = state["user_prompt"]
    response = llm.with_structured_output(Plan).invoke(planner_prompt(user_prompt))
    if response is None:
        raise ValueError("Planner did not return a valid response.")
    return {"plan": response}


def architect_agent(state: AgentState) -> dict:
    plan: Plan = state["plan"]
    response = llm.with_structured_output(TaskPlan).invoke(architect_prompt(plan))
    if response is None:
        raise ValueError("Architect did not return a valid response.")
    return {"task_plan": response}


def coder_agent(state: AgentState) -> dict:
    coder_state = state.get("coder_state")
    if coder_state is None:
        coder_state = CoderState(task_plan=state["task_plan"], current_step_idx=0)

    steps = coder_state.task_plan.implementation_steps
    if coder_state.current_step_idx >= len(steps):
        return {"coder_state": coder_state, "status": "DONE"}

    current_task = steps[coder_state.current_step_idx]
    existing_content = read_file.run(current_task.filepath)

    user_prompt = (
        f"Task: {current_task.task_description}\n"
        f"File: {current_task.filepath}\n"
        f"Existing content:\n{existing_content}\n"
        f"Use write_file(path, content) to save your changes."
    )

    coder_tools = [read_file, write_file, list_files, get_current_directory]

    react_agent = create_agent(llm, coder_tools, system_prompt=coder_system_prompt())

    react_agent.invoke({"messages": [{"role": "user", "content": user_prompt}]})

    new_content = read_file.run(current_task.filepath)
    if not new_content or new_content == existing_content:
        raise RuntimeError(
            f"Coder did not write or change {current_task.filepath} "
            f"(step {coder_state.current_step_idx + 1}/{len(steps)})"
        )

    coder_state.current_step_idx += 1
    return {"coder_state": coder_state}


graph = StateGraph(AgentState)
graph.add_node("planner", planner_agent)
graph.add_node("architect", architect_agent)
graph.add_node("coder", coder_agent)
graph.add_edge("planner", "architect")
graph.add_edge("architect", "coder")
graph.add_conditional_edges(
    "coder",
    lambda s: "END" if s.get("status") == "DONE" else "coder",
    {"END": END, "coder": "coder"},
)
graph.set_entry_point("planner")

agent = graph.compile()


if __name__ == "__main__":
    user_prompt = "create a simple calculator web application"

    result = agent.invoke(
        {"user_prompt": user_prompt},
        {"recursion_limit": 100},
    )
    print(result)
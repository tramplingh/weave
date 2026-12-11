# Weave

Weave is a Python agent that turns a natural-language app description into a small web project. It uses LangGraph to run three stages:

1. **Planner** creates the app plan and identifies the technology stack and files.
2. **Architect** converts the plan into ordered implementation tasks.
3. **Coder** reads and writes files in `generated_project/` until the implementation is complete.

The included sample workflow generates a static calculator application with HTML, CSS, and JavaScript.

## Features

- Natural-language project planning
- Structured planning and implementation tasks
- Groq-powered language model integration
- Safe file operations restricted to `generated_project/`
- Iterative coding with LangGraph
- Static HTML, CSS, and JavaScript output

## Technology

- Python 3.13+
- uv for dependency and environment management
- LangGraph and LangChain
- Groq chat models
- Pydantic
- python-dotenv

## Project Structure

```text
weave/
├── agent/
│   ├── graph.py       # LangGraph workflow and agent entry point
│   ├── ping.py        # Small Groq connectivity check
│   ├── prompts.py     # Planner, architect, and coder prompts
│   ├── states.py      # Pydantic state models
│   └── tools.py       # Restricted project file tools
├── generated_project/ # Generated application output
├── src/weave/         # Installable `weave` package
├── .env.example       # Environment variable template
├── pyproject.toml     # Project metadata and dependencies
└── uv.lock            # Reproducible dependency lock
```

## Prerequisites

- Python 3.13 or newer
- [uv](https://docs.astral.sh/uv/)
- A Groq API key

## Setup

Clone the repository and enter the project directory:

```powershell
git clone <your-repository-url>
cd weave
```

Create the local environment and install dependencies:

```powershell
uv sync
```

Create a `.env` file from the example:

```powershell
Copy-Item .env.example .env
```

Add your key to `.env`:

```dotenv
GROQ_API_KEY=your_groq_api_key_here
```

## Usage

Run the default calculator-generation workflow:

```powershell
uv run python agent/graph.py
```

The agent creates or updates files in `generated_project/`. Open `generated_project/index.html` in a browser to view the result.

To test API connectivity:

```powershell
uv run python agent/ping.py
```

To invoke the packaged entry point:

```powershell
uv run weave
```

## Customizing the Request

Edit the `user_prompt` value in `agent/graph.py`:

```python
user_prompt = "create a simple calculator web application"
```

Replace it with another app description, then run the workflow again.

## Configuration

| Variable | Required | Description |
|---|---:|---|
| `GROQ_API_KEY` | Yes | API key used by LangChain's Groq integration |

Keep `.env` private. Never commit API keys or credentials.

## Development

Update dependencies with uv:

```powershell
uv add <package-name>
```

Re-run dependency synchronization after changing `pyproject.toml` or `uv.lock`:

```powershell
uv sync
```

## Git Ignore Policy

This repository ignores Python bytecode, virtual environments, build output, test coverage reports, IDE state, OS metadata, logs, and local secrets. `.env.example` is retained as a safe configuration template.

Before your first commit, check that no secrets or local environments are staged:

```powershell
git status
git check-ignore -v .venv .env
```

If a secret was previously committed, rotating it is the only reliable fix; removing it from later commits does not invalidate the exposed credential.

## Troubleshooting

- **Missing API key:** confirm `.env` exists and contains `GROQ_API_KEY`.
- **Python version mismatch:** run `uv python install 3.13` or use a compatible installed Python version.
- **Import errors:** run `uv sync` from the repository root.
- **Generated files not changing:** confirm the agent process has finished and inspect `generated_project/`.
- **File operation blocked:** project file paths are intentionally restricted to `generated_project/`.

## Contributing

1. Create a feature branch.
2. Keep generated output reproducible and do not commit local credentials.
3. Test the agent and generated application before opening a pull request.
4. Describe setup or model behavior changes in the README.

## License

No license is currently specified. Add a `LICENSE` file before distributing or accepting contributions under a license.
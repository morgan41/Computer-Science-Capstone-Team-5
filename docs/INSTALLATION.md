# Installation and staging

Prerequisites: Python 3.11+, Node.js 20+ and npm. From the repository root:

```sh
cd backend
python3 -m venv .venv
source .venv/bin/activate
python -m pip install -r requirements-dev.txt
uvicorn app.main:app --reload
```

Windows activation: `.venv\Scripts\activate` instead of `source`. In a second terminal from the repository root:

```sh
cd frontend
npm install
npm run dev
```

Visit http://localhost:5173. API docs: http://localhost:8000/docs. `VITE_API_URL` can override the API base URL at build time; remote development origins must be explicitly configured in backend CORS. Do not expose the development server publicly.

## Integrated staging release

Stop the development backend, build the frontend (`cd frontend && npm run build`), then restart the backend from `backend` with `uvicorn app.main:app --host 127.0.0.1 --port 8000`. Open http://127.0.0.1:8000. The backend serves the built frontend and API from the same origin. A build must exist before starting the backend. The GitHub workflow performs this staging procedure on an ephemeral runner and uploads a staged application artifact. This is not a persistent hosted deployment.

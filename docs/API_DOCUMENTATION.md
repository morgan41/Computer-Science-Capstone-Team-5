# API contract

Interactive OpenAPI documentation: `/docs`; machine-readable schema: `/openapi.json`.

| Method | Path | Behavior |
|---|---|---|
| GET | `/api/health` | 200, status `ok`, mode `synthetic demo` |
| POST | `/api/forecast` | 200 with seven daily forecast rows; 422 for invalid request; 503 if training data is empty |

Example request:
```json
{"department":"General Care","available_staff":9,"hours_per_staff":8}
```

Defaults are General Care, 9 staff and 8 hours. Staff is an integer 0–1000; hours is a positive number no greater than 24. Department is a string 1–100 characters; the UI fixes it to General Care. The backend echoes the department but does not train distinct models for other departments.

Response object contains `department`, `disclaimer`, `method` (strings) and `forecast` (seven rows). Each row contains `date` (ISO date), `patients` (integer), `required_hours` and `capacity_hours` (nonnegative numbers), `utilization_pct` (number or null), and `risk` (Low, Moderate or High). Dates start on the server's current local date. Zero capacity returns null utilization and High risk. Validation errors use FastAPI's `detail` field. The frontend checks response shape and handles failed requests without retaining old results.

Local CORS origins: localhost:5173 and 127.0.0.1:5173. Same-origin staging needs no cross-origin configuration. No authentication is implemented; use synthetic data only.

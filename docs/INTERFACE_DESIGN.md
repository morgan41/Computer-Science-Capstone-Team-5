# Interface design and integration

React manages the scenario inputs, loading, error and forecast state. Vite bundles the UI. `frontend/src/forecast.js` isolates input checks, response validation and summary calculations from rendering; `forecast.test.js` covers these helpers with Node's test runner. `main.jsx` sends JSON to FastAPI, validates the response before rendering and displays risk labels, daily results and seven-day totals. `style.css` provides responsive layouts, visible focus indicators and scrollable tables. Risk is conveyed by text as well as color. Loading and errors are announced using status/alert roles. These are accessibility improvements, not a claim of formal WCAG conformance.

FastAPI validates input using Pydantic. Synthetic CSV observations feed a cached scikit-learn linear regression model; weekday average patient volume and weekday predict required hours. Capacity and illustrative utilization thresholds determine risk. No actual employee burnout is predicted. The system does not persist user scenarios. PostgreSQL and authentication are outside the implemented scope.

Data flow: scenario form → POST forecast → validation → cached regression and risk calculation → JSON response → response checks → summary and table. The integrated staging build uses same-origin HTTP.

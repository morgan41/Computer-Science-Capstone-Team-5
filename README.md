# CareBalance AI — Final Course Release

**Team 5 | CMSC 495 – Computer Science Capstone | UMGC**

## Project Overview

CareBalance AI is an educational prototype that uses synthetic staffing data to generate seven-day staffing demand forecasts and illustrative workload risk estimates for one department.

The application integrates a React frontend, FastAPI backend, and a scikit-learn linear regression model to demonstrate AI-assisted healthcare staffing analysis.

No real patient or employee data is used. The workload risk indicator is not a validated burnout prediction.

## Final Release Status

- Release date: December 6, 2026
- Final pull request: #6
- Final application merge commit: 56c6d2e
- Release branch: main
- Peer review approvals: 2
- Final post-merge verification: GitHub Actions workflow #34
- Automated verification status: Passed
- Integrated staging status: Passed
- Manual browser acceptance testing: 8/8 passed during release candidate verification

The application has been successfully integrated, peer reviewed, merged into main, and verified through the automated CI/CD pipeline.

## Application Features

- Seven-day AI-assisted staffing demand forecasts.
- Configurable available staffing and working hours.
- Estimated required staffing hours.
- Available staffing capacity calculations.
- Illustrative workload risk classifications.
- Forecast summaries and daily results.
- Input validation and error handling.
- Responsive interface with keyboard navigation support.
- Responsible AI and educational-use disclosures.
- Automated testing and integrated staging verification.

## System Architecture

| Component | Technology |
|---|---|
| Frontend | React and Vite |
| Backend | FastAPI |
| Input validation | Pydantic |
| AI component | scikit-learn linear regression |
| Training data | Synthetic CSV observations |
| Version control | Git and GitHub |
| CI/CD | GitHub Actions |
| Forecast period | Seven days |
| Department scope | General Care |

The frontend sends staffing information to the backend API. The backend uses the trained regression model to estimate required staffing hours and calculate illustrative workload risk.

The regression model is cached to avoid unnecessary retraining during forecast requests.

### API Endpoints

| Method | Endpoint | Purpose |
|---|---|---|
| GET | /api/health | Verify backend availability |
| POST | /api/forecast | Generate a seven-day staffing forecast |

Additional endpoint information is available in the [API documentation](docs/API_DOCUMENTATION.md).

## Repository Organization

```text
.github/workflows/    Automated CI/CD workflows
backend/              FastAPI backend, model, data, and tests
frontend/             React interface and frontend tests
scripts/              Benchmarking and verification scripts
docs/                 Technical and user documentation
docs/evidence/        Testing and CI/CD verification evidence
README.md             Project overview and setup instructions
```

## Installation and Setup

### Requirements

- Python 3.11 or newer
- Node.js 20 or newer
- npm
- Git, if cloning the repository

### Clone the Repository

```bash
git clone https://github.com/morgan41/Computer-Science-Capstone-Team-5.git
cd Computer-Science-Capstone-Team-5
```

### Run the Backend

Open a terminal in the `backend` directory.

Create a virtual environment:

```bash
python -m venv .venv
```

On Windows:

```bash
.venv\Scripts\activate
```

On macOS or Linux:

```bash
source .venv/bin/activate
```

Install dependencies:

```bash
pip install -r requirements-dev.txt
```

Start the backend:

```bash
uvicorn app.main:app --reload
```

Interactive API documentation:

http://localhost:8000/docs

### Run the Frontend

Open a second terminal in the `frontend` directory.

Install dependencies:

```bash
npm install
```

Start the application:

```bash
npm run dev
```

Open http://localhost:5173.

Enter the available staffing and working hours, then select **Generate forecast**.

Additional installation and integrated staging instructions are available in the [installation guide](docs/INSTALLATION.md).

## Testing and CI/CD

The GitHub Actions pipeline automates:

- Backend automated testing.
- Backend statement coverage verification.
- API performance benchmarking.
- Frontend automated logic testing.
- Frontend application compilation.
- Integrated application staging.
- HTTP smoke testing.
- Verification artifact generation.

### Final Verification Results

| Verification metric | Result |
|---|---|
| Backend automated tests | 15/15 passed |
| Backend statement coverage | 93.75% |
| Required coverage threshold | 90% |
| Frontend automated testing step | Passed |
| API benchmark requests | 100/100 successful |
| Median warm API response time | 3.09 ms |
| 95th percentile API response time | 3.90 ms |
| Frontend application build | Passed |
| Integrated staging | Passed |
| HTTP smoke testing | Passed |
| Final CI/CD workflow duration | 46 seconds |
| Generated verification artifacts | 2 |

These results were obtained from final post-merge GitHub Actions workflow #34.

Earlier release candidate verification also documented:

- Frontend logic tests: 4/4 passed.
- Total automated tests: 19/19 passed.
- Manual browser acceptance tests: 8/8 passed.

Performance measurements represent sequential in-process API requests rather than production network latency or concurrent-user throughput.

### Run Automated Tests Locally

From the `backend` directory:

```bash
python -m pytest tests -q
```

From the `frontend` directory:

```bash
npm test
npm run build
```

### Verification Evidence

- [Final post-merge verification reports](docs/evidence/final-workflow-34/)
- [GitHub Actions workflow history](https://github.com/morgan41/Computer-Science-Capstone-Team-5/actions)
- [Final pull request and peer review approvals](https://github.com/morgan41/Computer-Science-Capstone-Team-5/pull/6)
- [Testing and reliability report](docs/TESTING_REPORT.md)
- [Performance report](docs/PERFORMANCE_REPORT.md)
- [CI/CD evidence](docs/CI_CD_EVIDENCE.md)

## Integrated Application Delivery

The CI/CD pipeline successfully builds and stages the integrated React and FastAPI application in an ephemeral verification environment.

The final workflow generates two downloadable artifacts:

- `staged-application`: Integrated application files.
- `verification-reports`: Automated testing, coverage, benchmarking, staging, and smoke test evidence.

The integrated application was also successfully launched and manually tested using Safari on macOS during release candidate verification.

Persistent production deployment and production infrastructure monitoring are not configured.

## Model Evaluation and Responsible AI

The current model uses linear regression trained on synthetic staffing observations.

Model performance has not yet been validated against real historical staffing outcomes.

Future evaluation should compare forecast accuracy against an appropriate historical baseline using Mean Absolute Error (MAE) and held-out evaluation data.

MAE measures the average absolute difference between predicted and actual values.

The model should demonstrate measurable improvement over an appropriate baseline before being considered for further operational evaluation.

### Workload Risk Classifications

| Classification | Utilization threshold |
|---|---|
| Low | Below 85% |
| Moderate | 85% to below 100% |
| High | 100% or greater, or no available staffing capacity |

These thresholds are illustrative, have not been clinically validated, and do not measure employee burnout.

Human oversight, independent model validation, and evaluation of potential bias would be essential before considering any real-world application.

## Security and Privacy

Authentication and user authorization are not implemented.

The application must not be used with real patient, employee, or other sensitive information.

Only synthetic data is permitted during development and testing.

The backend restricts cross-origin browser requests through CORS configuration to approved local development origins. CORS is not a replacement for authentication.

Input validation is implemented using Pydantic.

Before any production deployment, authentication, authorization, data protection, infrastructure security, and independent security testing must be implemented.

## Known Limitations

1. The application uses synthetic data rather than real staffing records.
2. Authentication and authorization are not implemented.
3. PostgreSQL database integration is not included in the current release.
4. The forecasting model has not undergone formal accuracy evaluation.
5. Workload risk thresholds are illustrative.
6. Automated testing does not yet cover the complete browser experience.
7. Persistent production deployment and monitoring are not configured.
8. The application currently supports one department.
9. Production-scale concurrent-user testing has not been completed.
10. Formal accessibility and cross-browser compatibility audits remain outstanding.

## Peer Review and Continuous Improvement

The Alpha implementation was reviewed for code readability, security, performance, integration compatibility, and documentation.

The reviewer recommended:

1. Caching the regression model to improve performance.
2. Separating forecasting, data processing, and API routes into smaller modules.
3. Documenting missing authentication and protecting sensitive information.
4. Expanding automated integration and error handling tests.
5. Documenting model evaluation criteria and technical debt priorities.

The final release incorporated additional automated testing, frontend logic validation, performance benchmarking, integrated staging, and expanded documentation.

Final pull request #6 received two peer review approvals before being successfully merged into main.

## Technical Debt Mitigation Plan

### Completed Improvements

- Cache the trained regression model to reduce repeated training.
- Add automated CORS testing.
- Improve documentation of security limitations and synthetic data requirements.
- Document model evaluation criteria and current limitations.
- Expand backend automated testing and error handling verification.
- Add frontend automated logic testing.
- Establish a 90% backend statement coverage threshold.
- Implement API performance benchmarking.
- Implement integrated staging and HTTP smoke testing.
- Preserve final verification reports within the repository.

### Recommended Next Development Phase

- Further separate data processing, forecasting logic, and API routes into smaller modules.
- Expand automated browser end-to-end testing.
- Evaluate forecasting accuracy using MAE and an appropriate baseline.
- Conduct formal accessibility and cross-browser compatibility testing.
- Conduct concurrent-user performance and scalability testing.
- Address dependency and CI/CD action deprecation warnings.

### Future Development

- Implement authentication and authorization.
- Integrate PostgreSQL for persistent data storage.
- Add production monitoring and automated deployment.
- Expand forecasting to additional departments.
- Improve dashboard and reporting capabilities.
- Conduct independent security and model validation.

## Project Documentation

| Document | Description |
|---|---|
| [Installation and staging](docs/INSTALLATION.md) | Application setup and integrated staging instructions |
| [User guide](docs/USER_GUIDE.md) | Application usage and forecast interpretation |
| [API documentation](docs/API_DOCUMENTATION.md) | API endpoints, inputs, outputs, and validation |
| [Interface design](docs/INTERFACE_DESIGN.md) | User interface design and implementation |
| [Testing report](docs/TESTING_REPORT.md) | Automated and manual acceptance testing |
| [Performance report](docs/PERFORMANCE_REPORT.md) | Benchmark results and system limitations |
| [CI/CD evidence](docs/CI_CD_EVIDENCE.md) | Automated workflows, staging, and release verification |
| [Team contributions](docs/CONTRIBUTIONS.md) | Team responsibilities and project contributions |

## Project Team

| Team member | Role |
|---|---|
| Morgan Notaro | Lead Architect |
| Tofie Ogunlade | Integration Lead |
| Michael Panameno | Interface Designer |

Detailed individual contributions are documented in the [team contributions report](docs/CONTRIBUTIONS.md).

## Final Assessment

CareBalance AI demonstrates a functional, integrated AI-assisted staffing forecasting application supported by automated testing, code coverage verification, performance benchmarking, manual browser acceptance testing, peer review, version control, and CI/CD verification.

The final application release has been successfully merged into main and verified through GitHub Actions workflow #34.

The results support academic release readiness within the tested environment.

**CareBalance AI remains an educational prototype and must not be used for actual clinical, staffing, or employee management decisions.**

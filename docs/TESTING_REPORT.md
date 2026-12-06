# Testing and Reliability Report

## Project Information

- Project: CareBalance AI
- Team: Team 5
- Course: CMSC 495 – Computer Science Capstone
- Final verification date: December 5, 2026
- Pull request: #6 – Unit 8 Final Interface Design and System Delivery

## Testing Methodology

The testing strategy combines automated backend testing, frontend logic testing, API contract validation, performance benchmarking, integrated staging verification, and manual browser-based acceptance testing.

The November 17 baseline contained 13 passing backend tests. The final release candidate expanded this testing framework with additional capacity and risk consistency checks, disallowed-origin checks, and four frontend logic tests.

## Automated Testing Results

| Metric | Result |
|---|---|
| Backend tests | 15/15 passed |
| Frontend logic tests | 4/4 passed |
| Total automated tests | 19/19 passed |
| Backend statement coverage | 93.75% |
| Required CI coverage threshold | 90% |
| Backend statements covered | 60 of 64 |
| API benchmark requests | 100/100 successful |
| Frontend build | Passed |
| Integrated staging smoke test | Passed |

All automated verification activities completed successfully in GitHub Actions workflow #24.

### Backend Testing Coverage

Backend tests address:

- API health endpoint availability.
- Forecast response structure and data validation.
- Seven-day forecast consistency.
- Consecutive forecast dates.
- Invalid input and boundary conditions.
- Zero staffing and nullable utilization.
- Staffing capacity and workload risk consistency.
- Allowed and disallowed CORS origins.

### Frontend Testing Coverage

Frontend logic tests address:

- Valid staffing scenarios.
- Invalid staffing scenarios.
- Zero-capacity forecast summaries.
- Malformed API responses.

Backend statement coverage does not represent frontend coverage or total-system coverage.

## Manual Browser Acceptance Testing

Manual acceptance testing was performed by Michael Panameno on December 5, 2026, using Safari on macOS.

The integrated application artifact from GitHub Actions workflow #24, commit 1e064f7, was launched locally using FastAPI to serve the compiled React frontend.

### Acceptance Test Results

| ID | Test | Observed result | Status |
|---|---|---|---|
| AT-01 | Normal staffing forecast | Seven forecast days generated with nine staff and eight working hours. Total capacity was 504 hours, required hours were 412.8, and zero days were classified as high risk. | Passed |
| AT-02 | Zero staffing scenario | All seven days were classified as high risk. Capacity was zero and utilization displayed N/A. | Passed |
| AT-03 | Invalid input validation | Negative staffing input was rejected with a browser validation message. | Passed |
| AT-04 | Stale forecast handling | Previous forecast results cleared immediately when staffing inputs changed. | Passed |
| AT-05 | Responsive design | Interface controls adapted to a narrower browser window, and horizontal table scrolling provided access to risk classifications. | Passed |
| AT-06 | Keyboard navigation | Safari Option+Tab navigation and Spacebar activation supported keyboard-based forecast generation. | Passed |
| AT-07 | Responsible AI disclosure | Educational-use and synthetic-data disclaimers remained visible. | Passed |
| AT-08 | Backend error handling | Stopping the backend and requesting another forecast produced a visible connection error without crashing the frontend. | Passed |

All eight manual acceptance tests passed within the tested browser environment.

## Browser Acceptance Evidence

- [Normal staffing forecast](evidence/acceptance-normal-forecast.png)
- [Zero staffing scenario](evidence/acceptance-zero-staffing.png)
- [Invalid input validation](evidence/acceptance-invalid-input.png)
- [Responsive interface](evidence/acceptance-responsive-design.png)
- [Backend connection error](evidence/acceptance-backend-error.png)

Keyboard navigation and stale forecast clearing were manually verified.

Screenshots may be cropped or privacy-redacted to exclude unrelated desktop information without altering application results.

## Automated Verification Evidence

- [GitHub Actions workflow #24](https://github.com/morgan41/Computer-Science-Capstone-Team-5/actions/runs/47583490685)
- [Workflow summary](evidence/final-workflow-summary.png)
- [Completed verification steps](evidence/final-workflow-steps.png)
- [Local backend testing output](evidence/backend-tests.txt)
- [Local backend coverage output](evidence/backend-coverage.txt)
- [Local frontend testing output](evidence/frontend-tests.txt)
- [Local API benchmark report](evidence/benchmark.json)

## Reproducing Automated Tests

Run the following commands from the repository root after installing the required dependencies:

```sh
PYTHONPATH=backend python -m coverage run --source=backend/app -m pytest backend/tests -q
python -m coverage report -m
cd frontend && npm test
```

## Non-Blocking Observations

- A Starlette TestClient dependency deprecation warning was observed during automated testing.
- GitHub Actions reported a Node.js 20 deprecation warning.
- A missing favicon generated an HTTP 404 response during local browser testing.
- An initial staging connection attempt occurred before the application server was ready. Subsequent HTTP smoke checks passed successfully.

These observations did not prevent successful completion of the tested application workflows.

## Testing Limitations and Future Improvements

- Automated browser end-to-end testing has not been implemented.
- Keyboard navigation was manually tested, but a formal accessibility compliance audit has not been completed.
- Cross-browser and mobile-device compatibility require additional testing.
- Production-scale load testing and concurrent-user performance testing remain outstanding.
- Production authentication, authorization, and infrastructure security require further implementation and verification.
- Forecast accuracy and workload risk classifications have not been validated against real clinical or staffing data.
- Integrated staging verification does not establish persistent production deployment.

## Final Assessment

The tested CareBalance AI release candidate successfully completed 19 automated tests and eight manual browser acceptance tests. Backend statement coverage exceeded the established 90% CI threshold, and integrated staging verification demonstrated successful communication between the frontend and backend.

The results support academic release readiness within the tested environment, subject to final peer approval and merge confirmation.

CareBalance AI remains an educational prototype using synthetic data and must not be used for actual clinical, staffing, or employee management decisions.

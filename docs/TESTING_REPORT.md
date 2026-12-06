# Testing and Reliability Report

## Project Information

- Project: CareBalance AI
- Team: Team 5
- Course: CMSC 495 – Computer Science Capstone
- Final verification date: December 6, 2026
- Pull request: #6 – Unit 8 Final Interface Design and System Delivery
- Final merge commit: 56c6d2e
- Final post-merge verification: GitHub Actions workflow #34
- Release status: Peer approved, merged into main, and successfully verified.

## Testing Methodology

The testing strategy combines automated backend testing, frontend logic testing, API contract validation, performance benchmarking, integrated staging verification, and manual browser-based acceptance testing.

The November 17 baseline contained 13 passing backend tests. The final release candidate expanded this testing framework with additional capacity and risk consistency checks, disallowed-origin checks, and four frontend logic tests.

Following final peer approval and the successful merge of pull request #6, GitHub Actions workflow #34 repeated automated verification against the main branch.

## Final Automated Testing Results

| Metric | Result |
|---|---|
| Backend tests | 15/15 passed |
| Backend statement coverage | 93.75% |
| Required CI coverage threshold | 90% |
| Backend statements covered | 60 of 64 |
| API benchmark requests | 100/100 successful |
| Frontend automated testing step | Passed |
| Frontend build | Passed |
| Integrated staging smoke test | Passed |
| Complete CI/CD workflow | Passed |
| CI/CD workflow duration | 46 seconds |
| Verification and staging job duration | 43 seconds |

All automated verification activities completed successfully in final post-merge GitHub Actions workflow #34.

The final verification reports are preserved in the repository under docs/evidence/final-workflow-34.

### Historical Release Candidate Testing

GitHub Actions workflow #24 documented the following automated testing results before the final merge:

- Backend tests: 15/15 passed.
- Frontend logic tests: 4/4 passed.
- Total automated tests: 19/19 passed.
- Backend statement coverage: 93.75%.
- Integrated staging smoke test: Passed.

The final post-merge workflow also successfully completed frontend testing. However, its downloadable verification reports do not contain a separate frontend test count.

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

All eight manual acceptance tests passed within the tested browser environment during release candidate verification.

## Browser Acceptance Evidence

- [Normal staffing forecast](evidence/acceptance-normal-forecast.png)
- [Zero staffing scenario](evidence/acceptance-zero-staffing.png)
- [Invalid input validation](evidence/acceptance-invalid-input.png)
- [Responsive interface](evidence/acceptance-responsive-design.png)
- [Backend connection error](evidence/acceptance-backend-error.png)

Keyboard navigation and stale forecast clearing were manually verified.

Screenshots may be cropped or privacy-redacted to exclude unrelated desktop information without altering application results.

## Final Automated Verification Evidence

- [Final post-merge verification reports](evidence/final-workflow-34/)
- [Backend automated test results](evidence/final-workflow-34/backend-tests.txt)
- [Backend statement coverage report](evidence/final-workflow-34/coverage.txt)
- [Machine-readable coverage report](evidence/final-workflow-34/coverage.xml)
- [API performance benchmark](evidence/final-workflow-34/benchmark.json)
- [Integrated smoke test results](evidence/final-workflow-34/smoke.txt)
- [Integrated staging log](evidence/final-workflow-34/staging.log)
- [GitHub Actions workflow history](https://github.com/morgan41/Computer-Science-Capstone-Team-5/actions)
- [Pull request #6 and peer review approvals](https://github.com/morgan41/Computer-Science-Capstone-Team-5/pull/6)
- [Performance report](PERFORMANCE_REPORT.md)
- [CI/CD verification report](CI_CD_EVIDENCE.md)

## Historical Automated Verification Evidence

- [GitHub Actions workflow #24](https://github.com/morgan41/Computer-Science-Capstone-Team-5/actions/runs/47583490685)
- [Earlier workflow summary](evidence/Final-workflow-summary.png)
- [Earlier completed verification steps](evidence/final-workflow-steps.png)
- [Local backend testing output](evidence/backend-tests.txt)
- [Local backend coverage output](evidence/backend-coverage.txt)
- [Local frontend testing output](evidence/frontend-tests.txt)
- [Local API benchmark report](evidence/benchmark.json)

Historical verification evidence is retained for traceability and comparison with the final post-merge results.

## Code Review and Release Verification

Pull request #6 received two peer review approvals before being merged into the main branch.

Following the merge, GitHub Actions workflow #34 successfully completed:

- Backend automated testing and coverage verification.
- API performance benchmarking.
- Frontend automated testing.
- Frontend application building.
- Integrated application staging.
- HTTP smoke testing.
- Verification artifact generation.

The successful post-merge workflow confirms that the integrated academic release passed its automated verification process.

## Reproducing Automated Tests

Run the following commands from the repository root after installing the required dependencies:

```sh
PYTHONPATH=backend python -m coverage run --source=backend/app -m pytest backend/tests -q
python -m coverage report -m
cd frontend && npm test
```

## Non-Blocking Observations

- A Starlette TestClient dependency deprecation warning was observed during earlier automated testing.
- GitHub Actions reported a Node.js 20 deprecation warning, including during final workflow #34.
- A missing favicon generated an HTTP 404 response during local browser testing.
- An initial staging connection attempt occurred before the application server was ready. Subsequent HTTP smoke checks passed successfully.

These observations did not prevent successful completion of the tested application workflows.

Dependency and CI/CD action updates should be considered during future maintenance.

## Testing Limitations and Future Improvements

- Automated browser end-to-end testing has not been implemented.
- Keyboard navigation was manually tested, but a formal accessibility compliance audit has not been completed.
- Cross-browser and mobile-device compatibility require additional testing.
- Production-scale load testing and concurrent-user performance testing remain outstanding.
- Production authentication, authorization, and infrastructure security require further implementation and verification.
- Forecast accuracy and workload risk classifications have not been validated against real clinical or staffing data.
- Integrated staging verification does not establish persistent production deployment.

## Final Assessment

The CareBalance AI release candidate successfully completed 19 automated tests and eight manual browser acceptance tests.

Following two peer review approvals and the successful merge of pull request #6 into the main branch, final GitHub Actions workflow #34 completed successfully.

Final backend verification confirmed 15 passing tests and 93.75% statement coverage, exceeding the established 90% CI threshold. Frontend testing, application building, integrated staging, and HTTP smoke testing also completed successfully.

The final verification reports are preserved within the repository to support reproducibility, traceability, and academic assessment.

The results support academic release readiness within the tested environment.

CareBalance AI remains an educational prototype using synthetic data and must not be used for actual clinical, staffing, or employee management decisions.

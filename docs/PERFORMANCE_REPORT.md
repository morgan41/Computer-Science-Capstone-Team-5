# Performance Report and System Limitations

## Project Information

- Project: CareBalance AI
- Team: Team 5
- Course: CMSC 495 – Computer Science Capstone
- Final verification date: December 6, 2026
- Pull request: #6 – Unit 8 Final Interface Design and System Delivery
- Final merge commit: 56c6d2e
- Final post-merge verification: GitHub Actions workflow #34
- Release status: Peer approved, merged into main, and successfully verified.

## Performance Testing Methodology

The API performance benchmark evaluates the responsiveness of the FastAPI forecasting endpoint using the integrated machine learning model and synthetic staffing data.

The benchmark measures the first request followed by 100 sequential warm in-process requests using FastAPI TestClient.

The test scenario uses:

- Available staff: 9
- Hours per staff member: 8
- Forecast period: 7 days
- Warm API requests: 100

Each warm request is verified for an HTTP 200 response and seven forecast rows.

The cached machine learning model avoids unnecessary retraining during individual API requests.

## Final Performance Results

The following measurements were obtained from GitHub Actions workflow #34 following the successful merge of pull request #6 into the main branch at commit 56c6d2e.

| Performance metric | Result |
|---|---|
| First request response time | 11.29 ms |
| Median warm request response time | 3.09 ms |
| 95th percentile response time | 3.90 ms |
| Maximum warm request response time | 4.11 ms |
| Successful warm requests | 100/100 |
| Warm request success rate | 100% |
| Complete CI/CD workflow duration | 46 seconds |
| Verification and staging job duration | 43 seconds |

The results demonstrate successful request processing and consistent API responsiveness within the tested environment.

## Performance Interpretation

The median warm request response time of 3.09 milliseconds demonstrates efficient in-process forecast generation under the tested sequential workload.

The first request required additional processing time compared with subsequent warm requests.

These measurements represent API processing and test-client overhead. They do not represent browser rendering time, external network latency, concurrent throughput, or production infrastructure performance.

Earlier benchmark executions produced different response times. Such variation is expected across execution environments.

## Historical Benchmark Comparison

| Performance metric | Workflow #24 | Final workflow #34 |
|---|---|---|
| First request | 7.03 ms | 11.29 ms |
| Median warm request | 2.06 ms | 3.09 ms |
| 95th percentile | 2.26 ms | 3.90 ms |
| Maximum warm request | 2.67 ms | 4.11 ms |
| Successful warm requests | 100/100 | 100/100 |
| CI/CD workflow duration | 53 seconds | 46 seconds |
| Verification and staging duration | 50 seconds | 43 seconds |

Both workflows successfully processed all benchmark requests. Differences in execution times reflect observed run-to-run variation and do not independently establish a performance regression or improvement.

Workflow #34 serves as the final post-merge verification baseline for the academic release.

## Supporting Verification Results

- Backend automated tests: 15/15 passed.
- Backend statement coverage: 93.75%.
- Frontend automated testing step: Passed.
- Integrated staging smoke test: Passed.
- Frontend application build: Passed.
- Final CI/CD workflow: Passed.
- Peer review approvals: Two.
- Pull request #6: Successfully merged into main.

Earlier release candidate verification also documented:

- Frontend logic tests: 4/4 passed.
- Manual browser acceptance tests: 8/8 passed.

These results support the reliability of the tested academic release.

## Final Performance Evidence

- [Final post-merge verification reports](evidence/final-workflow-34/)
- [Final API benchmark results](evidence/final-workflow-34/benchmark.json)
- [Final backend test results](evidence/final-workflow-34/backend-tests.txt)
- [Final backend coverage report](evidence/final-workflow-34/coverage.txt)
- [Machine-readable coverage report](evidence/final-workflow-34/coverage.xml)
- [Integrated smoke test results](evidence/final-workflow-34/smoke.txt)
- [Integrated staging log](evidence/final-workflow-34/staging.log)
- [Pull request #6 and peer reviews](https://github.com/morgan41/Computer-Science-Capstone-Team-5/pull/6)
- [GitHub Actions workflow history](https://github.com/morgan41/Computer-Science-Capstone-Team-5/actions)
- [Testing and reliability report](TESTING_REPORT.md)
- [CI/CD verification report](CI_CD_EVIDENCE.md)

## Historical Performance Evidence

- [GitHub Actions workflow #24 and verification artifacts](https://github.com/morgan41/Computer-Science-Capstone-Team-5/actions/runs/47583490685)
- [Earlier workflow summary](evidence/Final-workflow-summary.png)
- [Earlier verification steps](evidence/final-workflow-steps.png)
- [Earlier local benchmark results](evidence/benchmark.json)

The original benchmark files and screenshots are retained for historical traceability. Final post-merge measurements are stored separately in the final-workflow-34 evidence directory.

## Reproducing the Benchmark

Run the following command from the repository root after installing the required dependencies:

```bash
PYTHONPATH=backend python scripts/benchmark.py
```

Results may vary depending on hardware, operating system, dependencies, and execution environment.

## Scalability Limitations

- The benchmark evaluates sequential requests rather than concurrent users.
- Production-scale load and stress testing have not been completed.
- Database scalability and distributed infrastructure performance have not been established.
- Persistent production hosting, availability monitoring, and disaster recovery have not been verified.

Future performance testing should evaluate concurrent workloads, throughput, resource utilization, and percentile response times under realistic deployment conditions.

## Security Limitations

The application includes input validation, API response validation, and CORS testing.

However, production readiness would require additional security controls, including:

- Authentication and role-based authorization.
- Secure production infrastructure configuration.
- Rate limiting and abuse prevention.
- Dependency vulnerability monitoring.
- Security logging and operational monitoring.
- Independent security testing.

Successful functional testing does not establish comprehensive security assurance.

## AI and Ethical Limitations

- The forecasting model uses synthetic patient volume and staffing data.
- Forecast accuracy has not been independently validated against real healthcare operations.
- Workload risk classifications are illustrative and are not clinically validated burnout predictions.
- Potential bias and generalizability require further evaluation using appropriate, representative datasets.
- Future model evaluation should include held-out data, baseline comparisons, and appropriate prediction error metrics.
- Human oversight would be essential before considering any real-world application.

## Deployment Limitations

The CI/CD workflow successfully builds and stages the integrated application and performs HTTP smoke testing in an ephemeral verification environment.

The staged application was also successfully tested locally using Safari on macOS during release candidate verification.

Final post-merge workflow #34 successfully completed automated testing, application building, integrated staging, smoke testing, and verification artifact generation.

These activities demonstrate integrated application delivery but do not constitute persistent production deployment.

## Final Assessment

CareBalance AI demonstrated successful automated testing, consistent in-process API performance, integrated staging verification, and browser-based acceptance testing.

Pull request #6 received two peer review approvals and was successfully merged into the main branch. Final post-merge workflow #34 completed successfully, and its verification reports are preserved within the repository.

The results support academic release readiness within the tested environment.

CareBalance AI remains an educational prototype and must not be used for actual clinical, staffing, or employee management decisions.

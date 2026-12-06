# Performance Report and System Limitations

## Project Information

- Project: CareBalance AI
- Team: Team 5
- Course: CMSC 495 – Computer Science Capstone
- Verification date: December 5, 2026
- Pull request: #6 – Unit 8 Final Interface Design and System Delivery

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

The following measurements were obtained from GitHub Actions workflow #24 at commit 1e064f7.

| Performance metric | Result |
|---|---|
| First request response time | 7.03 ms |
| Median warm request response time | 2.06 ms |
| 95th percentile response time | 2.26 ms |
| Maximum warm request response time | 2.67 ms |
| Successful warm requests | 100/100 |
| Warm request success rate | 100% |
| Complete CI/CD workflow duration | 53 seconds |
| Verification and staging job duration | 50 seconds |

The results demonstrate consistent API responsiveness and successful request processing within the tested environment.

## Performance Interpretation

The median warm request response time of 2.06 milliseconds demonstrates efficient in-process forecast generation under the tested sequential workload.

The first request required additional processing time compared with subsequent warm requests.

These measurements represent API processing and test-client overhead. They do not represent browser rendering time, external network latency, concurrent throughput, or production infrastructure performance.

Earlier benchmark executions produced different response times. Such variation is expected across execution environments. The results in this report specifically reference workflow #24.

## Supporting Verification Results

- Backend automated tests: 15/15 passed.
- Frontend logic tests: 4/4 passed.
- Backend statement coverage: 93.75%.
- Manual browser acceptance tests: 8/8 passed.
- Integrated staging smoke test: Passed.
- Frontend application build: Passed.

These results support the reliability of the tested academic release candidate.

## Performance Evidence

- [GitHub Actions workflow #24 and verification artifacts](https://github.com/morgan41/Computer-Science-Capstone-Team-5/actions/runs/47583490685)
- [Final workflow summary](evidence/final-workflow-summary.png)
- [Completed verification steps](evidence/final-workflow-steps.png)
- [Earlier local benchmark results](evidence/benchmark.json)
- [Testing and reliability report](TESTING_REPORT.md)
- [CI/CD verification report](CI_CD_EVIDENCE.md)

The workflow #24 performance measurements are contained in benchmark.json within the downloadable verification-reports artifact. The repository's earlier local benchmark file represents a separate execution.

## Reproducing the Benchmark

Run the following command from the repository root after installing the required dependencies:

    PYTHONPATH=backend python scripts/benchmark.py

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

The staged application was also successfully tested locally using Safari on macOS.

These activities demonstrate integrated application delivery but do not constitute persistent production deployment.

## Final Assessment

CareBalance AI demonstrated successful automated testing, consistent in-process API performance, integrated staging verification, and browser-based acceptance testing.

The results support academic release readiness within the tested environment, subject to final peer approval and merge confirmation.

CareBalance AI remains an educational prototype and must not be used for actual clinical, staffing, or employee management decisions.

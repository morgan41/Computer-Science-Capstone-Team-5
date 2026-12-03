# Testing and reliability

Baseline: 13 backend tests passed on the uploaded November 17 main snapshot. Final candidate adds capacity/risk consistency and disallowed-origin checks plus four frontend helper tests. Evidence files in `docs/evidence/` contain local execution output. Run from repository root:

```sh
PYTHONPATH=backend python -m coverage run --source=backend/app -m pytest backend/tests -q
python -m coverage report -m
cd frontend && npm test
```

Coverage is backend Python statement coverage, not browser or total-system coverage. The CI threshold is 90%. Existing tests cover health, forecast contract, boundaries, dates, zero staffing and allowed CORS. Local frontend tests cover valid and invalid scenarios, zero-capacity summaries and malformed responses. Full React build and real HTTP staging smoke test are configured in GitHub Actions but must be verified on the final branch. Manual browser acceptance checklist: normal scenario; zero staffing; invalid inputs; stop backend and verify error; keyboard navigation and narrow viewport; verify no stale results after editing inputs. Record actual results before submission. No browser automation or formal accessibility audit has been completed.

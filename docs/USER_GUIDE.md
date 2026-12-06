# CareBalance AI — user guide

CareBalance AI is a synthetic educational staffing scenario tool, not clinical decision support. It supports General Care only. Do not enter real patient or employee information.

1. Start the application using [Installation](INSTALLATION.md).
2. Enter available staff (whole number, 0–1000) and hours per staff member (positive, up to 24; UI minimum 0.000001).
3. Select **Generate forecast**. A loading message appears while the API processes the request.
4. Review seven-day totals and the number of high-risk days. The table shows each date, estimated patients, required hours, capacity, utilization and workload risk. On narrow screens scroll the table horizontally.
5. Change the inputs and generate a new scenario. Previous results are cleared when inputs change.

Capacity equals staff multiplied by hours per staff member, per day. Utilization equals required hours divided by capacity, multiplied by 100. Low is below 85%; Moderate is 85% to below 100%; High is at least 100% or zero capacity. N/A indicates zero capacity, not missing data. Predictions are based on synthetic data and illustrative thresholds, not a validated measure of burnout.

Try 9 staff at 8 hours, then 0 staff at 8 hours. The latter must show seven High days and N/A utilization. If a request fails, verify inputs and that the backend is running, then retry. The request times out after 15 seconds.

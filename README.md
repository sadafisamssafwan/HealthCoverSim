# HealthCoverSim

Private Health Insurance Quote Simulator — Assignment 1.

## Technology

- React + Vite frontend
- Node.js + Express backend
- SQLite database using better-sqlite3
- Basic responsive CSS

## Project structure

- `client/` — React frontend
- `server/` — Express API and SQLite database setup
- `init.sql` — database schema

## Requirements

Install Node.js 18+ (Node.js 20+ is recommended).

## Installation

Open a terminal in the HealthCoverSim folder:

```bash
npm install --prefix server
npm install --prefix client
```

## Run the project

Open two terminals.

Terminal 1:

```bash
npm run server
```

The API runs at:

`http://localhost:3001`

Terminal 2:

```bash
npm run client
```

The React app runs at:

`http://localhost:5173`

The SQLite database is automatically created in `server/healthcoversim.db` from `init.sql` when the backend starts.

## Quote calculation

Hospital and extras are calculated separately.

Hospital prices per adult per month:

- None: $0
- Basic: $90
- Bronze: $120
- Silver: $160
- Gold: $220

Extras prices per adult per month:

- None: $0
- Basic: $25
- Standard: $45
- Premium: $70

Adult count:

- Single = 1 adult
- Couple = 2 adults
- Family = 2 adults plus a $30/month family upgrade fee

For hospital cover, LHC loading is calculated separately for each applicant:

- Yes = 0%
- No and age over 30 = (age - 30) × 2%
- No and age 30 or below = 0%
- Not sure = 0%, with an accuracy warning

LHC loading is applied only to hospital cover, never extras.

Monthly premium:

`hospital total + extras total + family fee`

Yearly premium before discount:

`monthly premium × 12`

For Yearly payment, the annual discount is then applied:

`yearly before discount × (1 - discount rate)`

For Monthly payment, no annual discount is applied.

## Worked example verification

The assignment example is:

- Family
- Applicant 1: age 40, history No
- Applicant 2: age 35, history Yes
- Silver hospital
- Standard extras
- Yearly payment
- 5% discount

Expected result:

- Monthly: $472
- Yearly before discount: $5,664
- Yearly after discount: $5,380.80

The implementation is designed to reproduce these values.

## CRUD functionality

The application supports:

1. Create a quote
2. View the saved quote list
3. View a quote's detailed explanation
4. Edit/update a quote
5. Delete a quote

## Validation

Frontend and backend validation cover:

- Customer name
- Valid cover selections
- Applicant ages 18–100
- Applicant 2 requirements for Couple/Family
- Annual discount from 0–10%
- Annual discount only being used for Yearly payment
- Unknown cover history warnings

Backend validation returns a meaningful 400 error rather than allowing invalid input to reach the calculation.

## AI-use statement

AI tools were used to help generate starter code, explain React/Express/SQLite syntax, debug implementation issues, structure the project, and draft documentation. I personally checked the quote calculation rules against the assignment specification and worked through the supplied Family-cover example. I also made the implementation decision to keep quote inputs in SQLite and calculate the premium dynamically when the quote detail is displayed, so the pricing logic remains in one place.

## Limitation

This is a learning simulator and not a real private health insurance pricing system. Its pricing rules are simplified and do not represent an actual insurer's premiums or the complete real-world Lifetime Health Cover system.

## Notes

Do not commit `node_modules`, generated database files, or build folders to GitHub.

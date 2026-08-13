# HealthCoverSim verification cases

## 1. Assignment worked example

Create:

- Customer: Test Family
- Cover type: Family
- Applicant 1: 40 / No
- Applicant 2: 35 / Yes
- Hospital: Silver
- Extras: Standard
- Payment: Yearly
- Discount: 5%

Expected:

- Hospital = $352/month
- Extras = $90/month
- Family fee = $30/month
- Monthly = $472
- Yearly before discount = $5,664
- Yearly after discount = $5,380.80

## 2. LHC loading

Single, age 40, history No, Silver hospital, no extras.

Expected LHC loading = 20% and hospital premium = $192/month.

## 3. Not sure warning

Single, age 40, history Not sure, Silver hospital.

Expected LHC loading = 0%, plus a warning that the quote may be inaccurate.

## 4. Extras-only

Single, age 40, history No, hospital None, Premium extras.

Expected hospital = $0 and extras = $70. No LHC loading should be applied.

## 5. Family fee

Family with any valid cover selections.

Expected family fee = exactly $30/month, added once.

## 6. Invalid Couple/Family

Select Couple or Family and leave Applicant 2 age/history missing.

Expected: quote is rejected with a clear validation error.

## 7. Discount

Select Yearly and 10% discount.

Expected yearly total is 90% of the yearly-before-discount amount.

Select Monthly with a non-zero discount through the API.

Expected: backend rejects it.

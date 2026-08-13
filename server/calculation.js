const HOSPITAL_PRICES = {
  None: 0,
  Basic: 90,
  Bronze: 120,
  Silver: 160,
  Gold: 220
};

const EXTRAS_PRICES = {
  None: 0,
  Basic: 25,
  Standard: 45,
  Premium: 70
};

function getLhcLoading(age, history, hospitalCover) {
  if (hospitalCover === "None") return 0;
  if (history === "Yes" || history === "Not sure") return 0;
  if (history === "No" && age > 30) return (age - 30) * 0.02;
  return 0;
}

export function calculateQuote(quote) {
  const adultCount = quote.cover_type === "Single" ? 1 : 2;
  const applicants = [
    {
      number: 1,
      age: Number(quote.applicant1_age),
      history: quote.applicant1_cover_history
    }
  ];

  if (adultCount === 2) {
    applicants.push({
      number: 2,
      age: Number(quote.applicant2_age),
      history: quote.applicant2_cover_history
    });
  }

  const hospitalBase = HOSPITAL_PRICES[quote.hospital_cover];
  const extrasBase = EXTRAS_PRICES[quote.extras_cover];

  const applicantResults = applicants.map((a) => {
    const loading = getLhcLoading(a.age, a.history, quote.hospital_cover);
    const hospitalPremium = hospitalBase * (1 + loading);

    return {
      number: a.number,
      age: a.age,
      history: a.history,
      lhcLoading: loading,
      lhcLoadingPercent: loading * 100,
      hospitalPremium
    };
  });

  const hospitalTotal = applicantResults.reduce(
    (sum, applicant) => sum + applicant.hospitalPremium,
    0
  );

  const extrasTotal = extrasBase * adultCount;
  const familyFee = quote.cover_type === "Family" ? 30 : 0;
  const monthlyPremium = hospitalTotal + extrasTotal + familyFee;
  const yearlyBeforeDiscount = monthlyPremium * 12;
  const discountRate =
    quote.payment_frequency === "Yearly"
      ? Number(quote.annual_discount || 0) / 100
      : 0;
  const discountAmount = yearlyBeforeDiscount * discountRate;
  const yearlyAfterDiscount = yearlyBeforeDiscount - discountAmount;

  const warnings = applicants
    .filter((a) => a.history === "Not sure")
    .map(
      (a) =>
        `Applicant ${a.number}: Cover history is unknown — LHC loading has not been applied. This quote may be inaccurate.`
    );

  return {
    applicants: applicantResults,
    hospitalTotal,
    extrasTotal,
    familyFee,
    monthlyPremium,
    yearlyBeforeDiscount,
    annualDiscountPercent:
      quote.payment_frequency === "Yearly"
        ? Number(quote.annual_discount || 0)
        : 0,
    discountAmount,
    yearlyAfterDiscount,
    warnings
  };
}
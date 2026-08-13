const COVER_TYPES = ["Single", "Couple", "Family"];
const HISTORY = ["Yes", "No", "Not sure"];
const HOSPITAL = ["None", "Basic", "Bronze", "Silver", "Gold"];
const EXTRAS = ["None", "Basic", "Standard", "Premium"];
const FREQUENCY = ["Monthly", "Yearly"];

export function validateQuote(body) {
  const errors = [];

  if (!body.customer_name || !String(body.customer_name).trim()) {
    errors.push("Customer name is required.");
  }

  if (!COVER_TYPES.includes(body.cover_type)) {
    errors.push("A valid cover type is required.");
  }

  const age1 = Number(body.applicant1_age);
  if (!Number.isInteger(age1) || age1 < 18 || age1 > 100) {
    errors.push("Applicant 1 age must be a whole number from 18 to 100.");
  }

  if (!HISTORY.includes(body.applicant1_cover_history)) {
    errors.push("Applicant 1 cover history is required.");
  }

  if (!HOSPITAL.includes(body.hospital_cover)) {
    errors.push("A valid hospital cover level is required.");
  }

  if (!EXTRAS.includes(body.extras_cover)) {
    errors.push("A valid extras cover level is required.");
  }

  if (!FREQUENCY.includes(body.payment_frequency)) {
    errors.push("A valid payment frequency is required.");
  }

  const discount = Number(body.annual_discount);
  if (!Number.isFinite(discount) || discount < 0 || discount > 10) {
    errors.push("Annual-payment discount must be between 0% and 10%.");
  }

  if (body.payment_frequency === "Monthly" && discount !== 0) {
    errors.push("Annual-payment discount is only used when paying Yearly.");
  }

  if (body.cover_type === "Couple" || body.cover_type === "Family") {
    const age2 = Number(body.applicant2_age);
    if (!Number.isInteger(age2) || age2 < 18 || age2 > 100) {
      errors.push("Applicant 2 age is required and must be from 18 to 100.");
    }
    if (!HISTORY.includes(body.applicant2_cover_history)) {
      errors.push("Applicant 2 cover history is required.");
    }
  }

  return errors;
}
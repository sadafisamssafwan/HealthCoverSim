export default function QuoteFields({ form, setForm }) {
  const update = (key, value) => setForm((old) => ({ ...old, [key]: value }));
  const hasSecondApplicant =
    form.cover_type === "Couple" || form.cover_type === "Family";

  return (
    <>
      <section className="card">
        <h2>Customer & cover</h2>
        <div className="form-grid">
          <label>
            Customer name *
            <input
              value={form.customer_name}
              onChange={(e) => update("customer_name", e.target.value)}
              placeholder="e.g. Alex Smith"
            />
          </label>

          <label>
            Cover type *
            <select
              value={form.cover_type}
              onChange={(e) => update("cover_type", e.target.value)}
            >
              <option>Single</option>
              <option>Couple</option>
              <option>Family</option>
            </select>
          </label>
        </div>
      </section>

      <section className="card">
        <h2>Applicants</h2>
        <div className="applicant-grid">
          <div className="applicant-box">
            <h3>Applicant 1</h3>
            <label>
              Age *
              <input
                type="number"
                min="18"
                max="100"
                value={form.applicant1_age}
                onChange={(e) => update("applicant1_age", e.target.value)}
              />
            </label>
            <label>
              Hospital cover history *
              <select
                value={form.applicant1_cover_history}
                onChange={(e) =>
                  update("applicant1_cover_history", e.target.value)
                }
              >
                <option>Yes</option>
                <option>No</option>
                <option>Not sure</option>
              </select>
            </label>
          </div>

          {hasSecondApplicant && (
            <div className="applicant-box">
              <h3>Applicant 2</h3>
              <label>
                Age *
                <input
                  type="number"
                  min="18"
                  max="100"
                  value={form.applicant2_age}
                  onChange={(e) => update("applicant2_age", e.target.value)}
                />
              </label>
              <label>
                Hospital cover history *
                <select
                  value={form.applicant2_cover_history}
                  onChange={(e) =>
                    update("applicant2_cover_history", e.target.value)
                  }
                >
                  <option value="">Select history</option>
                  <option>Yes</option>
                  <option>No</option>
                  <option>Not sure</option>
                </select>
              </label>
            </div>
          )}
        </div>
      </section>

      <section className="card">
        <h2>Cover options</h2>
        <div className="form-grid">
          <label>
            Hospital cover *
            <select
              value={form.hospital_cover}
              onChange={(e) => update("hospital_cover", e.target.value)}
            >
              <option>None</option>
              <option>Basic</option>
              <option>Bronze</option>
              <option>Silver</option>
              <option>Gold</option>
            </select>
          </label>

          <label>
            Extras cover *
            <select
              value={form.extras_cover}
              onChange={(e) => update("extras_cover", e.target.value)}
            >
              <option>None</option>
              <option>Basic</option>
              <option>Standard</option>
              <option>Premium</option>
            </select>
          </label>

          <label>
            Payment frequency *
            <select
              value={form.payment_frequency}
              onChange={(e) => update("payment_frequency", e.target.value)}
            >
              <option>Monthly</option>
              <option>Yearly</option>
            </select>
          </label>

          <label>
            Annual-payment discount %
            <input
              type="number"
              min="0"
              max="10"
              step="0.1"
              value={form.annual_discount}
              disabled={form.payment_frequency !== "Yearly"}
              onChange={(e) => update("annual_discount", e.target.value)}
            />
            <small>0–10%, used only for Yearly payment.</small>
          </label>
        </div>
      </section>

      <section className="card">
        <h2>Notes</h2>
        <label>
          Optional notes
          <textarea
            rows="4"
            value={form.notes}
            onChange={(e) => update("notes", e.target.value)}
            placeholder="Add any notes about this quote..."
          />
        </label>
      </section>
    </>
  );
}
import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { api } from "../api";

const money = (n) =>
  new Intl.NumberFormat("en-AU", {
    style: "currency",
    currency: "AUD"
  }).format(n);

export default function QuoteDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [quote, setQuote] = useState(null);
  const [error, setError] = useState("");

  useEffect(() => {
    api.getQuote(id)
      .then(setQuote)
      .catch((e) => setError(e.message));
  }, [id]);

  async function remove() {
    if (!window.confirm("Delete this quote?")) return;
    try {
      await api.deleteQuote(id);
      navigate("/");
    } catch (e) {
      setError(e.message);
    }
  }

  if (error) return <div className="error-banner">{error}</div>;
  if (!quote) return <div className="loading">Loading quote...</div>;

  const c = quote.calculation;

  return (
    <>
      <div className="page-heading">
        <div>
          <p className="eyebrow">QUOTE #{quote.id}</p>
          <h1>{quote.customer_name}</h1>
          <p className="muted">
            {quote.cover_type} · {quote.hospital_cover} hospital · {quote.extras_cover} extras
          </p>
        </div>
        <div className="button-row">
          <Link className="secondary-button" to={`/quotes/${id}/edit`}>Edit</Link>
          <button className="danger-button" onClick={remove}>Delete</button>
        </div>
      </div>

      <div className="premium-banner">
        <div>
          <span className="label">Estimated monthly premium</span>
          <strong>{money(c.monthlyPremium)}</strong>
        </div>
        <div>
          <span className="label">
            {quote.payment_frequency === "Yearly"
              ? "Yearly premium after discount"
              : "Yearly premium before discount"}
          </span>
          <strong>
            {money(
              quote.payment_frequency === "Yearly"
                ? c.yearlyAfterDiscount
                : c.yearlyBeforeDiscount
            )}
          </strong>
        </div>
      </div>

      <section className="card">
        <h2>Premium breakdown</h2>
        <div className="breakdown">
          <div><span>Hospital premium</span><strong>{money(c.hospitalTotal)} / month</strong></div>
          <div><span>Extras premium</span><strong>{money(c.extrasTotal)} / month</strong></div>
          {quote.cover_type === "Family" && (
            <div><span>Family upgrade fee</span><strong>{money(c.familyFee)} / month</strong></div>
          )}
          <div className="total"><span>Monthly premium</span><strong>{money(c.monthlyPremium)}</strong></div>
        </div>
      </section>

      <section className="card">
        <h2>Lifetime Health Cover (LHC)</h2>
        <div className="applicant-results">
          {c.applicants.map((a) => (
            <div className="result-box" key={a.number}>
              <div>
                <strong>Applicant {a.number}</strong>
                <span>Age {a.age} · History: {a.history}</span>
              </div>
              <strong>{a.lhcLoadingPercent.toFixed(0)}%</strong>
            </div>
          ))}
        </div>

        <div className="info-note">
          Lifetime Health Cover loading applies only to hospital cover. It does not apply to extras cover.
        </div>

        {c.warnings.map((warning) => (
          <div className="warning-note" key={warning}>{warning}</div>
        ))}
      </section>

      <section className="card">
        <h2>Yearly payment</h2>
        <div className="breakdown">
          <div><span>Yearly premium before discount</span><strong>{money(c.yearlyBeforeDiscount)}</strong></div>
          <div><span>Annual-payment discount</span><strong>{quote.payment_frequency === "Yearly" ? `${c.annualDiscountPercent}%` : "Not applied"}</strong></div>
          {quote.payment_frequency === "Yearly" && (
            <div><span>Discount amount</span><strong>-{money(c.discountAmount)}</strong></div>
          )}
          <div className="total">
            <span>Final yearly estimate</span>
            <strong>
              {money(
                quote.payment_frequency === "Yearly"
                  ? c.yearlyAfterDiscount
                  : c.yearlyBeforeDiscount
              )}
            </strong>
          </div>
        </div>
        <p className="explanation">
          Monthly payment does not receive the annual discount. Yearly payment
          applies the selected discount to the yearly premium after calculating
          the monthly premium.
        </p>
      </section>

      <section className="card">
        <h2>How this quote was calculated</h2>
        <p>
          Hospital and extras are priced separately. Hospital pricing is
          calculated per adult, with any applicable LHC loading added only to
          the hospital portion. Extras are calculated per adult without LHC
          loading. Family cover adds a $30 monthly upgrade fee. The monthly
          premium is then multiplied by 12, and the annual-payment discount is
          applied only when Yearly payment is selected.
        </p>
        {quote.notes && (
          <>
            <h3>Notes</h3>
            <p>{quote.notes}</p>
          </>
        )}
      </section>
    </>
  );
}
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { api } from "../api";

export default function QuoteList() {
  const [quotes, setQuotes] = useState([]);
  const [error, setError] = useState("");

  async function load() {
    try {
      setQuotes(await api.listQuotes());
    } catch (e) {
      setError(e.message);
    }
  }

  useEffect(() => { load(); }, []);

  async function remove(id) {
    if (!window.confirm("Delete this quote?")) return;
    try {
      await api.deleteQuote(id);
      load();
    } catch (e) {
      setError(e.message);
    }
  }

  return (
    <>
      <div className="hero">
        <div>
          <p className="eyebrow">QUOTE SIMULATOR</p>
          <h1>Private health insurance estimates, explained clearly.</h1>
          <p>
            Create and manage simulated quotes with hospital, extras, LHC
            loading, Family fees and annual-payment discounts.
          </p>
        </div>
        <Link className="primary-button" to="/quotes/new">Create quote</Link>
      </div>

      {error && <div className="error-banner">{error}</div>}

      <div className="section-title">
        <div>
          <h2>Saved quotes</h2>
          <p className="muted">{quotes.length} quote{quotes.length === 1 ? "" : "s"} saved</p>
        </div>
      </div>

      {quotes.length === 0 ? (
        <div className="empty card">
          <h3>No quotes yet</h3>
          <p>Create your first quote to see the premium breakdown.</p>
          <Link className="primary-button" to="/quotes/new">Create first quote</Link>
        </div>
      ) : (
        <div className="quote-table card">
          <div className="table-row table-head">
            <span>Customer</span>
            <span>Cover</span>
            <span>Hospital</span>
            <span>Extras</span>
            <span>Payment</span>
            <span>Actions</span>
          </div>
          {quotes.map((q) => (
            <div className="table-row" key={q.id}>
              <span>
                <strong>{q.customer_name}</strong>
                <small>Quote #{q.id}</small>
              </span>
              <span>{q.cover_type}</span>
              <span>{q.hospital_cover}</span>
              <span>{q.extras_cover}</span>
              <span>{q.payment_frequency}</span>
              <span className="actions">
                <Link to={`/quotes/${q.id}`}>View</Link>
                <Link to={`/quotes/${q.id}/edit`}>Edit</Link>
                <button onClick={() => remove(q.id)}>Delete</button>
              </span>
            </div>
          ))}
        </div>
      )}
    </>
  );
}
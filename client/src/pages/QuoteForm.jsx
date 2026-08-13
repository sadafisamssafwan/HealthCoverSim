import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import QuoteFields from "../components/QuoteFields";
import { api } from "../api";

const initialForm = {
  customer_name: "",
  cover_type: "Single",
  applicant1_age: "",
  applicant1_cover_history: "Yes",
  applicant2_age: "",
  applicant2_cover_history: "",
  hospital_cover: "Silver",
  extras_cover: "Standard",
  payment_frequency: "Monthly",
  annual_discount: 0,
  notes: ""
};

export default function QuoteForm() {
  const { id } = useParams();
  const editing = Boolean(id);
  const navigate = useNavigate();
  const [form, setForm] = useState(initialForm);
  const [error, setError] = useState("");

  useEffect(() => {
    if (editing) {
      api.getQuote(id)
        .then((data) => setForm({
          customer_name: data.customer_name,
          cover_type: data.cover_type,
          applicant1_age: data.applicant1_age,
          applicant1_cover_history: data.applicant1_cover_history,
          applicant2_age: data.applicant2_age ?? "",
          applicant2_cover_history: data.applicant2_cover_history ?? "",
          hospital_cover: data.hospital_cover,
          extras_cover: data.extras_cover,
          payment_frequency: data.payment_frequency,
          annual_discount: data.annual_discount,
          notes: data.notes ?? ""
        }))
        .catch((e) => setError(e.message));
    }
  }, [id, editing]);

  async function handleSubmit(e) {
    e.preventDefault();
    setError("");

    try {
      const data = {
        ...form,
        applicant1_age: Number(form.applicant1_age),
        applicant2_age:
          form.cover_type === "Single" ? null : Number(form.applicant2_age),
        annual_discount: Number(form.annual_discount)
      };

      if (editing) {
        await api.updateQuote(id, data);
        navigate(`/quotes/${id}`);
      } else {
        const created = await api.createQuote(data);
        navigate(`/quotes/${created.id}`);
      }
    } catch (e) {
      setError(e.message);
    }
  }

  return (
    <>
      <div className="page-heading">
        <div>
          <p className="eyebrow">{editing ? "EDIT QUOTE" : "NEW QUOTE"}</p>
          <h1>{editing ? "Edit quote" : "Create a quote"}</h1>
          <p className="muted">
            Enter the applicant and cover details to calculate an estimate.
          </p>
        </div>
        <Link className="secondary-button" to="/">Back to quotes</Link>
      </div>

      {error && <div className="error-banner">{error}</div>}

      <form onSubmit={handleSubmit}>
        <QuoteFields form={form} setForm={setForm} />
        <div className="form-actions">
          <Link className="secondary-button" to="/">Cancel</Link>
          <button className="primary-button" type="submit">
            {editing ? "Save changes" : "Create quote"}
          </button>
        </div>
      </form>
    </>
  );
}
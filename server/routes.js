import express from "express";
import db from "./db.js";
import { calculateQuote } from "./calculation.js";
import { validateQuote } from "./validation.js";

const router = express.Router();

function cleanBody(body) {
  return {
    customer_name: String(body.customer_name ?? "").trim(),
    cover_type: body.cover_type,
    applicant1_age: Number(body.applicant1_age),
    applicant1_cover_history: body.applicant1_cover_history,
    applicant2_age:
      body.cover_type === "Single" ? null : Number(body.applicant2_age),
    applicant2_cover_history:
      body.cover_type === "Single" ? null : body.applicant2_cover_history,
    hospital_cover: body.hospital_cover,
    extras_cover: body.extras_cover,
    payment_frequency: body.payment_frequency,
    annual_discount: Number(body.annual_discount ?? 0),
    notes: String(body.notes ?? "").trim()
  };
}

function getQuote(id) {
  return db.prepare("SELECT * FROM quotes WHERE id = ?").get(id);
}

router.get("/quotes", (req, res) => {
  const quotes = db
    .prepare("SELECT * FROM quotes ORDER BY created_at DESC, id DESC")
    .all();
  res.json(quotes);
});

router.get("/quotes/:id", (req, res) => {
  const quote = getQuote(req.params.id);
  if (!quote) return res.status(404).json({ error: "Quote not found." });

  res.json({ ...quote, calculation: calculateQuote(quote) });
});

router.post("/quotes", (req, res) => {
  const errors = validateQuote(req.body);
  if (errors.length) return res.status(400).json({ errors });

  const q = cleanBody(req.body);

  const result = db
    .prepare(`
      INSERT INTO quotes (
        customer_name, cover_type, applicant1_age,
        applicant1_cover_history, applicant2_age,
        applicant2_cover_history, hospital_cover,
        extras_cover, payment_frequency, annual_discount,
        notes
      ) VALUES (
        @customer_name, @cover_type, @applicant1_age,
        @applicant1_cover_history, @applicant2_age,
        @applicant2_cover_history, @hospital_cover,
        @extras_cover, @payment_frequency, @annual_discount,
        @notes
      )
    `)
    .run(q);

  res.status(201).json({ id: result.lastInsertRowid });
});

router.put("/quotes/:id", (req, res) => {
  const existing = getQuote(req.params.id);
  if (!existing) return res.status(404).json({ error: "Quote not found." });

  const errors = validateQuote(req.body);
  if (errors.length) return res.status(400).json({ errors });

  const q = cleanBody(req.body);
  q.id = Number(req.params.id);

  db.prepare(`
    UPDATE quotes SET
      customer_name = @customer_name,
      cover_type = @cover_type,
      applicant1_age = @applicant1_age,
      applicant1_cover_history = @applicant1_cover_history,
      applicant2_age = @applicant2_age,
      applicant2_cover_history = @applicant2_cover_history,
      hospital_cover = @hospital_cover,
      extras_cover = @extras_cover,
      payment_frequency = @payment_frequency,
      annual_discount = @annual_discount,
      notes = @notes
    WHERE id = @id
  `).run(q);

  res.json({ message: "Quote updated." });
});

router.delete("/quotes/:id", (req, res) => {
  const result = db
    .prepare("DELETE FROM quotes WHERE id = ?")
    .run(req.params.id);

  if (!result.changes) {
    return res.status(404).json({ error: "Quote not found." });
  }

  res.json({ message: "Quote deleted." });
});

export default router;
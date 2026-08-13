const API = "http://localhost:3001/api";

async function request(path, options = {}) {
  const response = await fetch(`${API}${path}`, {
    headers: { "Content-Type": "application/json" },
    ...options
  });

  const data = await response.json().catch(() => ({}));

  if (!response.ok) {
    const message = data.errors?.join(" ") || data.error || "Request failed.";
    throw new Error(message);
  }

  return data;
}

export const api = {
  listQuotes: () => request("/quotes"),
  getQuote: (id) => request(`/quotes/${id}`),
  createQuote: (data) =>
    request("/quotes", { method: "POST", body: JSON.stringify(data) }),
  updateQuote: (id, data) =>
    request(`/quotes/${id}`, {
      method: "PUT",
      body: JSON.stringify(data)
    }),
  deleteQuote: (id) => request(`/quotes/${id}`, { method: "DELETE" })
};
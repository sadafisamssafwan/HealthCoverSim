import { Link, Route, Routes } from "react-router-dom";
import QuoteList from "./pages/QuoteList";
import QuoteForm from "./pages/QuoteForm";
import QuoteDetail from "./pages/QuoteDetail";

export default function App() {
  return (
    <div className="app-shell">
      <header className="topbar">
        <div className="brand">
          <div className="brand-mark">H</div>
          <div>
            <div className="brand-title">HealthCoverSim</div>
            <div className="brand-subtitle">Private Health Insurance Quote Simulator</div>
          </div>
        </div>
        <nav>
          <Link to="/">Quotes</Link>
          <Link className="nav-button" to="/quotes/new">+ New Quote</Link>
        </nav>
      </header>

      <main className="main-content">
        <Routes>
          <Route path="/" element={<QuoteList />} />
          <Route path="/quotes/new" element={<QuoteForm />} />
          <Route path="/quotes/:id/edit" element={<QuoteForm />} />
          <Route path="/quotes/:id" element={<QuoteDetail />} />
        </Routes>
      </main>

      <footer>
        HealthCoverSim is a learning simulator only. It is not financial advice.
      </footer>
    </div>
  );
}
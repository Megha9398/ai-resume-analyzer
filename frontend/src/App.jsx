import { useState } from "react";

const API_URL = "http://127.0.0.1:8000";

export default function App() {
  const [resume, setResume] = useState("");
  const [job, setJob] = useState("");
  const [result, setResult] = useState(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleAnalyze(event) {
    event.preventDefault();
    setError("");
    setResult(null);
    setLoading(true);
    try {
      const response = await fetch(`${API_URL}/analyze`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ resume_text: resume, job_description: job })
      });
      const data = await response.json();
      if (!response.ok) throw new Error(data.detail || "Could not analyze the text.");
      setResult(data);
    } catch (err) {
      setError(`${err.message} Make sure the FastAPI backend is running.`);
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="page">
      <header className="hero">
        <span className="eyebrow">CAREER TOOLKIT</span>
        <h1>AI Resume Analyzer</h1>
        <p>Compare your resume with a job description and discover skills to highlight.</p>
      </header>

      <form className="panel" onSubmit={handleAnalyze}>
        <label>
          Resume text
          <textarea value={resume} onChange={e => setResume(e.target.value)}
            placeholder="Paste the text from your resume here..." required />
        </label>
        <label>
          Job description
          <textarea value={job} onChange={e => setJob(e.target.value)}
            placeholder="Paste the job description here..." required />
        </label>
        <button disabled={loading}>{loading ? "Analyzing..." : "Analyze Resume"}</button>
      </form>

      {error && <p className="error">{error}</p>}

      {result && (
        <section className="panel results" aria-live="polite">
          <h2>Analysis results</h2>
          <div className="score">{result.match_score}% <span>estimated match</span></div>
          <div className="columns">
            <div>
              <h3>Matched skills</h3>
              {result.matched_skills.length
                ? <ul>{result.matched_skills.map(x => <li key={x}>{x}</li>)}</ul>
                : <p>No known skills matched.</p>}
            </div>
            <div>
              <h3>Skills to consider adding</h3>
              {result.missing_skills.length
                ? <ul>{result.missing_skills.map(x => <li key={x}>{x}</li>)}</ul>
                : <p>No missing skills from the detected list.</p>}
            </div>
          </div>
          <small>{result.message}</small>
        </section>
      )}
      <footer>Built with React, FastAPI and Python · For learning and guidance</footer>
    </main>
  );
}

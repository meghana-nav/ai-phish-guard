
"use client";

import { useState } from "react";

type ScanResult = {
  url: string;
  prediction: string;
  result: string;
  confidence: number;
  phishing_score: number;
  model: string;
  status: string;
};

export default function Home() {
  const [url, setUrl] = useState("");
  const [result, setResult] = useState<ScanResult | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const scanUrl = async () => {
    if (loading) return;

    setError("");
    setResult(null);

    if (!url.trim()) {
      setError("Please enter a URL.");
      return;
    }

    try {
      setLoading(true);

      const response = await fetch(
        `${process.env.NEXT_PUBLIC_API_URL || "http://127.0.0.1:5000"}/predict`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            url: url.trim(),
          }),
        }
      );

      const data = await response.json();

      if (!response.ok || data.status !== "success") {
        throw new Error(
          data.error || "Something went wrong."
        );
      }

      if (
        data.prediction !== "Phishing" &&
        data.prediction !== "Legitimate"
      ) {
        throw new Error("Unexpected prediction from the server.");
      }

      setResult(data);
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Unable to connect to the AI server."
      );
    } finally {
      setLoading(false);
    }
  };

  const isPhishing = result?.prediction === "Phishing";

  return (
    <main className="page">
      <div className="backgroundGlow"></div>

      <section className="container">
        <div className="logo">🛡️</div>

        <p className="tag">AI-POWERED CYBERSECURITY</p>

        <h1>
          AI <span>PhishGuard</span>
        </h1>

        <p className="description">
          Detect potentially malicious links using
          hybrid machine learning.
        </p>

        <div className="scanner">
          <label htmlFor="url">Enter a website URL</label>

          <input
            id="url"
            type="text"
            placeholder="https://example.com"
            value={url}
            onChange={(e) => setUrl(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter") scanUrl();
            }}
          />

          <button
            onClick={scanUrl}
            disabled={loading}
          >
            {loading ? "Scanning..." : "Scan URL"}
          </button>
        </div>

        {error && (
          <div className="error">
            ⚠️ {error}
          </div>
        )}

        {result && (
          <div
            className={`result ${
              isPhishing ? "danger" : "safe"
            }`}
          >
            <div className="resultIcon">
              {isPhishing ? "⚠️" : "✓"}
            </div>

            <h2>{result.prediction}</h2>

            <p>
              {isPhishing
                ? "The AI model classified this URL as potentially phishing."
                : "The AI model classified this URL as likely legitimate."}
            </p>

            <small>{result.url}</small>

            {Number.isFinite(result.confidence) && (
              <div className="confidence">
                <div className="confidenceHeader">
                  <span>Model Confidence</span>
                  <strong>
                    {result.confidence.toFixed(2)}%
                  </strong>
                </div>

                <div className="progressTrack">
                  <div
                    className="progressFill"
                    style={{
                      width: `${Math.max(
                        0,
                        Math.min(100, result.confidence)
                      )}%`,
                    }}
                  />
                </div>
              </div>
            )}

            <div className="modelTag">
              Hybrid Machine Learning
            </div>

            <p className="disclaimer">
              This is an experimental prediction,
              not a guarantee of website safety.
              Model confidence is not a verified
              probability of safety.
            </p>
          </div>
        )}

        <footer>
          Built with Next.js, Flask, TF-IDF,
          Logistic Regression and Random Forest
        </footer>
      </section>

      <style jsx>{`
        .page {
          min-height: 100vh;
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 24px;
          background: #080d1a;
          color: white;
          font-family: Arial, sans-serif;
          position: relative;
          overflow: hidden;
        }

        .backgroundGlow {
          position: absolute;
          width: 500px;
          height: 500px;
          background: #6d28d9;
          opacity: 0.15;
          filter: blur(120px);
          border-radius: 50%;
          pointer-events: none;
        }

        .container {
          width: 100%;
          max-width: 520px;
          background: #111827;
          border: 1px solid #293548;
          border-radius: 24px;
          padding: 40px;
          text-align: center;
          position: relative;
          box-shadow: 0 20px 80px #0006;
        }

        .logo {
          font-size: 55px;
          margin-bottom: 15px;
        }

        .tag {
          color: #a78bfa;
          font-size: 11px;
          letter-spacing: 3px;
          font-weight: bold;
        }

        h1 {
          font-size: 42px;
          margin: 12px 0;
        }

        h1 span {
          color: #a78bfa;
        }

        .description {
          color: #94a3b8;
          line-height: 1.6;
          margin-bottom: 35px;
        }

        .scanner {
          display: flex;
          flex-direction: column;
          gap: 12px;
          text-align: left;
        }

        label {
          color: #cbd5e1;
          font-size: 14px;
        }

        input {
          width: 100%;
          box-sizing: border-box;
          padding: 16px;
          border-radius: 10px;
          border: 1px solid #334155;
          background: #080d1a;
          color: white;
          font-size: 15px;
          outline: none;
        }

        input:focus {
          border-color: #a78bfa;
        }

        button {
          padding: 16px;
          border: none;
          border-radius: 10px;
          background: linear-gradient(
            90deg,
            #7c3aed,
            #4f46e5
          );
          color: white;
          font-size: 16px;
          font-weight: bold;
          cursor: pointer;
          transition: 0.2s;
        }

        button:hover {
          opacity: 0.85;
        }

        button:disabled {
          opacity: 0.5;
          cursor: wait;
        }

        .result {
          margin-top: 25px;
          padding: 20px;
          border-radius: 12px;
          overflow-wrap: anywhere;
        }

        .safe {
          background: #052e16;
          border: 1px solid #22c55e;
          color: #86efac;
        }

        .danger {
          background: #450a0a;
          border: 1px solid #ef4444;
          color: #fca5a5;
        }

        .resultIcon {
          font-size: 32px;
        }

        .result h2 {
          margin: 8px 0;
        }

        .confidence {
          margin-top: 22px;
          text-align: left;
        }

        .confidenceHeader {
          display: flex;
          justify-content: space-between;
          font-size: 13px;
          margin-bottom: 10px;
        }

        .progressTrack {
          width: 100%;
          height: 9px;
          border-radius: 20px;
          background: #ffffff20;
          overflow: hidden;
        }

        .progressFill {
          height: 100%;
          border-radius: 20px;
          background: currentColor;
          transition: width 0.5s ease;
        }

        .modelTag {
          display: inline-block;
          margin-top: 20px;
          padding: 7px 12px;
          background: #ffffff10;
          border-radius: 20px;
          font-size: 11px;
        }

        .disclaimer {
          font-size: 12px;
          margin-top: 15px;
          opacity: 0.8;
          line-height: 1.5;
        }

        .error {
          margin-top: 20px;
          color: #fca5a5;
        }

        footer {
          margin-top: 30px;
          color: #64748b;
          font-size: 12px;
          line-height: 1.6;
        }

        @media (max-width: 500px) {
          .container {
            padding: 25px;
          }

          h1 {
            font-size: 32px;
          }
        }
      `}</style>
    </main>
  );
}

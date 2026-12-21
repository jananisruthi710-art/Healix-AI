
import React, { useState, useEffect } from "react";
import "./LabReportAnalyzer.css";

function LabReportAnalyzer({ onConsult }) {
  const [file, setFile] = useState(null);
  const [preview, setPreview] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [result, setResult] = useState(null);
  const [consent, setConsent] = useState(false);

  useEffect(() => {
    return () => {
      if (preview) URL.revokeObjectURL(preview);
    };
  }, [preview]);

  const handleUpload = (event) => {
    const selected = event.target.files?.[0];
    event.target.value = "";

    if (!selected || loading) return;

    const allowed = [
      "application/pdf",
      "image/jpeg",
      "image/png",
      "image/webp"
    ];

    if (!allowed.includes(selected.type)) {
      setError("Please upload a valid PDF or image.");
      return;
    }

    if (selected.size > 10 * 1024 * 1024) {
      setError("File size must be below 10 MB.");
      return;
    }

    setFile(selected);
    setPreview(URL.createObjectURL(selected));
    setResult(null);
    setError("");
    setConsent(false);
  };

  const analyzeReport = async () => {
    if (!file || loading || !consent) return;

    setLoading(true);
    setError("");
    setResult(null);

    try {
      // Backend team will configure this API URL.
      const apiUrl = import.meta.env.VITE_LAB_REPORT_API;

      if (!apiUrl) {
        throw new Error(
          "Report analysis service is not connected yet."
        );
      }

      const formData = new FormData();
      formData.append("report", file);

      const response = await fetch(apiUrl, {
        method: "POST",
        body: formData
      });

      if (!response.ok) {
        throw new Error("Unable to analyze the report.");
      }

      const data = await response.json();

      if (!Array.isArray(data.tests) || !data.tests.length) {
        throw new Error("No readable test results found.");
      }

      setResult(data);
    } catch (err) {
      setError(err.message || "Please try again later.");
    } finally {
      setLoading(false);
    }
  };

  const resetReport = () => {
    setFile(null);
    setPreview("");
    setResult(null);
    setError("");
    setConsent(false);
  };

  const getStatus = (status) => {
    const value = String(status || "").toLowerCase();

    return ["normal", "high", "low"].includes(value)
      ? value
      : "unverified";
  };

  const tests = result?.tests || [];

  return (
    <div className="lab-analyzer">

      <div className="lab-header">
        <div className="lab-header-icon">🧪</div>
        <div>
          <h3>AI Lab Report Analyzer</h3>
          <p>Understand your health reports with Healix AI</p>
        </div>
      </div>

      {!result && (
        <>
          <label className="lab-upload-box">
            <span className="lab-upload-icon">📄</span>
            <strong>Upload Your Lab Report</strong>
            <p>Choose a PDF or report image</p>
            <small>PDF, JPG, PNG, WEBP • Max 10 MB</small>

            <input
              type="file"
              accept=".pdf,.jpg,.jpeg,.png,.webp"
              onChange={handleUpload}
              disabled={loading}
            />
          </label>

          {file && (
            <div className="lab-preview">
              <h4>Uploaded Report</h4>

              {file.type === "application/pdf" ? (
                <iframe
                  src={preview}
                  title="Lab report preview"
                  className="lab-pdf-preview"
                />
              ) : (
                <img
                  src={preview}
                  alt="Uploaded lab report"
                  className="lab-report-image"
                />
              )}

              <div className="lab-file-details">
                <span>📎 {file.name}</span>

                <button
                  onClick={resetReport}
                  disabled={loading}
                >
                  Remove
                </button>
              </div>

              <label className="lab-consent">
                <input
                  type="checkbox"
                  checked={consent}
                  disabled={loading}
                  onChange={(e) => setConsent(e.target.checked)}
                />
                I agree to submit this report for AI-assisted
                analysis.
              </label>

              <button
                className="lab-analyze-btn"
                onClick={analyzeReport}
                disabled={loading || !consent}
              >
                {loading
                  ? "Analyzing Report..."
                  : "Analyze Lab Report"}
              </button>
            </div>
          )}
        </>
      )}

      {loading && (
        <div className="lab-loading">
          <div className="lab-spinner"></div>
          <h4>Analyzing your health report</h4>
          <p>Extracting and reviewing test results...</p>
        </div>
      )}

      {error && (
        <div className="lab-error" role="alert">
          {error}
        </div>
      )}

      {result && (
        <div className="lab-results">

          <h3>Report Analysis</h3>

          <div className="lab-stats">
            <div className="lab-stat">
              <strong>{tests.length}</strong>
              <span>Total Tests</span>
            </div>

            <div className="lab-stat normal">
              <strong>
                {tests.filter(
                  (t) => getStatus(t.status) === "normal"
                ).length}
              </strong>
              <span>Within Range</span>
            </div>

            <div className="lab-stat abnormal">
              <strong>
                {tests.filter(
                  (t) => ["high", "low"].includes(
                    getStatus(t.status)
                  )
                ).length}
              </strong>
              <span>Outside Range</span>
            </div>

            <div className="lab-stat">
              <strong>
                {tests.filter(
                  (t) => getStatus(t.status) === "unverified"
                ).length}
              </strong>
              <span>Unverified</span>
            </div>
          </div>

          <p className="lab-disclaimer">
            Verify all extracted values against your original
            report before using this information.
          </p>

          {tests.map((test, index) => (
            <div className="lab-test-card" key={index}>

              <div className="lab-test-heading">
                <h4>{test.name}</h4>

                <span
                  className={`lab-status ${getStatus(test.status)}`}
                >
                  {getStatus(test.status)}
                </span>
              </div>

              <div className="lab-test-value">
                {test.value ?? "Not available"}
                <small> {test.unit}</small>
              </div>

              <p className="lab-reference">
                Reference Range:{" "}
                {test.referenceRange || "Not available"}
              </p>

              {test.description && (
                <p className="lab-test-description">
                  {test.description}
                </p>
              )}

            </div>
          ))}

          {result.summary && (
            <div className="lab-summary">
              <h4>AI Health Summary</h4>
              <p>{result.summary}</p>
            </div>
          )}

          <button
            className="lab-consult-btn"
            onClick={onConsult}
            disabled={typeof onConsult !== "function"}
          >
            Consult a Doctor
          </button>

          <button
            className="lab-reset-btn"
            onClick={resetReport}
          >
            Upload Another Report
          </button>

        </div>
      )}

      <div className="lab-disclaimer">
        AI-assisted report interpretation is for informational
        purposes only and does not replace professional
        medical advice or diagnosis.
      </div>

    </div>
  );
}

export default LabReportAnalyzer;

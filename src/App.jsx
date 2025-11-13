import React, { useState, useEffect } from "react";
import axios from "axios";

function App() {
  const [url, setUrl] = useState("");
  const [stack, setStack] = useState([]);
  const [loading, setLoading] = useState(false);

  // Fullscreen gradient background setup
  useEffect(() => {
    document.body.style.margin = "0";
    document.body.style.height = "100vh";
    document.body.style.background =
      "linear-gradient(135deg, #0f2027, #203a43, #2c5364)";
    document.body.style.fontFamily =
      "'Inter', system-ui, -apple-system, sans-serif";
    document.body.style.overflow = "hidden";
  }, []);

  const detectStack = async () => {
    if (!url.trim()) return;
    setLoading(true);
    setStack([]);

    try {
      const { data } = await axios.post("http://localhost:5000/detect", { url });
      setStack(data.techStack || []);
    } catch (err) {
      console.error(err);
      setStack(["❌ Error detecting technologies"]);
    } finally {
      setLoading(false);
    }
  };

  const styles = {
    headerBar: {
      width: "100%",
      position: "fixed",
      top: 0,
      left: 0,
      padding: "15px 0",
      background: "rgba(255,255,255,0.1)",
      backdropFilter: "blur(10px)",
      boxShadow: "0 4px 20px rgba(0,0,0,0.3)",
      textAlign: "center",
      color: "#fff",
      fontSize: "1.5rem",
      fontWeight: "600",
      letterSpacing: "1px",
      zIndex: 10,
    },
    container: {
      textAlign: "center",
      maxWidth: "700px",
      width: "90%",
      background: "rgba(255, 255, 255, 0.08)",
      padding: "40px",
      borderRadius: "16px",
      boxShadow: "0 8px 25px rgba(0, 0, 0, 0.3)",
      backdropFilter: "blur(8px)",
      color: "#fff",
      position: "absolute",
      top: "52%",
      left: "50%",
      transform: "translate(-50%, -50%)",
    },
    h1: { fontSize: "2.2rem", marginBottom: "10px" },
    p: { color: "#cbd5e1", fontSize: "1.1rem", marginBottom: "30px" },
    inputSection: {
      display: "flex",
      justifyContent: "center",
      gap: "10px",
      flexWrap: "wrap",
      marginBottom: "30px",
    },
    input: {
      padding: "12px 15px",
      width: "65%",
      minWidth: "250px",
      fontSize: "16px",
      borderRadius: "8px",
      border: "none",
      outline: "none",
      background: "rgba(255, 255, 255, 0.15)",
      color: "#fff",
    },
    button: {
      padding: "12px 20px",
      fontSize: "16px",
      background: "#38bdf8",
      color: "#fff",
      border: "none",
      borderRadius: "8px",
      cursor: "pointer",
      transition: "0.3s",
    },
    results: { marginTop: "30px" },
    resultTitle: { fontSize: "1.6rem", color: "#a5f3fc" },
    list: { listStyle: "none", padding: 0 },
    listItem: {
      fontSize: "1.2rem",
      margin: "8px 0",
      background: "rgba(255, 255, 255, 0.1)",
      padding: "10px 15px",
      borderRadius: "8px",
      display: "inline-block",
      color: "#f0fdfa",
    },
    footer: {
      width: "100%",
      position: "fixed",
      bottom: 0,
      left: 0,
      padding: "12px 0",
      background: "rgba(255, 255, 255, 0.05)",
      backdropFilter: "blur(8px)",
      textAlign: "center",
      color: "#cbd5e1",
      fontSize: "0.95rem",
      letterSpacing: "0.5px",
      boxShadow: "0 -4px 20px rgba(0,0,0,0.3)",
    },
    highlight: { color: "#38bdf8", fontWeight: "600" },
  };

  return (
    <>
      {/* 🔝 Header Bar */}
      <div style={styles.headerBar}>
        ⚙️ Tech Stack Detector
      </div>

      {/* 💎 Main Content Card */}
      <div style={styles.container}>
        <h1 style={styles.h1}>Discover What’s Powering Any Website</h1>
        <p style={styles.p}>
          Enter a website URL and find out which frameworks, CMS, and tools it
          uses — instantly!
        </p>

        <div style={styles.inputSection}>
          <input
            type="text"
            placeholder="Enter website URL (e.g. openai.com)"
            value={url}
            onChange={(e) => setUrl(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && detectStack()}
            style={styles.input}
          />
          <button
            onClick={detectStack}
            style={{
              ...styles.button,
              ...(loading ? { opacity: 0.6, cursor: "not-allowed" } : {}),
            }}
            disabled={loading}
          >
            {loading ? "🔍 Scanning..." : "Detect"}
          </button>
        </div>

        <div style={styles.results}>
          {stack.length > 0 && (
            <>
              <h2 style={styles.resultTitle}>Detected Technologies</h2>
              <ul style={styles.list}>
                {stack.map((tech, i) => (
                  <li key={i} style={styles.listItem}>
                    ⚙️ {tech}
                  </li>
                ))}
              </ul>
            </>
          )}
        </div>
      </div>

      {/* 🔻 Footer */}
      <footer style={styles.footer}>
        Built with ❤️ by <span style={styles.highlight}>React & Node.js</span> | 2025
      </footer>
    </>
  );
}

export default App;

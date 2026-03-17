import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Prism as SyntaxHighlighter } from "react-syntax-highlighter";
import { oneDark } from "react-syntax-highlighter/dist/esm/styles/prism";

const JS_SNIPPET = `fetch("https://api.verilex.ai/fraud-check", {
  method: "POST",
  headers: {
    "Content-Type": "application/json",
    "API-Key": "sk_verilex_xxxxx"
  },
  body: JSON.stringify({
    document_url: "https://example.com/file.pdf"
  })
}).then(res => res.json()).then(console.log);`;

const PY_SNIPPET = `import requests

requests.post(
    "https://api.verilex.ai/fraud-check",
    headers={"API-Key": "sk_verilex_xxxxx"},
    json={"document_url": "https://example.com/file.pdf"},
)`;

const RESPONSE_SNIPPET = `{
  "fraud_score": 0.82,
  "risk_level": "medium",
  "recommendation": "manual review required"
}`;

export default function HowToIntegrateSection() {
  return (
    <section className="bg-[#0a0a0a] py-20">
      <div className="max-w-4xl mx-auto px-6 space-y-8">

        <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }}>
          <h1 className="text-[32px] font-bold text-white mb-2">
            How to Integrate the VeriLex API
          </h1>
          <p className="text-sm text-white/50">
            Follow this step-by-step guide to start verifying documents with the VeriLex fraud detection API.
          </p>
        </motion.div>

        <div className="bg-[#111118] border border-white/10 rounded-xl p-6">
          <h2 className="text-sm font-semibold text-white mb-2">
            Step 1 — Get your API key
          </h2>

          <ul className="text-sm text-white/60 space-y-1">
            <li>
              <Link to="/auth" className="text-indigo-400">Sign up</Link> for a VeriLex account
            </li>
            <li>Choose a pricing plan</li>
            <li>
              Get your API key from the <Link to="/dashboard" className="text-indigo-400">dashboard</Link>
            </li>
          </ul>
        </div>

        <div className="grid md:grid-cols-2 gap-4">

          <div className="bg-[#111118] border border-white/10 rounded-xl p-4">
            <h3 className="text-xs text-white mb-2">JavaScript Example</h3>

            <SyntaxHighlighter
              language="javascript"
              style={oneDark}
              customStyle={{
                margin: 0,
                borderRadius: 8,
                fontSize: 12,
                background: "#050509"
              }}
            >
              {JS_SNIPPET}
            </SyntaxHighlighter>

          </div>

          <div className="bg-[#111118] border border-white/10 rounded-xl p-4">
            <h3 className="text-xs text-white mb-2">Python Example</h3>

            <SyntaxHighlighter
              language="python"
              style={oneDark}
              customStyle={{
                margin: 0,
                borderRadius: 8,
                fontSize: 12,
                background: "#050509"
              }}
            >
              {PY_SNIPPET}
            </SyntaxHighlighter>

          </div>

        </div>

        <div className="bg-[#111118] border border-white/10 rounded-xl p-4">

          <h3 className="text-xs text-white mb-2">
            Example API Response
          </h3>

          <SyntaxHighlighter
            language="json"
            style={oneDark}
            customStyle={{
              margin: 0,
              borderRadius: 8,
              fontSize: 12,
              background: "#050509"
            }}
          >
            {RESPONSE_SNIPPET}
          </SyntaxHighlighter>

        </div>

      </div>
    </section>
  );
}
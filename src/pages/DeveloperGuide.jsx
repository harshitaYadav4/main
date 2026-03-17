import { motion } from "framer-motion";
import { Code2, ShieldCheck, FileText } from "lucide-react";
import { Prism as SyntaxHighlighter } from "react-syntax-highlighter";

const exampleRequest = `curl -X POST "https://api.verilex.ai/verify-document" \\
  -H "Authorization: Bearer <YOUR_JWT>" \\
  -F "file=@/path/to/document.png"`;

const exampleResponse = `{
  "fraud_score": 0.23,
  "tampering_detected": false,
  "ocr_extracted_data": "OCR extracted content from document.png",
  "confidence_score": 0.92,
  "verification_status": "passed"
}`;

const errorCodes = [
  { code: 400, label: "Bad Request", desc: "Validation error, missing parameters, or invalid file." },
  { code: 401, label: "Unauthorized", desc: "Missing or invalid JWT access token." },
  { code: 403, label: "Forbidden", desc: "Insufficient permissions (e.g. admin-only analytics)." },
  { code: 404, label: "Not Found", desc: "The requested resource (API key, log entry, etc.) was not found." },
  { code: 429, label: "Too Many Requests", desc: "Your plan quota has been exceeded." },
  { code: 500, label: "Server Error", desc: "Unexpected error on our side. Retry or contact support." },
];

export default function DeveloperGuide() {
  return (
    <main className="min-h-screen bg-[#0a0a0a] pt-20 pb-16">
      <div className="max-w-5xl mx-auto px-6 space-y-10">
        <motion.section
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="space-y-3"
        >
          <div className="flex items-center gap-3">
            <Code2 size={24} className="text-[#5e6ad2]" />
            <div>
              <h1 className="text-[30px] font-bold tracking-[-0.04em] text-white">
                Developer integration guide
              </h1>
              <p className="text-sm text-white/55">
                Everything you need to integrate the VeriLex Fraud Detection API into your app.
              </p>
            </div>
          </div>

          <div className="grid gap-4 md:grid-cols-3 mt-4">
            <div className="bg-[#111118] border border-white/10 rounded-xl p-4 text-sm text-white/75">
              <div className="text-xs uppercase text-white/40 mb-1">Step 1</div>
              <div className="font-semibold mb-1">Create an account</div>
              <p>Sign up, verify your email, and log in to your dashboard.</p>
            </div>
            <div className="bg-[#111118] border border-white/10 rounded-xl p-4 text-sm text-white/75">
              <div className="text-xs uppercase text-white/40 mb-1">Step 2</div>
              <div className="font-semibold mb-1">Generate an API key</div>
              <p>Go to the API keys section and create a secret key for your environment.</p>
            </div>
            <div className="bg-[#111118] border border-white/10 rounded-xl p-4 text-sm text-white/75">
              <div className="text-xs uppercase text-white/40 mb-1">Step 3</div>
              <div className="font-semibold mb-1">Call the verification API</div>
              <p>Upload a document to <code className="font-mono">/verify-document</code> from your backend.</p>
            </div>
          </div>
        </motion.section>

        <motion.section
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="grid gap-6 md:grid-cols-2"
        >
          <div className="bg-[#111118] border border-white/10 rounded-xl p-4 space-y-3">
            <div className="flex items-center gap-2 text-sm text-white font-semibold">
              <ShieldCheck size={18} className="text-emerald-400" />
              Authentication
            </div>
            <p className="text-xs text-white/60">
              Authenticate using a JWT access token from the dashboard. Include it in each request as:
            </p>
            <div className="bg-black/40 border border-white/10 rounded-lg px-3 py-2 text-xs font-mono text-[#a5b4fc]">
              Authorization: Bearer &lt;your_jwt&gt;
            </div>
          </div>

          <div className="bg-[#111118] border border-white/10 rounded-xl p-4 space-y-3">
            <div className="flex items-center gap-2 text-sm text-white font-semibold">
              <FileText size={18} className="text-[#5e6ad2]" />
              Example request
            </div>
            <p className="text-xs text-white/60">
              Example <code className="font-mono">curl</code> call to the <code className="font-mono">/verify-document</code> endpoint:
            </p>
            <SyntaxHighlighter language="bash">
              {exampleRequest}
            </SyntaxHighlighter>
          </div>
        </motion.section>

        <motion.section
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="grid gap-6 md:grid-cols-2"
        >
          <div className="bg-[#111118] border border-white/10 rounded-xl p-4 space-y-3">
            <div className="text-sm font-semibold text-white">Example response</div>
            <SyntaxHighlighter language="json">
              {exampleResponse}
            </SyntaxHighlighter>
          </div>

          <div className="bg-[#111118] border border-white/10 rounded-xl p-4 space-y-3">
            <div className="text-sm font-semibold text-white">Error codes</div>
            <ul className="space-y-2 text-xs text-white/65">
              {errorCodes.map((e) => (
                <li key={e.code} className="flex items-start gap-2">
                  <span className="font-mono text-white/80 w-12">{e.code}</span>
                  <div>
                    <div className="font-semibold text-white/80">{e.label}</div>
                    <div>{e.desc}</div>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </motion.section>
      </div>
    </main>
  );
}
import { motion } from "framer-motion";

const faqs = [
  {
    q: "What does the VeriLex API do?",
    a: "VeriLex analyzes uploaded documents using fraud detection, tampering detection, and OCR models, and returns a fraud score, tampering flag, OCR text, and confidence.",
  },
  {
    q: "How is the fraud score calculated?",
    a: "The fraud score is a normalized score between 0 and 1 produced by our fraud detection ensemble. Scores under 0.3 usually pass, 0.3–0.7 are flagged for review, and above 0.7 are likely fraudulent.",
  },
  {
    q: "What file types are supported?",
    a: "Most common image formats (JPEG, PNG) and PDFs are supported. If a document cannot be parsed, the API returns an error with details.",
  },
  {
    q: "How is billing handled?",
    a: "Billing is powered by Razorpay. Each plan has a monthly quota of API calls. When you upgrade or downgrade, we update your plan immediately after payment verification.",
  },
];

export default function Faq() {
  return (
    <main className="min-h-screen bg-[#0a0a0a] pt-24 pb-20">
      <div className="max-w-3xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
        >
          <h1 className="text-[32px] font-bold tracking-[-0.04em] text-white mb-2">
            Frequently asked questions
          </h1>
          <p className="text-sm text-white/55">
            Answers to common questions about VeriLex, billing, and integration.
          </p>
        </motion.div>

        <div className="space-y-4">
          {faqs.map((item) => (
            <motion.details
              key={item.q}
              initial={{ opacity: 0, y: 4 }}
              animate={{ opacity: 1, y: 0 }}
              className="bg-[#111118] border border-white/10 rounded-xl px-4 py-3"
            >
              <summary className="cursor-pointer text-sm font-medium text-white flex items-center justify-between">
                {item.q}
                <span className="text-xs text-white/40 ml-3">+</span>
              </summary>
              <p className="text-sm text-white/60 mt-2">{item.a}</p>
            </motion.details>
          ))}
        </div>
      </div>
    </main>
  );
}
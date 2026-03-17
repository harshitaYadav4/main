import { useState } from "react";
import { motion } from "framer-motion";
import { Mail, MessageCircle, AlertTriangle } from "lucide-react";

export default function Support() {
  const [form, setForm] = useState({ email: "", subject: "", message: "" });
  const [sent, setSent] = useState(false);

  function handleSubmit(e) {
    e.preventDefault();
    // In a real app you would POST to a support endpoint or forward to your helpdesk.
    setSent(true);
  }

  return (
    <main className="min-h-screen bg-[#0a0a0a] pt-24 pb-20">
      <div className="max-w-3xl mx-auto px-6 space-y-10">
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <div className="flex items-center gap-3 mb-3">
            <MessageCircle size={24} className="text-[#5e6ad2]" />
            <div>
              <h1 className="text-[30px] font-bold tracking-[-0.04em] text-white">
                Contact support
              </h1>
              <p className="text-sm text-white/55">
                Found an issue or need help integrating the API? Reach out and we’ll respond as soon as possible.
              </p>
            </div>
          </div>

          <form
            onSubmit={handleSubmit}
            className="bg-[#111118] border border-white/10 rounded-xl p-6 space-y-4"
          >
            {sent && (
              <div className="text-xs text-emerald-300 bg-emerald-500/10 border border-emerald-500/40 rounded-md px-3 py-2">
                Message sent. We’ll get back to you on email.
              </div>
            )}

            <div className="space-y-1">
              <label className="text-xs text-white/70">Email</label>
              <div className="relative">
                <Mail
                  size={14}
                  className="absolute left-3 top-1/2 -translate-y-1/2 text-white/40"
                />
                <input
                  type="email"
                  required
                  className="w-full bg-[#050509] border border-white/10 rounded-lg pl-9 pr-3 py-2 text-sm text-white placeholder:text-white/30 focus:outline-none focus:ring-1 focus:ring-[#5e6ad2]"
                  placeholder="you@example.com"
                  value={form.email}
                  onChange={(e) => setForm((f) => ({ ...f, email: e.target.value }))}
                />
              </div>
            </div>

            <div className="space-y-1">
              <label className="text-xs text-white/70">Subject</label>
              <input
                type="text"
                required
                className="w-full bg-[#050509] border border-white/10 rounded-lg px-3 py-2 text-sm text-white placeholder:text-white/30 focus:outline-none focus:ring-1 focus:ring-[#5e6ad2]"
                placeholder="Describe your issue briefly"
                value={form.subject}
                onChange={(e) => setForm((f) => ({ ...f, subject: e.target.value }))}
              />
            </div>

            <div className="space-y-1">
              <label className="text-xs text-white/70">Message</label>
              <textarea
                required
                rows={5}
                className="w-full bg-[#050509] border border-white/10 rounded-lg px-3 py-2 text-sm text-white placeholder:text-white/30 focus:outline-none focus:ring-1 focus:ring-[#5e6ad2] resize-none"
                placeholder="Share logs, error messages, or screenshots (describe them) to help us debug faster."
                value={form.message}
                onChange={(e) => setForm((f) => ({ ...f, message: e.target.value }))}
              />
            </div>

            <button
              type="submit"
              className="inline-flex items-center gap-2 bg-[#5e6ad2] hover:bg-[#4f5db5] text-sm font-semibold text-white rounded-lg px-4 py-2"
            >
              <MessageCircle size={16} />
              Send message
            </button>
          </form>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-[#111118] border border-white/10 rounded-xl p-5 space-y-3"
        >
          <div className="flex items-center gap-2 text-sm font-semibold text-white">
            <AlertTriangle size={16} className="text-amber-300" />
            Troubleshooting quick checklist
          </div>
          <ul className="list-disc list-inside text-xs text-white/60 space-y-1">
            <li>Verify your <code className="font-mono">VITE_API_BASE_URL</code> points to the correct FastAPI URL.</li>
            <li>Ensure you are including <code className="font-mono">Authorization: Bearer &lt;jwt&gt;</code> or <code className="font-mono">X-API-Key</code> in requests.</li>
            <li>Check that your plan includes enough quota for additional API calls.</li>
            <li>Inspect the browser console and network tab for any CORS or HTTP errors.</li>
          </ul>
        </motion.div>
      </div>
    </main>
  );
}
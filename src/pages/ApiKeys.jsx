import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Key, Plus, Trash2, ClipboardCopy } from "lucide-react";
import { generateApiKey, listApiKeys, revokeApiKey } from "../services/apiKeysService";

export default function ApiKeys() {
  const [keys, setKeys] = useState([]);
  const [loading, setLoading] = useState(true);
  const [creating, setCreating] = useState(false);
  const [error, setError] = useState("");
  const [copiedKey, setCopiedKey] = useState(null);

  async function loadKeys() {
    setLoading(true);
    setError("");
    try {
      const all = await listApiKeys();
      setKeys(all);
    } catch (e) {
      console.error(e);
      setError(e.message || "Unable to load API keys");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadKeys();
  }, []);

  async function handleGenerate() {
    setCreating(true);
    setError("");
    try {
      const k = await generateApiKey();
      setKeys((prev) => [k, ...prev]);
    } catch (e) {
      setError(e.message || "Failed to generate key");
    } finally {
      setCreating(false);
    }
  }

  async function handleRevoke(key) {
    if (!window.confirm("Revoke this API key? Existing integrations using it will stop working.")) {
      return;
    }
    try {
      await revokeApiKey(key);
      setKeys((prev) => prev.filter((k) => k.key !== key));
    } catch (e) {
      alert(e.message || "Failed to revoke key");
    }
  }

  async function handleCopy(key) {
    try {
      await navigator.clipboard.writeText(key);
      setCopiedKey(key);
      setTimeout(() => setCopiedKey(null), 2000);
    } catch {
      alert("Unable to copy to clipboard");
    }
  }

  return (
    <main className="min-h-screen bg-[#0a0a0a] pt-20 pb-16">
      <div className="max-w-5xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8 flex items-center justify-between"
        >
          <div className="flex items-center gap-3">
            <Key className="text-amber-300" size={24} />
            <div>
              <h1 className="text-[26px] font-bold tracking-[-0.03em] text-white">
                API keys
              </h1>
              <p className="text-sm text-white/45">
                Generate and manage keys used to call the VeriLex Fraud Detection API.
              </p>
            </div>
          </div>

          <Link
            to="/dashboard"
            className="text-xs text-white/60 hover:text-white underline-offset-4 hover:underline"
          >
            Back to dashboard
          </Link>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-[#111118] border border-white/10 rounded-xl p-5 space-y-4"
        >
          <div className="flex items-center justify-between gap-4">
            <div>
              <h2 className="text-sm font-semibold text-white">Manage keys</h2>
              <p className="text-xs text-white/50 mt-1">
                Each key is secret. Store it securely and rotate it regularly.
              </p>
            </div>
            <button
              disabled={creating}
              onClick={handleGenerate}
              className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg bg-[#5e6ad2] hover:bg-[#4f5db5] text-xs font-semibold"
            >
              <Plus size={14} />
              {creating ? "Creating..." : "Generate key"}
            </button>
          </div>

          {error && (
            <div className="text-xs text-red-300 bg-red-500/10 border border-red-500/40 rounded-md px-3 py-2">
              {error}
            </div>
          )}

          {loading ? (
            <div className="text-sm text-white/50 py-6">Loading keys…</div>
          ) : keys.length === 0 ? (
            <div className="text-sm text-white/50 py-6">
              No API keys yet. Generate one to start integrating with VeriLex.
            </div>
          ) : (
            <div className="space-y-2">
              {keys.map((k) => (
                <div
                  key={k.id}
                  className="flex items-center justify-between gap-4 rounded-lg border border-white/10 bg-black/20 px-3 py-2"
                >
                  <div className="flex-1">
                    <div className="text-xs font-mono text-[#a5b4fc] break-all">
                      {k.key}
                    </div>
                    <div className="flex gap-3 text-[11px] text-white/40 mt-1">
                      <span>
                        Status:{" "}
                        <span className={k.is_active ? "text-emerald-300" : "text-red-300"}>
                          {k.is_active ? "active" : "revoked"}
                        </span>
                      </span>
                      {k.created_at && (
                        <span>
                          Created:{" "}
                          {new Date(k.created_at).toLocaleString(undefined, {
                            day: "numeric",
                            month: "short",
                            year: "numeric",
                          })}
                        </span>
                      )}
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => handleCopy(k.key)}
                      className="inline-flex items-center gap-1 rounded-md border border-white/15 px-2 py-1 text-[11px] text-white/70 hover:bg-white/5"
                    >
                      <ClipboardCopy size={14} />
                      {copiedKey === k.key ? "Copied" : "Copy"}
                    </button>
                    <button
                      disabled={!k.is_active}
                      onClick={() => handleRevoke(k.key)}
                      className="inline-flex items-center gap-1 rounded-md border border-red-500/40 text-red-300 px-2 py-1 text-[11px] hover:bg-red-500/10 disabled:opacity-40"
                    >
                      <Trash2 size={14} />
                      Revoke
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </motion.div>
      </div>
    </main>
  );
}
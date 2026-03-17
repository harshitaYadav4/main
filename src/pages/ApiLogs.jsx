import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Activity } from "lucide-react";
import { getApiLogs } from "../services/logsService";

export default function ApiLogs() {
  const [logs, setLogs] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    (async () => {
      setLoading(true);
      try {
        const l = await getApiLogs(100);
        setLogs(l);
      } catch (e) {
        console.error(e);
      } finally {
        setLoading(false);
      }
    })();
  }, []);

  return (
    <main className="min-h-screen bg-[#0a0a0a] pt-20 pb-16">
      <div className="max-w-5xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8 flex items-center justify-between"
        >
          <div className="flex items-center gap-3">
            <Activity size={24} className="text-emerald-400" />
            <div>
              <h1 className="text-[26px] font-bold tracking-[-0.03em] text-white">
                API logs
              </h1>
              <p className="text-sm text-white/45">
                Recent document verification calls, fraud scores and response times.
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
          className="bg-[#111118] border border-white/10 rounded-xl overflow-hidden"
        >
          {loading ? (
            <div className="p-8 text-sm text-white/60 text-center">Loading logs…</div>
          ) : logs.length === 0 ? (
            <div className="p-8 text-sm text-white/60 text-center">
              No logs yet. Start calling the <code className="font-mono">/verify-document</code> API.
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-left">
                <thead>
                  <tr className="border-b border-white/10 text-[11px] text-white/50 uppercase tracking-wider">
                    <th className="px-5 py-3">Endpoint</th>
                    <th className="px-5 py-3">Fraud score</th>
                    <th className="px-5 py-3">Tampering</th>
                    <th className="px-5 py-3">Confidence</th>
                    <th className="px-5 py-3">Status</th>
                    <th className="px-5 py-3">Response time</th>
                    <th className="px-5 py-3">Timestamp</th>
                  </tr>
                </thead>
                <tbody>
                  {logs.map((log) => (
                    <tr
                      key={log.id}
                      className="border-b border-white/5 last:border-0 text-sm text-white/80"
                    >
                      <td className="px-5 py-3 font-mono text-xs text-[#a5b4fc]">
                        {log.endpoint}
                      </td>
                      <td className="px-5 py-3">
                        {log.fraud_score != null ? log.fraud_score.toFixed(2) : "—"}
                      </td>
                      <td className="px-5 py-3">
                        {log.tampering_detected == null
                          ? "—"
                          : log.tampering_detected
                          ? "Yes"
                          : "No"}
                      </td>
                      <td className="px-5 py-3">
                        {log.confidence != null ? (log.confidence * 100).toFixed(0) + "%" : "—"}
                      </td>
                      <td className="px-5 py-3">
                        <span
                          className={`inline-flex px-2 py-0.5 rounded text-xs font-medium ${
                            log.status === "passed"
                              ? "bg-emerald-500/20 text-emerald-300"
                              : log.status === "failed"
                              ? "bg-red-500/20 text-red-300"
                              : "bg-yellow-500/10 text-yellow-200"
                          }`}
                        >
                          {log.status}
                        </span>
                      </td>
                      <td className="px-5 py-3 text-xs text-white/60">
                        {log.response_time_ms != null
                          ? `${log.response_time_ms.toFixed(0)} ms`
                          : "—"}
                      </td>
                      <td className="px-5 py-3 text-xs text-white/60">
                        {log.created_at
                          ? new Date(log.created_at).toLocaleString()
                          : "—"}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </motion.div>
      </div>
    </main>
  );
}
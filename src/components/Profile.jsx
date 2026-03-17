import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { User, Building2, Mail, Lock } from "lucide-react";
import { getProfile, updateProfile } from "../services/userService";

export default function Profile() {
  const [profile, setProfile] = useState(null);
  const [form, setForm] = useState({ name: "", company: "", password: "" });
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  useEffect(() => {
    (async () => {
      setLoading(true);
      setError("");
      try {
        const p = await getProfile();
        setProfile(p);
        setForm({ name: p.name || "", company: p.company || "", password: "" });
      } catch (e) {
        console.error(e);
        setError(e.message || "Unable to load profile");
      } finally {
        setLoading(false);
      }
    })();
  }, []);

  async function handleSubmit(e) {
    e.preventDefault();
    setSaving(true);
    setError("");
    setMessage("");
    try {
      const updated = await updateProfile({
        name: form.name,
        company: form.company,
        password: form.password || undefined,
      });
      setProfile(updated);
      setForm((f) => ({ ...f, password: "" }));
      setMessage("Profile updated");
    } catch (e) {
      setError(e.message || "Failed to update profile");
    } finally {
      setSaving(false);
    }
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-[#0a0a0a] flex items-center justify-center">
        <span className="text-sm text-white/60">Loading profile…</span>
      </div>
    );
  }

  if (!profile) {
    return (
      <div className="min-h-screen bg-[#0a0a0a] flex items-center justify-center">
        <span className="text-sm text-red-300">Profile not available.</span>
      </div>
    );
  }

  return (
    <main className="min-h-screen bg-[#0a0a0a] pt-20 pb-16">
      <div className="max-w-3xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8 flex items-center justify-between"
        >
          <div className="flex items-center gap-3">
            <User size={24} className="text-[#5e6ad2]" />
            <div>
              <h1 className="text-[26px] font-bold tracking-[-0.03em] text-white">
                Profile
              </h1>
              <p className="text-sm text-white/45">
                Manage your personal details and account password.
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

        <motion.form
          onSubmit={handleSubmit}
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-[#111118] border border-white/10 rounded-xl p-6 space-y-5"
        >
          {error && (
            <div className="text-xs text-red-300 bg-red-500/10 border border-red-500/40 rounded-md px-3 py-2">
              {error}
            </div>
          )}
          {message && (
            <div className="text-xs text-emerald-300 bg-emerald-500/10 border border-emerald-500/40 rounded-md px-3 py-2">
              {message}
            </div>
          )}

          <div className="space-y-1">
            <label className="text-xs font-medium text-white/70">Email</label>
            <div className="flex items-center gap-2 bg-[#050509] border border-white/10 rounded-lg px-3 py-2 text-sm text-white/70">
              <Mail size={14} className="text-white/40" />
              <span>{profile.email}</span>
            </div>
          </div>

          <div className="grid gap-4 md:grid-cols-2">
            <div className="space-y-1">
              <label className="text-xs font-medium text-white/70">Name</label>
              <div className="relative">
                <User
                  size={14}
                  className="absolute left-3 top-1/2 -translate-y-1/2 text-white/40"
                />
                <input
                  type="text"
                  className="w-full bg-[#050509] border border-white/10 rounded-lg pl-9 pr-3 py-2 text-sm text-white placeholder:text-white/30 focus:outline-none focus:ring-1 focus:ring-[#5e6ad2]"
                  placeholder="Your name"
                  value={form.name}
                  onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))}
                />
              </div>
            </div>

            <div className="space-y-1">
              <label className="text-xs font-medium text-white/70">Company</label>
              <div className="relative">
                <Building2
                  size={14}
                  className="absolute left-3 top-1/2 -translate-y-1/2 text-white/40"
                />
                <input
                  type="text"
                  className="w-full bg-[#050509] border border-white/10 rounded-lg pl-9 pr-3 py-2 text-sm text-white placeholder:text-white/30 focus:outline-none focus:ring-1 focus:ring-[#5e6ad2]"
                  placeholder="Your company"
                  value={form.company}
                  onChange={(e) => setForm((f) => ({ ...f, company: e.target.value }))}
                />
              </div>
            </div>
          </div>

          <div className="space-y-1">
            <label className="text-xs font-medium text-white/70">
              New password <span className="text-white/40">(optional)</span>
            </label>
            <div className="relative">
              <Lock
                size={14}
                className="absolute left-3 top-1/2 -translate-y-1/2 text-white/40"
              />
              <input
                type="password"
                className="w-full bg-[#050509] border border-white/10 rounded-lg pl-9 pr-3 py-2 text-sm text-white placeholder:text-white/30 focus:outline-none focus:ring-1 focus:ring-[#5e6ad2]"
                placeholder="Leave blank to keep current password"
                value={form.password}
                onChange={(e) => setForm((f) => ({ ...f, password: e.target.value }))}
              />
            </div>
          </div>

          <button
            type="submit"
            disabled={saving}
            className="inline-flex items-center justify-center rounded-lg bg-[#5e6ad2] hover:bg-[#4f5db5] text-sm font-semibold text-white px-4 py-2 mt-2 disabled:bg-[#3d4085]"
          >
            {saving ? "Saving…" : "Save changes"}
          </button>
        </motion.form>
      </div>
    </main>
  );
}
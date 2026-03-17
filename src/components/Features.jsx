import { motion } from "framer-motion";

const features = [
  {
    title: "AI Verification",
    desc: "Detect forged legal documents instantly",
    color: "#6366f1",
  },
  {
    title: "Fraud Detection",
    desc: "Identify tampered seals and signatures",
    color: "#22c55e",
  },
  {
    title: "API Verification",
    desc: "Cross-check with government databases",
    color: "#f59e0b",
  },
  {
    title: "Audit Logs",
    desc: "Immutable blockchain verification records",
    color: "#ef4444",
  },
];

export default function Features() {
  return (
    <section className="py-20 px-6 max-w-7xl mx-auto">
      <h2 className="text-3xl font-bold text-white mb-10 text-center">
        Features
      </h2>

      <div className="grid md:grid-cols-2 gap-6">
        {features.map((feature, i) => (
          <motion.div
            key={i}
            whileHover={{ scale: 1.03 }}
            className="p-6 rounded-xl border border-white/10"
            style={{ backgroundColor: `${feature.color}20` }}
          >
            <h3 className="text-xl font-semibold text-white">
              {feature.title}
            </h3>

            <p className="text-white/60 mt-2">{feature.desc}</p>

            <div
              className="h-[2px] mt-4"
              style={{
                background: `linear-gradient(90deg, transparent, ${feature.color}60, transparent)`,
              }}
            />
          </motion.div>
        ))}
      </div>
    </section>
  );
}
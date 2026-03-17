import { Link } from "react-router-dom";

export default function Hero() {
  return (
    <section className="text-center py-32 px-6">
      <h1 className="text-5xl font-bold text-white">
        VeriLex AI 
      </h1>

      <p className="text-white/60 mt-4 max-w-xl mx-auto">
        Verify legal documents instantly using AI & blockchain
      </p>

      <div className="mt-6 flex justify-center gap-4">
        <Link
          to="/features"
          className="bg-white text-black px-6 py-3 rounded-lg font-semibold"
        >
          Explore Features
        </Link>

        <Link
          to="/pricing"
          className="border border-white/20 px-6 py-3 rounded-lg text-white"
        >
          View Pricing
        </Link>
      </div>
    </section>
  );
}
import { Link } from "react-router-dom";

export default function CTASection() {
  return (
    <section className="text-center py-20">
      <h2 className="text-3xl font-bold text-white">
        Get Started Today
      </h2>

      <p className="text-white/60 mt-3">
        Start verifying documents in seconds
      </p>

      <Link
        to="/features"
        className="inline-block mt-6 bg-white text-black px-6 py-3 rounded-lg"
      >
        Explore Now
      </Link>
    </section>
  );
}
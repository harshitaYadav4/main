import Pricing from "../components/Pricing";
import CTASection from "../components/CTASection";
import { motion } from "framer-motion";
import { HelpCircle, ChevronDown } from "lucide-react";
import { useState } from "react";
import { useNavigate } from "react-router-dom";

const faqs = [
  {
    q: "Can I switch plans later?",
    a: "Yes, you can upgrade or downgrade your plan at any time.",
  },
  {
    q: "Is there a free trial?",
    a: "All paid plans come with a 14-day free trial.",
  },
  {
    q: "What payment methods do you accept?",
    a: "We accept all major cards.",
  },
];

function FAQItem({ q, a }) {
  const [open, setOpen] = useState(false);
  return (
    <div className="border-b border-white/[0.06]">
      <button
        className="w-full text-left py-4 flex items-center justify-between"
        onClick={() => setOpen(!open)}
      >
        <span className="text-[15px] text-white/75">{q}</span>
        <ChevronDown
          size={16}
          className={`text-white/30 ${open ? "rotate-180" : ""}`}
        />
      </button>
      {open && (
        <motion.div className="pb-4 text-[14px] text-white/45">
          {a}
        </motion.div>
      )}
    </div>
  );
}

export default function PricingPage() {
  const navigate = useNavigate();

  // ✅ Razorpay script loader
  function loadRazorpay() {
    return new Promise((resolve) => {
      const script = document.createElement("script");
      script.src = "https://checkout.razorpay.com/v1/checkout.js";
      script.onload = () => resolve(true);
      script.onerror = () => resolve(false);
      document.body.appendChild(script);
    });
  }

  // ✅ PAYMENT FUNCTION
  async function handlePayment(plan, amount) {
    const loaded = await loadRazorpay();

    if (!loaded) {
      alert("Razorpay failed to load");
      return;
    }

    const options = {
      key: "rzp_test_XXXXXXXX", // 🔴 PUT YOUR KEY HERE
      amount: amount * 100,
      currency: "INR",
      name: "VeriLex AI",
      description: `${plan} plan`,

      handler: function (response) {
        console.log(response);

        // ✅ Save data locally
        localStorage.setItem("plan", plan);
        localStorage.setItem(
          "apiKey",
          "vlx_" + Math.random().toString(36).slice(2)
        );

        alert("Payment Successful 🎉");
        navigate("/dashboard");
      },

      theme: {
        color: "#5e6ad2",
      },
    };

    const rzp = new window.Razorpay(options);
    rzp.open();
  }

  return (
    <main className="pt-20">
      <section className="py-16 text-center">
        <div className="max-w-4xl mx-auto px-6">
          <motion.h1 className="text-[52px] font-bold text-white mb-4">
            Pricing
          </motion.h1>
          <p className="text-white/40">Start free. Scale as you grow.</p>
        </div>
      </section>

      {/* ✅ PASS FUNCTION */}
      <Pricing handlePayment={handlePayment} />

      <section className="py-20 max-w-3xl mx-auto px-6">
        <h2 className="text-[28px] text-white mb-6">
          Frequently asked questions
        </h2>

        {faqs.map((faq) => (
          <FAQItem key={faq.q} {...faq} />
        ))}
      </section>

      <CTASection />
    </main>
  );
}
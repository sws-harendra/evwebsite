import { motion } from "framer-motion";
import { useState } from "react";

function Pricing() {
  const [annual, setAnnual] = useState(true);

  const plans = [
    {
      name: "EVION Power 365",
      price: annual ? "46 ₹/kWh" : "52 ₹/kWh",
      sub: annual ? "₹1049 per year" : "₹99 per month",
      highlight: true,
    },
    {
      name: "EVION Motion 365",
      price: annual ? "58 ₹/kWh" : "63 ₹/kWh",
      sub: annual ? "₹549 per year" : "₹59 per month",
    },
    {
      name: "EVION Go",
      price: "77 ₹/kWh",
      sub: "No subscription required",
    },
    {
      name: "EVION Direct",
      price: "81 ₹/kWh",
      sub: "Pay on-site instantly",
    },
  ];

  return (
    <section className="relative py-24 bg-gradient-to-br 
                        from-indigo-950 via-purple-950 to-black
                        text-white overflow-hidden">

      <div className="max-w-7xl mx-auto px-6">

        {/* Heading */}
        <motion.h2
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-4xl md:text-6xl font-bold text-center mb-12
                     bg-gradient-to-r from-purple-400 via-fuchsia-500 to-pink-500
                     bg-clip-text text-transparent"
        >
          Flexible Pricing Plans
        </motion.h2>

        {/* Toggle */}
        <div className="flex justify-center mb-16">
          <div className="relative bg-white/10 backdrop-blur-xl
                          rounded-full p-1 flex">

            <button
              onClick={() => setAnnual(true)}
              className={`px-6 py-2 rounded-full text-sm font-medium transition
                ${annual ? "bg-gradient-to-r from-purple-600 to-pink-500 text-white"
                         : "text-gray-300"}`}
            >
              Pay Annually
            </button>

            <button
              onClick={() => setAnnual(false)}
              className={`px-6 py-2 rounded-full text-sm font-medium transition
                ${!annual ? "bg-gradient-to-r from-purple-600 to-pink-500 text-white"
                          : "text-gray-300"}`}
            >
              Pay Monthly
            </button>
          </div>
        </div>

        {/* Cards */}
        <div className="grid gap-10 
                        sm:grid-cols-1 
                        md:grid-cols-2 
                        lg:grid-cols-4">

          {plans.map((plan, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: i * 0.15 }}
              whileHover={{ y: -12 }}
              className={`relative group p-8 rounded-3xl
                backdrop-blur-xl border border-white/10
                transition duration-500
                ${plan.highlight
                  ? "bg-gradient-to-br from-purple-700/40 to-pink-600/40 shadow-[0_0_40px_rgba(168,85,247,0.5)]"
                  : "bg-white/5"}`}
            >

              {/* Glow on hover */}
              <div className="absolute inset-0 rounded-3xl
                              bg-gradient-to-r from-purple-600 via-fuchsia-500 to-pink-500
                              opacity-0 group-hover:opacity-10
                              transition duration-500 blur-xl">
              </div>

              <div className="relative z-10">

                <h3 className="text-xl font-semibold mb-6">
                  {plan.name}
                </h3>

                <p className="text-4xl font-bold mb-4 
                              bg-gradient-to-r from-purple-400 to-pink-400
                              bg-clip-text text-transparent">
                  {plan.price}
                </p>

                <p className="text-sm text-gray-300 mb-10">
                  {plan.sub}
                </p>

                <button className="w-full py-3 rounded-full 
                                   border border-white/30
                                   hover:bg-gradient-to-r 
                                   hover:from-purple-600 
                                   hover:to-pink-500
                                   transition duration-300">
                  {plan.highlight ? "Subscribe Now" : "Get Started"}
                </button>

              </div>
            </motion.div>
          ))}

        </div>

      </div>
    </section>
  );
}

export default Pricing;

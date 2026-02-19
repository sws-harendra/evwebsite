"use client";

import { motion } from "framer-motion";
import Navbar from "../Navbar";
import Logo from "../sections/Logo";
import Footer from "../Footer";
import carLogo from "../../video/carLogo.mp4";
import smartCharge from "../../images/smartCharge.png";
import india from "../../images/india.png";


export default function About() {
  return (
    <div className="bg-white text-gray-900">

      <Logo />
      <Navbar />

      {/* ================= HERO VIDEO (UNCHANGED) ================= */}
      <section className="relative bg-black w-full overflow-hidden">
        <div className="relative pt-10 w-full aspect-video md:h-[85vh]">
          <video
            autoPlay
            muted
            loop
            playsInline
            className="w-full h-full object-cover"
          >
            <source src={carLogo} type="video/mp4" />
          </video>

          <div className="absolute inset-0 bg-black/50 flex items-center justify-center text-center px-6">
            <div>
              <h1 className="text-xl pt-20 md:text-6xl font-bold text-white">
                Powering the Future of Electric Mobility
              </h1>
              <p className="text-gray-200 mt-6 max-w-2xl mx-auto">
                Powering the Future of Electric Mobility
              </p>
            </div>
          </div>
        </div>
      </section>


      {/* ================= INTRO + FULL STORY ================= */}
      <section className="py-24 bg-gray-50">
        <div className="max-w-6xl mx-auto px-6 text-center">

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="text-4xl font-bold mb-8"
          >
            Who We Are
          </motion.h2>

          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="text-lg text-gray-700 leading-relaxed max-w-3xl mx-auto mb-6"
          >
            EVION is a pioneering electric vehicle (EV) charging network
            dedicated to accelerating the adoption of EVs across Bihar and
            Eastern India. Our mission is to enable sustainable travel,
            eliminate range anxiety, and power the future with reliable,
            technologically advanced charging infrastructure.
          </motion.p>

          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ delay: 0.4 }}
            className="text-lg text-gray-700 leading-relaxed max-w-3xl mx-auto"
          >
            Founded with a vision to bridge the infrastructure gap for EV
            drivers, we bring together world-class technology, deep
            local understanding, and a community-first philosophy. We’re not
            just building stations — we’re powering progress.
          </motion.p>

        </div>
      </section>

      {/* ================= OUR MISSION ================= */}
<section className="py-28 bg-gradient-to-r from-indigo-900 via-purple-900 to-black text-white">
  <div className="max-w-6xl mx-auto px-6 grid md:grid-cols-2 gap-16 items-center">

    {/* LEFT TEXT */}
    <motion.div
      initial={{ opacity: 0, x: -40 }}
      whileInView={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.8 }}
    >
      <h2 className="text-4xl font-bold mb-8">
        Our Mission
      </h2>

      <p className="text-lg text-gray-300 leading-relaxed mb-6">
        Our mission is simple yet powerful: to eliminate range anxiety
        and empower every EV driver in India to travel without fear.
      </p>

      <p className="text-lg text-gray-300 leading-relaxed mb-6">
        We believe charging should be fast, reliable, accessible,
        and seamlessly integrated into everyday life.
      </p>

      <p className="text-lg text-gray-300 leading-relaxed">
        Every EVION station represents progress — a step toward
        cleaner air, sustainable mobility, and a future-ready India.
      </p>
    </motion.div>

    {/* RIGHT DESIGN BOX */}
    <motion.div
      initial={{ opacity: 0, x: 40 }}
      whileInView={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.8 }}
      className="bg-white/10 backdrop-blur-md p-10 rounded-3xl border border-white/20"
    >
      <h3 className="text-2xl font-semibold mb-6">
        What Drives Us
      </h3>

      <ul className="space-y-4 text-gray-200">
        <li>✓ Building reliable EV infrastructure</li>
        <li>✓ Supporting India’s green mobility revolution</li>
        <li>✓ Empowering local communities</li>
        <li>✓ Creating future-ready transport solutions</li>
      </ul>
    </motion.div>

  </div>
</section>

      {/* ================= VALUES & PILLARS ================= */}
      <section className="py-24 bg-gradient-to-r from-indigo-900 via-purple-900 to-black text-white">
        <div className="max-w-6xl mx-auto px-6">

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="text-4xl font-bold text-center mb-12"
          >
            What We Stand For
          </motion.h2>

          <div className="grid md:grid-cols-4 gap-8 text-center">

            <ValueCard title="Reliability" desc="Charging uptime you can count on." />
            <ValueCard title="Innovation" desc="Constantly redefining charging tech." />
            <ValueCard title="Sustainability" desc="Clean energy for tomorrow." />
            <ValueCard title="Community" desc="Built for drivers, by locals." />

          </div>
        </div>
      </section>


      {/* ================= IMPACT STATISTICS ================= */}
      <section className="py-24 bg-white">
        <div className="max-w-6xl mx-auto px-6 text-center">

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="text-4xl font-bold mb-12"
          >
            EVION by the Numbers
          </motion.h2>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">

            <StatCard number="120+" label="Charging Stations" />
            <StatCard number="50K+" label="Active Users" />
            <StatCard number="99%" label="Network Uptime" />
            <StatCard number="24/7" label="Support Availability" />

          </div>

        </div>
      </section>

      {/* ================= TRAVEL THROUGH INDIA ================= */}
<section className="py-28 bg-gray-50 bg-gradient-to-r from-indigo-900 via-purple-900 to-black text-white">
  <div className="max-w-6xl mx-auto px-6">

    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8 }}
      className="text-center mb-16"
    >
      <h2 className="text-4xl font-bold text-white">
        Travel Across India with EVION
      </h2>

      <p className="text-lg text-gray-200 mt-6 max-w-3xl mx-auto">
        From Patna to Delhi, from highways to city centers —
        EVION is building a connected charging network that
        enables seamless EV travel across India.
      </p>
    </motion.div>

    {/* MAP / NETWORK VISUAL PLACEHOLDER */}
    <motion.div
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      transition={{ duration: 1 }}
      className="h-[350px] md:h-auto bg-gradient-to-br from-indigo-100 to-purple-100 
                 rounded-3xl flex items-center justify-center text-gray-600 
                 font-semibold text-lg shadow-inner"
    >
      <img src={india} alt="india"  className="bg-cover bg-no-repeat"/>
    </motion.div>

    {/* FEATURE GRID */}
    <div className="grid md:grid-cols-3 gap-10 mt-16">

      <motion.div
        whileHover={{ scale: 1.05 }}
        className="bg-white p-8 rounded-2xl shadow"
      >
        <h3 className="text-xl font-semibold text-indigo-700 mb-4">
          Highway Fast Charging
        </h3>
        <p className="text-gray-600">
          Strategically placed ultra-fast DC chargers
          along major highways for long-distance travel.
        </p>
      </motion.div>

      <motion.div
        whileHover={{ scale: 1.05 }}
        className="bg-white p-8 rounded-2xl shadow"
      >
        <h3 className="text-xl font-semibold text-indigo-700 mb-4">
          Urban Coverage
        </h3>
        <p className="text-gray-600">
          Expanding across metro cities and tier-2 cities
          to make daily EV commuting effortless.
        </p>
      </motion.div>

      <motion.div
        whileHover={{ scale: 1.05 }}
        className="bg-white p-8 rounded-2xl shadow"
      >
        <h3 className="text-xl font-semibold text-indigo-700 mb-4">
          Future Expansion
        </h3>
        <p className="text-gray-600">
          Aggressive expansion plans to connect
          Eastern India to the national EV ecosystem.
        </p>
      </motion.div>

    </div>

  </div>
</section>



      {/* ================= TECHNOLOGY & NETWORK ================= */}
      <section className="py-24 pb-10 bg-gradient-to-r from-gray-50 to-white">
        <div className="max-w-6xl mx-auto px-6 grid md:grid-cols-2 gap-12 items-center">

          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
          >
            <h2 className="text-3xl font-bold text-indigo-700 mb-6">
              Advanced Charging Technology
            </h2>

            <p className="text-gray-700 leading-relaxed mb-4">
              Our stations feature cutting-edge fast and slow charging solutions
              equipped with smart connectivity, dynamic load balancing, and
              real-time diagnostics.
            </p>

            <p className="text-gray-700 leading-relaxed">
              Each EVION charger is designed for durability, efficiency, and
              seamless user experience — whether you’re a daily commuter or
              long-distance traveler.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
          >
            <img
             src={smartCharge}
             alt="pic"
             className="bg-gray-200   rounded-3xl"/>
          </motion.div>

        </div>
      </section>


      {/* ================= EMPLOYEE CULTURE ================= */}
      <section className="py-24 bg-gradient-to-r from-indigo-900 via-purple-900 to-black text-white">
        <div className="max-w-6xl mx-auto px-6 text-center">

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="text-4xl font-bold mb-10"
          >
            Life at EVION
          </motion.h2>

          <p className="text-lg text-gray-300 leading-relaxed max-w-4xl mx-auto mb-8">
            We believe in a workplace where innovation, respect, and growth fuel
            each other. Our team thrives on solving real-world challenges and
            building solutions that matter.
          </p>

          <div className="grid md:grid-cols-3 gap-8">
            <CultureCard title="Growth Opportunities" />
            <CultureCard title="Collaborative Teams" />
            <CultureCard title="Impact-Driven Work" />
          </div>

        </div>
      </section>


      {/* ================= CAREERS ================= */}
      <section className="py-24 ">
        <div className="max-w-6xl mx-auto px-6 grid md:grid-cols-2 gap-16">

          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
          >
            <h2 className="text-4xl font-bold mb-6 text-indigo-800">
              Careers at EVION
            </h2>

            <p className="text-gray-700 leading-relaxed mb-6">
              Join our growing team and help shape the future of electric
              transportation. We hire engineers, technicians, strategists,
              customer support, and more.
            </p>

            <button className="px-8 py-3 rounded-full 
                               bg-gradient-to-r from-purple-600 to-pink-500 
                               text-white font-semibold">
              View Open Positions
            </button>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
          >
            <div className="bg-indigo-50 p-8 rounded-2xl shadow">
              <h3 className="text-xl font-semibold mb-4 text-indigo-700">
                Benefits
              </h3>

              <ul className="list-disc list-inside text-gray-700 space-y-2">
                <li>Competitive Compensation</li>
                <li>Health & Life Insurance</li>
                <li>Continuous Learning Stipend</li>
                <li>Supportive Team Culture</li>
              </ul>
            </div>
          </motion.div>

        </div>
      </section>


      {/* ================= CTA ================= */}
      <section className="py-24 bg-gradient-to-r from-indigo-900 via-purple-900 to-black text-white text-center">
        <motion.h2
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          className="text-4xl font-bold mb-6"
        >
          Be Part of the EVION Vision
        </motion.h2>

        <p className="text-lg text-gray-300 mb-8">
          Together, we are driving change for cleaner mobility and lasting impact.
        </p>

        <button className="px-10 py-4 bg-white text-indigo-900 rounded-full font-semibold">
          Connect With Us
        </button>
      </section>

      <Footer />

    </div>
  );
}

/* ================= COMPONENTS ================= */

function ValueCard({ title, desc }) {
  return (
    <motion.div
      whileHover={{ scale: 1.05 }}
      className="bg-white p-8 rounded-2xl shadow hover:shadow-md transition"
    >
      <h3 className="text-xl font-semibold mb-2 text-indigo-700">
        {title}
      </h3>
      {desc && <p className="text-gray-700">{desc}</p>}
    </motion.div>
  );
}

function StatCard({ number, label }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      className="bg-indigo-50 text-indigo-900 p-8 rounded-2xl shadow"
    >
      <h3 className="text-4xl font-bold">{number}</h3>
      <p className="mt-2">{label}</p>
    </motion.div>
  );
}

function CultureCard({ title }) {
  return (
    <motion.div
      whileHover={{ scale: 1.05 }}
      className="bg-white p-8 rounded-2xl shadow hover:shadow-md transition"
    >
      <h4 className="font-semibold text-indigo-800">{title}</h4>
    </motion.div>
  );
}

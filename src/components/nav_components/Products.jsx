"use client";

import { motion } from "framer-motion";
import Navbar from "../Navbar";
import Logo from "../sections/Logo";
import Footer from "../Footer";
import app from '../../images/app.png'
import battery from '../../images/battery.png'
import play_store from '../../images/play_store.png'
import app_store from '../../images/app_store.png'
import car3 from '../../video/car3.mp4'


export default function Products() {
  return (
    <div className="bg-black">
    <div className="min-h-screen bg-gradient-to-br from black via-purple-900 to-black text-white overflow-hidden">

      <Logo />
      <Navbar />

      {/* ================================================= */}
      {/* ================ HERO APP SHOWCASE ============== */}
      {/* ================================================= */}
      <section className="py-32">
        <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-16 items-center">

          {/* LEFT CONTENT */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h1 className="text-5xl md:text-6xl font-bold leading-tight mb-6">
              EVION App <br />
              <span className="bg-gradient-to-r from-pink-500 to-fuchsia-500 bg-clip-text text-transparent">
                Smart Charging
              </span>
            </h1>

            <p className="text-gray-300 text-lg leading-relaxed mb-8">
              Control your charging sessions, track usage, monitor stations
              in real-time and pay securely — all from your phone.
            </p>

            <div className="flex gap-6">
              <button className="bg-pink-600 px-8 py-4 rounded-full font-semibold hover:scale-105 transition">
                Download App
              </button>
              <button className="border border-white/30 px-8 py-4 rounded-full hover:bg-white hover:text-black transition">
                Learn More
              </button>
            </div>
            <div className="flex mt-10 gap-6 items-center">
              <img
                src={play_store}
                alt="Google Play"
                className="h-15 md:h-20 rounded-xl p- border-2 border-gray-400 hover:scale-105 transition"
              />
              <img
                src={app_store}
                alt="App Store"
                className="h-15 md:h-20 rounded-xl p- border-2 border-gray-400 hover:scale-105 transition-10 md:h-20 rounded-4xl border-2 border-gray-400 hover:scale-105 transition"
              />
            </div>

          </motion.div>

          {/* RIGHT FLOATING PHONE */}
          <motion.div
            animate={{ y: [0, -20, 0] }}
            transition={{ duration: 4, repeat: Infinity }}
            className="relative flex justify-center"
          >
            <div className="absolute w-80 h-80 bg-pink-600/30 blur-3xl rounded-full"></div>
            <img
              src = {app}
              alt="EVION App"
              className="relative w-[300px] md:w-[380px] drop-shadow-2xl rounded-xl"
            />
          </motion.div>

        </div>
      </section>

      {/* ================================================= */}
{/* ================= APP VIDEO SECTION ============== */}
{/* ================================================= */}
<section className="py-28">
  <div className="max-w-6xl mx-auto px-6 text-center">

    <motion.h2
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      className="text-4xl font-bold mb-12"
    >
      Experience EVION in Action
    </motion.h2>

    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      whileInView={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.8 }}
      className="relative rounded-3xl overflow-hidden shadow-2xl"
    >
      <video
        autoPlay
        muted
        loop
        playsInline
        className="w-full h-[300px] md:h-[500px] object-cover"
      >
        <source src={car3} type="video/mp4" />
      </video>
    </motion.div>

  </div>
</section>

<section className="py-32 relative">
  <div className="max-w-7xl mx-auto px-6 text-center">

    <h2 className="text-5xl font-bold mb-6">
      Powerful App Features
    </h2>

    <p className="text-gray-400 max-w-2xl mx-auto mb-20">
      Designed for speed, reliability and complete control —
      everything you need in one seamless charging experience.
    </p>

    <div className="grid md:grid-cols-3 gap-12">

      {[
        {
          title: "Live Station Availability",
          desc: "Real-time charger status updates across India."
        },
        {
          title: "Secure UPI & Card Payments",
          desc: "Fast and encrypted payment processing."
        },
        {
          title: "Session History & Analytics",
          desc: "Track usage, costs and performance insights."
        },
        {
          title: "Remote Start / Stop",
          desc: "Control charging directly from your app."
        },
        {
          title: "Subscription Management",
          desc: "Upgrade, downgrade or manage plans easily."
        },
        {
          title: "24/7 Support",
          desc: "Dedicated customer assistance anytime."
        },
      ].map((feature, i) => (
        <motion.div
          key={i}
          whileHover={{ y: -8 }}
          className="relative group p-10 rounded-3xl 
                     bg-white/5 backdrop-blur-xl 
                     border border-white/10
                     hover:border-pink-500
                     transition duration-500
                     overflow-hidden"
        >
          {/* Glow Effect */}
          <div className="absolute inset-0 bg-gradient-to-r 
                          from-purple-600/20 to-pink-500/20
                          opacity-0 group-hover:opacity-100
                          transition duration-500 blur-2xl">
          </div>

          <div className="relative z-10">
            <h3 className="text-xl font-semibold mb-4">
              {feature.title}
            </h3>

            <p className="text-gray-400 text-sm leading-relaxed">
              {feature.desc}
            </p>
          </div>

        </motion.div>
      ))}

    </div>
  </div>
</section>


      {/* ================================================= */}
      {/* ============ APP FEATURES SECTION =============== */}
      {/* ================================================= */}
      <section className="py-36 relative">
  <div className="max-w-7xl mx-auto px-6 text-center">

    <h2 className="text-5xl font-bold mb-6">
      EVION Subscription Plans
    </h2>

    <p className="text-gray-400 max-w-2xl mx-auto mb-20">
      Flexible pricing built for individuals, professionals and enterprises.
    </p>

    <div className="grid md:grid-cols-3 gap-10 items-stretch">

      {/* BASIC */}
      <motion.div
        whileHover={{ scale: 1.03 }}
        className="p-12 rounded-3xl border border-white/10
                   bg-white/5 backdrop-blur-xl
                   flex flex-col justify-between"
      >
        <div>
          <h3 className="text-2xl font-bold mb-6">Basic</h3>
          <p className="text-4xl font-bold mb-6">Free</p>
          <ul className="text-gray-400 space-y-3 text-sm">
            <li>✔ Pay per use</li>
            <li>✔ App access</li>
            <li>✔ Standard tariff</li>
          </ul>
        </div>

        <button className="mt-10 border border-white/20 
                           py-3 rounded-full hover:bg-white hover:text-black transition">
          Get Started
        </button>
      </motion.div>


      {/* PRO (Highlighted) */}
      <motion.div
        whileHover={{ scale: 1.05 }}
        className="relative p-14 rounded-3xl
                   bg-gradient-to-b from-purple-600 to-pink-600
                   text-white shadow-2xl scale-105"
      >
        <div className="absolute -top-4 left-1/2 -translate-x-1/2 
                        bg-black text-white text-xs px-4 py-1 rounded-full">
          MOST POPULAR
        </div>

        <h3 className="text-2xl font-bold mb-6">Pro</h3>
        <p className="text-4xl font-bold mb-6">₹299 / month</p>

        <ul className="space-y-3 text-sm opacity-90">
          <li>✔ Lower tariffs</li>
          <li>✔ Priority support</li>
          <li>✔ Advanced analytics</li>
          <li>✔ Faster session start</li>
        </ul>

        <button className="mt-10 bg-white text-purple-700 
                           py-3 rounded-full font-semibold w-full">
          Choose Plan
        </button>
      </motion.div>


      {/* FLEET */}
      <motion.div
        whileHover={{ scale: 1.03 }}
        className="p-12 rounded-3xl border border-white/10
                   bg-white/5 backdrop-blur-xl
                   flex flex-col justify-between"
      >
        <div>
          <h3 className="text-2xl font-bold mb-6">Fleet</h3>
          <p className="text-4xl font-bold mb-6">Custom</p>
          <ul className="text-gray-400 space-y-3 text-sm">
            <li>✔ Enterprise dashboard</li>
            <li>✔ Centralized billing</li>
            <li>✔ Dedicated support</li>
            <li>✔ SLA guarantee</li>
          </ul>
        </div>

        <button className="mt-10 border border-white/20 
                           py-3 rounded-full hover:bg-white hover:text-black transition">
          Contact Sales
        </button>
      </motion.div>

    </div>
  </div>
</section>


      {/* ================================================= */}
      {/* ============== HARDWARE PRODUCT ================= */}
      {/* ================================================= */}
      <section className="py-32">
        <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-16 items-center">

          <motion.div
            animate={{ y: [0, -15, 0] }}
            transition={{ duration: 4, repeat: Infinity }}
            className="relative flex justify-center"
          >
            <div className="absolute w-80 h-80 bg-fuchsia-600/30 blur-3xl rounded-full"></div>
            <img
              src = {battery}
              alt="EV Charger"
              className="relative  drop-shadow-2xl rounded-xl bg-red-500"
            />
          </motion.div>

          <div>
            <h2 className="text-4xl font-bold mb-6">
              EVION Charging Hardware
            </h2>
            <p className="text-gray-300 leading-relaxed mb-6">
              Our 60kW & 120kW DC fast chargers are engineered for Indian
              road conditions with IP54 protection and 99% uptime reliability.
            </p>

            <ul className="space-y-3 text-gray-400">
              <li>• Dual Gun Fast Charging</li>
              <li>• CCS2 / GB/T Compatible</li>
              <li>• OCPP 1.6J Integrated</li>
              <li>• Smart Cooling & Safety</li>
            </ul>
          </div>

        </div>
      </section>

      {/* ================================================= */}
      {/* ============== FLEET SOLUTION =================== */}
      {/* ================================================= */}
      <section className="py-32 text-center">
        <h2 className="text-4xl font-bold mb-10">
          Enterprise & Fleet Solutions
        </h2>

        <p className="text-gray-300 max-w-3xl mx-auto mb-10">
          EVION provides centralized fleet dashboards, analytics, 
          energy monitoring and custom pricing for logistics companies,
          government fleets and commercial operators.
        </p>

        <button className="bg-gradient-to-r from-pink-500 to-fuchsia-500
                           px-10 py-4 rounded-full font-semibold">
          Request Business Demo
        </button>
      </section>

      {/* ================================================= */}
      {/* ================== FINAL CTA ==================== */}
      {/* ================================================= */}
      <section className="py-32 text-center">
        <h2 className="text-5xl font-bold mb-8">
          Powering The Future of India
        </h2>
        <p className="text-gray-300 mb-10">
          Join EVION and experience seamless electric mobility.
        </p>
        <button className="bg-white text-black px-10 py-4 rounded-full font-semibold hover:scale-105 transition">
          Get Started Today
        </button>
      </section>

      <Footer />
    </div>
    </div>
  );
}

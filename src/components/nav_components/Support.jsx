"use client";

import { motion } from "framer-motion";
import { useState } from "react";
import Navbar from "../Navbar";
import Logo from "../sections/Logo";
import Footer from "../Footer";
import pic1 from "../../images/pic1.png";
import logo from "../../images/logo.png";

import {
  Phone,
  Mail,
  CreditCard,
  AlertCircle,
  Smartphone,
  Zap,
  ChevronDown,
  CheckCircle
} from "lucide-react";

export default function Support() {
  const [openFaq, setOpenFaq] = useState(null);

  return (
    <div className="bg-gray-50 text-gray-900">

      <Logo />
      <Navbar />

      {/* ================= HERO ================= */}
      <section className="relative h-[60vh] md:h-[75vh] overflow-hidden">
        <img src={pic1} className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-black/60 flex items-center justify-center text-center px-6">
          <div>
            <h1 className="text-4xl md:text-6xl font-bold text-white">
              EVION Support Center
            </h1>
            <p className="text-gray-200 mt-4 text-lg">
              Charging support, billing help & technical assistance.
            </p>
          </div>
        </div>
      </section>

      {/* ================= SERVICES ================= */}
      <section className="py-20 bg-white">
        <div className="max-w-6xl mx-auto px-6 text-center">
          <h2 className="text-3xl font-bold mb-12">Our Services</h2>
          <div className="grid md:grid-cols-3 gap-10">
            <ServiceCard icon={<Zap />} title="Fast Charging Support" />
            <ServiceCard icon={<Smartphone />} title="App Assistance" />
            <ServiceCard icon={<CreditCard />} title="Billing & Payments" />
          </div>
        </div>
      </section>

      {/* ================= IMPORTANT NOTICE ================= */}
      <section className="py-16 bg-yellow-50">
        <div className="max-w-6xl mx-auto px-6">
          <div className="bg-white border-l-4 border-yellow-400 p-6 rounded-xl shadow-sm flex gap-4">
            <AlertCircle className="text-yellow-500 mt-1" />
            <p>
              Scheduled maintenance may temporarily affect select EVION stations.
              Please check the app before visiting.
            </p>
          </div>
        </div>
      </section>

      {/* ================= NETWORK STATUS (NEW) ================= */}
      <section className="py-20 bg-gray-100">
        <div className="max-w-6xl mx-auto px-6 text-center">
          <h2 className="text-3xl font-bold mb-12">Network Status</h2>

          <div className="grid md:grid-cols-3 gap-8">
            <StatusCard city="Patna" status="Operational" />
            <StatusCard city="Gaya" status="Operational" />
            <StatusCard city="Muzaffarpur" status="Maintenance" />
          </div>
        </div>
      </section>

      {/* ================= FAQ SECTION (NEW) ================= */}
      <section className="py-20 bg-white">
        <div className="max-w-4xl mx-auto px-6">
          <h2 className="text-3xl font-bold text-center mb-12">
            Frequently Asked Questions
          </h2>

          {faqData.map((item, index) => (
            <div key={index} className="border-b py-4">
              <button
                onClick={() => setOpenFaq(openFaq === index ? null : index)}
                className="flex justify-between w-full font-semibold"
              >
                {item.q}
                <ChevronDown
                  className={`transition ${openFaq === index ? "rotate-180" : ""}`}
                />
              </button>
              {openFaq === index && (
                <p className="mt-3 text-gray-600">{item.a}</p>
              )}
            </div>
          ))}
        </div>
      </section>

      {/* ================= APP SECTION ================= */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-6xl mx-auto px-6 grid md:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-3xl font-bold mb-6">About EVION App</h2>
            <p className="text-gray-600">
              Locate charging stations, start sessions & pay securely.
            </p>
            <ul className="mt-6 space-y-3 text-gray-700">
              <li>• Real-time availability</li>
              <li>• Secure payments</li>
              <li>• Session history tracking</li>
            </ul>
          </div>
          <div className="border-5 border-fuchsia-800 flex justify-centre h-[300px] bg-contain rounded-2xl">
            <img src={logo} alt="Evion App" />
          </div>
        </div>
      </section>

      {/* ================= SUPPORT TICKET (NEW) ================= */}
      <section className="py-20 bg-white">
        <div className="max-w-3xl mx-auto px-6">
          <h2 className="text-3xl font-bold text-center mb-10">
            Submit a Support Ticket
          </h2>

          <form className="space-y-6 bg-gray-50 p-8 rounded-2xl shadow-sm">
            <input
              type="text"
              placeholder="Full Name"
              className="w-full px-4 py-3 rounded-lg border"
            />
            <input
              type="email"
              placeholder="Email"
              className="w-full px-4 py-3 rounded-lg border"
            />
            <textarea
              rows="4"
              placeholder="Describe your issue"
              className="w-full px-4 py-3 rounded-lg border"
            ></textarea>

            <button
              type="submit"
              className="w-full bg-indigo-900 text-white py-3 rounded-lg hover:bg-indigo-800 transition"
            >
              Submit Ticket
            </button>
          </form>
        </div>
      </section>

      {/* ================= CONTACT ================= */}
      <section className="py-20 bg-indigo-950 text-white text-center">
        <h2 className="text-3xl font-bold mb-6">Contact Us</h2>
        <div className="flex flex-col md:flex-row justify-center gap-10">
          <div className="flex items-center gap-3">
            <Phone /> +91 1800 209 6006
          </div>
          <div className="flex items-center gap-3">
            <Mail /> support@evionindia.com
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}

/* ---------------- COMPONENTS ---------------- */

function ServiceCard({ icon, title }) {
  return (
    <div className="bg-gray-50 p-8 rounded-2xl shadow-sm hover:shadow-md transition">
      <div className="text-indigo-600 mb-4">{icon}</div>
      <h3 className="text-xl font-semibold">{title}</h3>
    </div>
  );
}

function StatusCard({ city, status }) {
  return (
    <div className="bg-white p-6 rounded-xl shadow-sm">
      <h4 className="font-semibold">{city}</h4>
      <p className={`mt-2 ${status === "Operational" ? "text-green-600" : "text-red-600"}`}>
        <CheckCircle className="inline mr-2" size={16} />
        {status}
      </p>
    </div>
  );
}

const faqData = [
  {
    q: "How do I start a charging session?",
    a: "Open EVION app, scan the QR code and begin charging."
  },
  {
    q: "What payment methods are supported?",
    a: "UPI, debit/credit cards & EVION wallet."
  },
  {
    q: "What if charging stops suddenly?",
    a: "Check connection and restart session from app."
  }
];

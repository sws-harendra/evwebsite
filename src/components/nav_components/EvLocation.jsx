"use client";

import { useState } from "react";
import { MapContainer, TileLayer, Marker, Popup } from "react-leaflet";
import L from "leaflet";
import Navbar from "../Navbar";
import Logo from "../sections/Logo";
import Footer from "../Footer";
import { motion } from "framer-motion";
import { MapPin, Zap, TrendingUp, Globe } from "lucide-react";
import "leaflet/dist/leaflet.css";


delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl:
    "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png",
  iconUrl:
    "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png",
  shadowUrl:
    "https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png",
});

export default function EvLocation() {
  /* ---------------- ACTIVE STATIONS (Backend Ready) ---------------- */
  const [stations] = useState([
    { id: 1, name: "Patna Central", lat: 25.5941, lng: 85.1376 },
    { id: 2, name: "Gaya Station", lat: 24.7955, lng: 84.9994 },
    { id: 3, name: "Muzaffarpur Hub", lat: 26.1209, lng: 85.3647 },
    { id: 4, name: "Delhi EV Hub", lat: 28.6139, lng: 77.2090 },
  ]);

  return (
    <div className="bg-gradient-to-br from-indigo-950 via-purple-900 to-black text-white min-h-screen">

      <Logo />
      <Navbar />

    
      {/* ================================================= */}
      <section className="py-28 text-center px-6">
        <motion.h1
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-5xl md:text-6xl font-bold mb-6"
        >
          EVION Charging Network
        </motion.h1>

        <p className="text-gray-300 max-w-3xl mx-auto text-lg">
          Expanding across Bihar and India, EVION ensures reliable,
          fast-charging infrastructure wherever your journey takes you.
        </p>
      </section>

      {/* ================================================= */}
      {/* ================= INDIA MAP ===================== */}
      {/* ================================================= */}
      <section className="px-6 pb-24">
        <div className="max-w-7xl mx-auto grid md:grid-cols-3 gap-12">

          {/* INDIA MAP */}
          <div className="md:col-span-2 rounded-3xl overflow-hidden border border-white/20 shadow-2xl">
            <MapContainer
              center={[22.9734, 78.6569]}
              zoom={5}
              scrollWheelZoom={true}
              className="h-[500px] w-full"
            >
              <TileLayer
                attribution="&copy; OpenStreetMap"
                url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
              />

              {stations.map((station) => (
                <Marker
                  key={station.id}
                  position={[station.lat, station.lng]}
                >
                  <Popup>
                    <strong>{station.name}</strong>
                    <br />
                    EVION Fast Charging Station
                  </Popup>
                </Marker>
              ))}
            </MapContainer>
          </div>

          {/* ACTIVE STATIONS LIST */}
          <div className="bg-white/5 backdrop-blur-xl p-8 rounded-3xl border border-white/10">

            <h2 className="text-2xl font-bold mb-8 flex items-center gap-3">
              <MapPin className="text-pink-500" />
              Active Stations
            </h2>

            <div className="space-y-5 max-h-[400px] overflow-y-auto">
              {stations.map((station) => (
                <div
                  key={station.id}
                  className="p-4 rounded-xl bg-white/5 border border-white/10 hover:border-pink-500 transition"
                >
                  <h3 className="font-semibold">{station.name}</h3>
                  <p className="text-sm text-gray-400">
                    Latitude: {station.lat}, Longitude: {station.lng}
                  </p>
                </div>
              ))}
            </div>

          </div>
        </div>
      </section>

      {/* ================================================= */}
      {/* ================= BIHAR FOCUS MAP =============== */}
      {/* ================================================= */}
      <section className="py-28 bg-black/40 px-6">
        <div className="max-w-7xl mx-auto">

          <motion.h2
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            className="text-4xl font-bold text-center mb-12"
          >
            Bihar Expansion Zone
          </motion.h2>

          <div className="rounded-3xl overflow-hidden border border-white/20 shadow-xl">
            <MapContainer
              center={[25.0961, 85.3131]} // Bihar Center
              zoom={7}
              scrollWheelZoom={false}
              className="h-[450px] w-full"
            >
              <TileLayer
                attribution="&copy; OpenStreetMap"
                url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
              />

              {stations
                .filter((s) => s.lat > 24 && s.lat < 27)
                .map((station) => (
                  <Marker
                    key={station.id}
                    position={[station.lat, station.lng]}
                  >
                    <Popup>
                      <strong>{station.name}</strong>
                    </Popup>
                  </Marker>
                ))}
            </MapContainer>
          </div>

        </div>
      </section>

      {/* ================================================= */}
      {/* ================= NETWORK STATS ================= */}
      {/* ================================================= */}
      <section className="py-28 text-center px-6">
        <div className="max-w-6xl mx-auto">

          <h2 className="text-4xl font-bold mb-16">
            Network Growth
          </h2>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-10">

            <Stat number="120+" label="Charging Points" />
            <Stat number="50K+" label="Active Users" />
            <Stat number="99%" label="Uptime Reliability" />
            <Stat number="24/7" label="Support Coverage" />

          </div>

        </div>
      </section>

      {/* ================================================= */}
      {/* ================= FUTURE EXPANSION ============== */}
      {/* ================================================= */}
      <section className="py-28 bg-gradient-to-r from-purple-900 to-black text-center px-6">

        <h2 className="text-4xl font-bold mb-6">
          Expanding Across India
        </h2>

        <p className="text-gray-300 max-w-3xl mx-auto mb-10">
          EVION is rapidly scaling across Eastern and Northern India.
          Upcoming cities include Ranchi, Lucknow, Kolkata and Jaipur.
        </p>

        <div className="flex justify-center gap-6 flex-wrap">
          <Badge text="Ranchi" />
          <Badge text="Lucknow" />
          <Badge text="Kolkata" />
          <Badge text="Jaipur" />
        </div>

      </section>

      <Footer />
    </div>
  );
}

/* ================= SMALL COMPONENTS ================= */

function Stat({ number, label }) {
  return (
    <motion.div
      whileHover={{ scale: 1.05 }}
      className="bg-white/5 backdrop-blur-xl p-8 rounded-2xl border border-white/10"
    >
      <h3 className="text-4xl font-bold text-pink-500 mb-3">{number}</h3>
      <p className="text-gray-300">{label}</p>
    </motion.div>
  );
}

function Badge({ text }) {
  return (
    <div className="px-6 py-3 bg-white/10 rounded-full border border-white/20">
      {text}
    </div>
  );
}

"use client";

import React from "react";
import { motion } from "framer-motion";

import car1 from "../../images/car1.png";
import Logo from "./Logo";

const Top_Section = () => {
  return (
  <div className="bg-black text-white overflow-hidden">
  <Logo/>

  {/* HERO SECTION */}
  <section
    className="
      bg-gradient-to-br via-purple-900 to-black
      min-h-screen flex items-center py-20
    "
  >

    <div className="max-w-7xl mx-auto px-10 grid md:grid-cols-2 gap-12 items-center">

      {/* LEFT SIDE IMAGE */}
      <motion.div
        initial={{ opacity: 0, x: -60 }}
        animate={{ opacity: 1, x: 0 }}
        exit={{ opacity: 0, x: 60 }}
        transition={{ duration: 0.8 }}
        className="flex justify-center"
      >
        <div className="relative group">

          {/* Glow Layer */}
          <div
            className="
              absolute inset-0 rounded-3xl
              bg-gradient-to-r from-purple-600 via-fuchsia-500 to-pink-500
              blur-2xl opacity-40
              group-hover:opacity-60
              transition duration-500
            "
          />

          {/* Image */}
          <img
            src={car1}
            alt="EV Charging"
            className="
              relative w-full max-w-xl
              rounded-3xl object-contain shadow-2xl
              transition duration-500 group-hover:scale-105
            "
          />

          {/* Edge Fade Overlay */}
          <div
            className="
              absolute inset-0 rounded-3xl
              bg-gradient-to-t from-black/20 via-transparent to-black/10
            "
          />

        </div>
      </motion.div>

      {/* RIGHT SIDE CONTENT */}
      <div className="text-left">

        <motion.h1
          initial={{ opacity: 0, y: 60 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.2 }}
          className="
            text-5xl md:text-6xl font-bold leading-tight
            bg-gradient-to-r from-purple-600 via-fuchsia-500 to-pink-500
            bg-clip-text text-transparent
          "
        >
          The Future of Motion is Here!
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.4 }}
          className="mt-6 text-xl text-gray-300 max-w-xl"
        >
          Bihar’s Most Reliable & Fastest EV Charging Network.
        </motion.p>

        {/* Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.6 }}
          className="mt-10 flex gap-6"
        >
          <button
            className="
              bg-gradient-to-r from-purple-600 to-pink-500
              text-white px-8 py-3 rounded-full
              font-semibold hover:scale-105
              transition duration-300
            "
          >
            Find Station
          </button>

          <button
            className="
              border border-purple-500 text-purple-400
              px-8 py-3 rounded-full
              hover:bg-purple-600 hover:text-white
              transition
            "
          >
            Download App
          </button>

        </motion.div>

      </div>
    </div>
  </section>
</div>
  );
};

export default Top_Section;

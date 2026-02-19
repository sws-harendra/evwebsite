"use client";
import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Link } from "react-router-dom";

import { Zap, MapPin, Users, Phone, Menu, X, BatteryCharging, Info, Building2, Newspaper, Headphones, Package, ShoppingBag, Layers, Cpu } from "lucide-react";


export default function Navbar() {
  const [open, setOpen] = useState(false);

  const NavItem=({ icon, label,to })=> {
  return (
    <Link to ={to} className="flex items-center gap-3 cursor-pointer hover:text-fuchsia-400 transition duration-300">
      {icon}
      <span className="text-sm font-medium">{label}</span>
    </Link>
  );
}

  useEffect(() => {
  const handleClick = () => {
    setOpen(false);   // or setIsOpen(false)
  };

  window.addEventListener("click", handleClick);

  return () => {
    window.removeEventListener("click", handleClick);
  };
}, []);

  return (
    <div className="fixed top-6 left-1/2 -translate-x-1/2 z-50 w-[35%] md:w-[55%] max-w-4xl">

      {/* MAIN NAV */}
      <motion.div
        initial={{ opacity: 0, y: -40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="relative flex items-center justify-between
                   backdrop-blur-xl bg-white/10
                   border border-white/20
                   rounded-full
                   px-4 md:px-6 py-2 md:py-3
                   shadow-[0_8px_30px_rgba(0,0,0,0.3)]"
      >

        {/* Gradient Glow */}
        <div className="absolute inset-0 rounded-full bg-gradient-to-r from-cyan-500 via-blue-500 to-indigo-500 opacity-20 blur-xl"></div>

        {/* Logo */}
        <div className="relative flex items-center gap-2 text-pink-400 font-bold text-sm md:text-lg">
          <Zap className="text-fuchsia-400" size={18} />
          <span>EVION</span>
        </div>

        {/* Desktop Links */}
        <div className="relative hidden md:flex items-center gap-8 text-white">
          <NavItem icon={<MapPin size={18} />} label="EV Location" to="/evlocations" />
          <NavItem icon={<Package size={18} />} label="Products" to="/products"/>
          <NavItem icon={<Info size={18} />} label="About" to="/about" />
          <NavItem icon={<Newspaper size={18} />} label="Stories" to="/stories" />
          <NavItem icon={<Headphones size={18} />} label="Support" to="/support" />
        </div>

        {/* Mobile Menu Button */}
        <button
        onClick={(e) => {e.stopPropagation();setOpen(!open);}}
          className="relative md:hidden text-white"
        >
          {open ? <X size={20} /> : <Menu size={20} />}
        </button>
      </motion.div>

      {/* MOBILE DROPDOWN */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
            className="md:hidden mt-3 backdrop-blur-xl bg-white/10
                       border border-white/20 rounded-2xl p-4
                       text-white space-y-4"
          >
          <NavItem icon={<MapPin size={18} />} label="EV Location" to="/evlocations" />
          <NavItem icon={<Package size={18} />} label="Products" to="/products"/>
          <NavItem icon={<Info size={18} />} label="About" to="/about" />
          <NavItem icon={<Newspaper size={18} />} label="Stories" to="/stories" />
          <NavItem icon={<Headphones size={18} />} label="Support" to="/support" />
          </motion.div>
        )}
      </AnimatePresence>

    </div>
  );
}



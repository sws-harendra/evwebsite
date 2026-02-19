import React from 'react'

import logo from "../../images/logo.png";
import { motion } from "framer-motion";
import { Link } from 'react-router-dom';
const Logo = () => {
  return (
    <div>
      <motion.div
    initial={{ opacity: 0, x: -80, y: -20 }}
    animate={{ opacity: 1, x: 0, y: [0, -5, 0] }}
    transition={{
      opacity: { duration: 1 },
      x: { duration: 1, ease: [0.16, 1, 0.3, 1] },
      y: {
        duration: 4,
        repeat: Infinity,
        ease: "easeInOut",
      },
    }}
    className="absolute top-8 left-3 sm:left-6 md:left-8 z-50"
  >
    <Link to='/' ><img
      src={logo}
      alt="EV Charging"
      className="
        w-30 sm:w-32 md:w-40 object-contain
        drop-shadow-[0_0_20px_rgba(59,130,246,0.4)]
        transition duration-500 hover:scale-105
      "
    />
    </Link>
  </motion.div>
    </div>
  )
}

export default Logo

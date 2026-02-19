import React from "react";
import { AnimatePresence, motion } from "framer-motion";
import gas from "../../images/gas.png";

const ChargingEquipment = () => {
  return (
    <div>
      <section className="py-28 bg-gradient-to-br from-purple-950 via-purple-900 to-fuchsia-900 text-white">

        <div className="max-w-7xl mx-auto px-10 grid md:grid-cols-2 gap-16 items-center">

          {/* LEFT SIDE IMAGE */}
          <motion.div
            initial={{ opacity: 0, x: -80 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 1 }}
            viewport={{ once: true }}
            className="flex justify-center"
          >
            <img
              src={gas}
              alt="EV Charger"
              className="
                w-full max-w-md object-contain
                transition duration-700 hover:scale-105
                drop-shadow-[0_0_40px_rgba(217,70,239,0.5)]
              "
            />
          </motion.div>

          {/* RIGHT SIDE CONTENT */}
          <motion.div
            initial={{ opacity: 0, x: 80 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 1 }}
            viewport={{ once: true }}
            className="space-y-8"
          >

            {/* Charging Equipment */}
            <div>
              <h3
                className="
                  bg-gradient-to-r from-fuchsia-600 to-pink-500
                  text-white px-4 py-2
                  inline-block rounded-lg font-semibold
                "
              >
                Charging equipment
              </h3>

              <ul className="mt-6 space-y-3 text-sm leading-relaxed text-gray-200">
                <li><strong className="text-fuchsia-400">Power :</strong> 60KW / 120KW</li>
                <li><strong className="text-fuchsia-400">HMI :</strong> 7 inches LCD colorful touching screen</li>
                <li><strong className="text-fuchsia-400">Installation method :</strong> Floor-mounted</li>
                <li><strong className="text-fuchsia-400">Size (WDH) :</strong> 750mm × 600mm × 1700mm</li>
                <li><strong className="text-fuchsia-400">Weight :</strong> 60KW ≈ 230kg / 120KW ≈ 240kg</li>
              </ul>
            </div>

            {/* Electrical Indicators */}
            <div>
              <h3
                className="
                  bg-gradient-to-r from-fuchsia-600 to-pink-500
                  text-white px-4 py-2
                  inline-block rounded-lg font-semibold
                "
              >
                Electrical indicators
              </h3>

              <ul className="mt-4 space-y-2 text-sm text-gray-200">
                <li><strong className="text-fuchsia-400">Efficiency :</strong> ≥95%</li>
                <li><strong className="text-fuchsia-400">Power Factor :</strong> ≥0.98</li>
                <li><strong className="text-fuchsia-400">THD :</strong> &lt; 5%</li>
              </ul>
            </div>

            {/* Feature Design */}
            <div>
              <h3
                className="
                  bg-gradient-to-r from-fuchsia-600 to-pink-500
                  text-white px-4 py-2
                  inline-block rounded-lg font-semibold
                "
              >
                Feature Design
              </h3>

              <ul className="mt-4 space-y-2 text-sm text-gray-200">
                <li><strong className="text-fuchsia-400">Charging mode :</strong> Auto / Set power / Set time</li>
                <li><strong className="text-fuchsia-400">Authentication :</strong> RFID / APP / VIN</li>
                <li><strong className="text-fuchsia-400">Communication :</strong> Ethernet / 4G</li>
              </ul>
            </div>

            {/* Environmental Indicators */}
            <div>
              <h3
                className="
                  bg-gradient-to-r from-fuchsia-600 to-pink-500
                  text-white px-4 py-2
                  inline-block rounded-lg font-semibold
                "
              >
                Environmental indicators
              </h3>

              <ul className="mt-4 space-y-2 text-sm text-gray-200">
                <li><strong className="text-fuchsia-400">Working TEMP :</strong> -30°C to 50°C</li>
                <li><strong className="text-fuchsia-400">IP Grade :</strong> IP54</li>
                <li><strong className="text-fuchsia-400">Cooling :</strong> Forced air</li>
              </ul>
            </div>

          </motion.div>
        </div>

      </section>
    </div>
  );
};

export default ChargingEquipment;

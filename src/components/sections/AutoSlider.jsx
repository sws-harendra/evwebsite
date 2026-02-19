import React, { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import pic1 from "../../images/pic1.png";
import pic2 from "../../images/pic2.png";
import pic3 from "../../images/pic3.png";
import pic4 from "../../images/pic4.png";
import car3 from "../../images/car3.png";

const AutoSlider = () => {

  const images = [pic1, pic2, car3, pic3, pic4];
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setIndex((prev) => (prev + 1) % images.length);
    }, 3000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div>
      <section className="relative py-1 overflow-hidden">

        <div className="relative w-full aspect-video md:aspect-auto md:h-screen overflow-hidden">

          <AnimatePresence mode="wait">
            <motion.div
              key={index}
              initial={{ opacity: 0, x: 120 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -120 }}
              transition={{ duration: 0.8 }}
              className="absolute inset-0 w-full h-full"
            >

              {/* MAIN IMAGE */}
              <img
                src={images[index]}
                alt="Slider"
                className="w-full h-full object-cover"
              />

            </motion.div>
          </AnimatePresence>

        </div>
      </section>
    </div>
  );
};

export default AutoSlider;

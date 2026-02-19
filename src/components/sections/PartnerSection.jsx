import React from "react";
import handshake from "../../images/handshake.png";

const PartnerSection = () => {
  return (
    <div>
      <section
        className="relative py-32 bg-white overflow-hidden"
        style={{
          backgroundImage: `url(${handshake})`,
          backgroundSize: "contain",
          backgroundRepeat: "no-repeat",
          backgroundPosition: "right bottom",
        }}
      >

        {/* Overlay Light Gradient */}
        <div className="absolute inset-0 bg-gradient-to-r from-white via-white/90 to-transparent"></div>

        <div className="relative z-10 max-w-6xl mx-auto px-6 text-left">

          {/* Heading */}
          <h2 className="text-4xl md:text-5xl font-bold text-purple-800">
            Partner with <span className="text-fuchsia-600">EVION</span>
          </h2>

          {/* Quote Box */}
          <div className="mt-10 border-l-4 border-fuchsia-600 pl-6 max-w-xl">
            <p className="text-2xl font-semibold text-purple-800">
              “Are You a Mall Owner, Hotelier, or Apartment Secretary?”
            </p>
          </div>

          {/* Description */}
          <p className="mt-8 text-lg text-purple-900 max-w-xl leading-relaxed">
            Convert your parking space into a revenue-generating asset.
            We handle the installation, maintenance, and billing.
            You enjoy the footfall.
          </p>

          {/* Incentive Line */}
          <p className="mt-8 text-xl font-semibold text-purple-800 max-w-xl">
            Enjoy Bihar Government EV incentives and drive zero-maintenance electric vehicles.
          </p>

          {/* Button */}
          <button
            className="
              mt-12 bg-gradient-to-r from-purple-700 to-pink-600
              text-white px-10 py-4 rounded-full font-semibold
              hover:scale-105 transition duration-300 shadow-lg
            "
          >
            Become a Partner
          </button>

        </div>
      </section>
    </div>
  );
};

export default PartnerSection;

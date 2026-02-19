import React from "react";
import car2 from "../../images/car2.png";

const SmartCharging = () => {
  return (
    <div>
      <section className="relative py-2">

  <div className="grid md:grid-cols-2 min-h-[600px]">

    {/* LEFT SIDE (Gradient Area Only) */}
    <div className="bg-gradient-to-r from-purple-900 via-purple-700 to-transparent px-12 flex items-center py-6">
      <div className="max-w-xl text-white">

        <h2 className="text-4xl md:text-5xl font-bold">
          Smart Charging for Every Vehicle.
        </h2>

        <div className="mt-10 space-y-6">

          <p className="text-lg">
            <span className="font-semibold">
              Lightning DC (Fast):
            </span>{" "}
            60kW Dual-Gun chargers for Highway and Fleet vehicles.
            Best for quick pit stops.
          </p>

          <p className="text-lg">
            <span className="font-semibold">
              Steady AC (Slow):
            </span>{" "}
            7.2kW Type-2 chargers for shopping and office hours.
            Gentle on your battery.
          </p>

        </div>
      </div>
    </div>

    {/* RIGHT SIDE (Image Only — No Gradient On It) */}
    <div className="flex items-center justify-center pl-10 py-10 bg-gradient-to-r from-purple-900 via-purple-700 to-transparent md:bg-none">
      <div className="overflow-hidden rounded-tl-3xl rounded-bl-3xl w-full">

        <img
          src={car2}
          alt="Car"
          className="w-full object-contain"
        />

      </div>
    </div>

  </div>
</section>

    </div>
  );
};

export default SmartCharging;

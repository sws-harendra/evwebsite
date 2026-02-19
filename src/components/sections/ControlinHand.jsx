import React from 'react'
import palm from '../../images/palm.png';

const ControlinHand = () => {
  return (
    <div>
      <section className="py-32 bg-gradient-to-br from-purple-50 via-white to-pink-50">
      
        {/* HEADING */}
        <div className="text-center mb-20 px-6">
          <h2 className="text-4xl md:text-6xl font-bold leading-tight
                         bg-gradient-to-r from-purple-800 via-fuchsia-600 to-pink-500
                         bg-clip-text text-transparent">
            Control in the <br />
            Palm of <span className="font-extrabold">Your Hand.</span>
          </h2>
        </div>
      
        {/* MAIN CONTENT */}
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-2 md:grid-cols-2 gap-6 md:gap-16 items-center">
      
      
          {/* Right SIDE IMAGE */}
          <div className="flex justify-end md:justify-center">
            <img
              src={palm}
              alt="Control in Hand"
                  className="w-[200px] sm:w-[200px] md:w-[450px] lg:w-[550px] object-contain"/>
      
          </div>
      
          {/* Left SIDE FEATURES */}
          <div className="space-y-4 text-purple-900 text-sm md:text-base">
      
            <FeaturePoint title="Map Search" />
            <FeaturePoint title="Scan & Charge" />
            <FeaturePoint title="Position Tracking" />
            <FeaturePoint title="Charge Online" />
            <FeaturePoint title="Pay Online" />
            <FeaturePoint title="Remote Operation" />
            <FeaturePoint title="WiFi / Bluetooth Connectivity" />
            <FeaturePoint title="Real-Time Monitoring" />
          </div>
        </div>
      
        {/* SAFETY SECTION */}
        <div className="mt-28 max-w-6xl mx-auto px-6">
      
          <div className="bg-gradient-to-r from-purple-800 via-fuchsia-700 to-pink-600
                          text-white rounded-3xl p-12 shadow-xl">
      
            <div className="flex justify-center mb-10">
              <div className="bg-white/20 backdrop-blur-md px-6 py-2 rounded-full font-semibold border border-white/40">
                Safety Features
              </div>
            </div>
      
            <div className="grid md:grid-cols-2 gap-12 text-lg">
      
              <ul className="space-y-4">
                <li>• IP54 Weatherproofing</li>
                <li>• Emergency Stop Protection</li>
                <li>• Over Heat Protection</li>
              </ul>
      
              <ul className="space-y-4">
                <li>• Over-voltage Protection</li>
                <li>• Short Circuit Protection</li>
                <li>• Charging Protection</li>
              </ul>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
function FeaturePoint({ title }) {
  return (
    <div className="flex items-start gap-4 group">
      <div className="w-10 h-10 rounded-full
                      bg-gradient-to-br from-purple-700 to-pink-500
                      flex items-center justify-center
                      text-white font-bold
                      transition duration-300
                      group-hover:scale-110">
        ✓
      </div>
      <p className="text-lg font-medium">
        {title}
      </p>
    </div>
  );
}

export default ControlinHand

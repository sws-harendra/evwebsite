import React from "react";
import {
  Facebook,
  Instagram,
  Linkedin,
  Twitter,
  Phone,
  MapPin,
  Mail,
  Globe,
  Headphones,
  Wrench,
  PhoneCall,
} from "lucide-react";
import logo from "../images/logo.png";
import palm from "../images/palm.png";
import play_store from "../images/play_store.png";
import app_store from "../images/app_store.png";


const Footer = () => {
  return (
    <footer className="bg-gradient-to-r 
                   from-indigo-950 via-purple-900 to-fuchsia-800
                   text-white pt-12 pb-10">

  {/* TOP HELP SECTION */}
  <div className="max-w-7xl mx-auto px-6 flex 
                  flex-col lg:flex-row 
                  justify-between items-start lg:items-center 
                  gap-8 mb-12">

    <img src={logo} alt="EVION Logo" className="w-40" />

    <div className="flex items-center gap-4">
      <p>Visit us on <a className="text-blue-200" href="www.evionindia.com">www.evionindia.com</a></p>


      <div className="border-white/30 px-2 py-2 
                      flex items-center gap-3 font-semibold">
        <p className="text-gray-300">
        Email:
      </p>
        info@evionindia.com
      </div>
    </div>
  </div>


  {/* MAIN COLUMNS */}
  <div className="max-w-7xl mx-auto px-6 grid 
                  grid-cols-2 md:grid-cols-2 lg:grid-cols-5
                  gap-10">

    {/* Column 1 */}
    <div>
      <h3 className="font-semibold mb-4">Charging Solutions</h3>
      <ul className="space-y-2 text-gray-300 text-sm">
        <li>Fast DC Charging</li>
        <li>AC Charging</li>
        <li>Fleet Charging</li>
        <li>Commercial Installations</li>
      </ul>
    </div>

    {/* Column 2 */}
    <div>
      <h3 className="font-semibold mb-4">Customer Service</h3>
      <ul className="space-y-2 text-gray-300 text-sm">
        <li>Contact Us</li>
        <li>Enquire Now: 9939210270</li>
        <li>Institutional Enquiry</li>
        <li>Partner With Us</li>
      </ul>
    </div>

    {/* Column 3 */}
    <div>
      <h3 className="font-semibold mb-4">Technology</h3>
      <ul className="space-y-2 text-gray-300 text-sm">
        <li>INGLO Platform</li>
        <li>MAIA System</li>
        <li>Charge_in Network</li>
        <li>EVION App</li>
      </ul>
    </div>

    {/* Column 4 */}
    <div>
      <h3 className="font-semibold mb-4">Quick Links</h3>
      <ul className="space-y-2 text-gray-300 text-sm">
        <li>Find Station</li>
        <li>Dealer Locator</li>
        <li>Vehicle Manual</li>
        <li>Warranty & Service</li>
      </ul>
    </div>

    {/* Column 5 – Contact */}
    <div>
      <h3 className="font-semibold mb-4">Contact</h3>
      <ul className="space-y-2 text-gray-300 text-sm">
        <li>Flat no- 004, Raj Enclave, Vivekanand Marg, Boring Road, Patna-800014</li>
        <li>Sales: 8527493634</li>
        <li>Tech Support: 7063767929</li>
        <li>Mechanical Support:7667397805</li>
      </ul>
    </div>

  </div>


  {/* DOWNLOAD BAR BELOW COLUMNS */}
  <div className="max-w-7xl mx-auto px-6 mt-12">

    <div className="bg-white/10 backdrop-blur-md 
                    rounded-2xl p-6 
                    flex flex-col md:flex-row 
                    items-center justify-between gap-6">

      <p className="text-lg font-medium">
        Download the EVION App
      </p>

      <div className="flex gap-6 justify-evenly  w-[90%]">
        <button className="bg-black px-4 py-2 rounded-md text-xl md:text-4xl md:w-[30%]">
         <img 
          src={play_store} 
          alt="Play_store"
         /> 
        </button>
        <button className="bg-black px-4 py-2 rounded-md text-xl md:text-4xl md:w-[30%]">
          <img 
          src={app_store} 
          alt="app_store"
         /> 
        </button>
      </div>

      <img
        src={palm}
        alt="pic"
        className="w-24 hidden md:block"
      />

    </div>
  </div>


  {/* BOTTOM BAR */}
  <div className="border-t border-white/20 mt-12"></div>

  <div className="max-w-7xl mx-auto px-6 py-6 flex 
                  flex-col md:flex-row 
                  justify-between items-center 
                  gap-4 text-sm text-gray-300">

    <div className="flex gap-5">
      <Instagram size={40} />
      <Twitter size={40} />
      <Facebook size={40} />
      <Linkedin size={40} />
    </div>

    <div className="flex flex-wrap  md:text-2xl gap-6 text-center">
      <span>Evion Corporate</span>
      <span>Terms & Conditions</span>
      <span>Our Policy</span>
      <span>Investor Relations</span>
    </div>

    <div>
      © 2026 EVION Electric Pvt Ltd
    </div>

  </div>

</footer>

  );
};

export default Footer;

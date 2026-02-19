"use client";

//components
import Pricing from "./sections/Pricing";
import Top_Section from "./sections/Top_Section";
import SmartCharging from "./sections/SmartCharging";
import AutoSlider from "./sections/AutoSlider";
import ChargingEquipment from './sections/ChargingEquipment';
import ControlinHand from "./sections/ControlinHand";
import PartnerSection from "./sections/PartnerSection";
import Footer from "./Footer";
import Navbar from "./Navbar";

export default function Homepage() {

  return (
    <div className="bg-black overflow-x-hidden">
      <Navbar/>
      <Top_Section/>
      <SmartCharging/>
      <AutoSlider />
      <Pricing/>
      <ChargingEquipment/>
      <ControlinHand/>
      <PartnerSection/>
      <Footer/>
    </div>
  );
}







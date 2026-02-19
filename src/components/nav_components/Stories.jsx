"use client";

import { motion } from "framer-motion";
import { useState } from "react";
import Navbar from "../Navbar";
import Logo from "../sections/Logo";
import Footer from "../Footer";
import battery from '../../images/battery.png'
import bmw from "../../images/bmw.jpg";
import el1 from "../../images/el1.png";
import el2 from "../../images/el2.png";
import tr1 from "../../images/tr1.jpeg";
import tr2 from "../../images/tr2.jpeg";
import family from "../../images/family.jpeg";
import t1 from "../../images/t1.jpeg";
import t2 from "../../images/t2.jpeg";
import t3 from "../../images/t3.jpeg";
import t4 from "../../images/t4.jpeg";
import car from "../../video/car.mp4";

export default function Stories() {
  const [active, setActive] = useState("All");

  const stories = [
    {
      id: 1,
      tag: "Charging",
      title: "Charge Your EV With Confidence",
      date: "07 Oct 2025",
      img: el2,
    },
    {
      id: 2,
      tag: "Sustainability",
      title: "EV Sustainability Best Practices",
      date: "23 July 2024",
      img: tr2,
    },
    {
      id: 3,
      tag: "Travel",
      title: "Winter EV Travel Tips",
      date: "15 Jan 2024",
      img: family,
    },
  ];
 const trendingStories = [
    {
      id: 1,
      tag: "Charging",
      title: "Charge Your EV With Confidence",
      date: "07 Oct 2025",
      img: t1,
    },
    {
      id: 2,
      tag: "Sustainability",
      title: "EV Sustainability Best Practices",
      date: "23 July 2024",
      img: t2,
    },
    {
      id: 3,
      tag: "Travel",
      title: "Winter EV Travel Tips",
      date: "15 Jan 2024",
      img: t3,
    },
    {
      id: 4,
      tag: "Travel",
      title: "Trendind Story4",
      date: "15 Jan 2024",
      img: t4,
    },
  ];
  return (

    
    <div className="bg-gradient-to-br from-black via-purple-900 to-black text-white">

      <Logo/>
      <Navbar/>
{/**-------------------------- */}
<section className="relative py-32 overflow-hidden">

  {/* Background Image */}
  <div className="absolute inset-0">
    <img
      src={el1}
      alt="Featured"
      className="w-full h-full object-cover"
    />
  </div>

  {/* Content */}
  <div className="relative max-w-6xl mx-auto px-6">

    <motion.div
      initial={{ opacity: 0, y: 60 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8 }}
      className="max-w-2xl backdrop-blur-xl bg-white/5 
                 border border-white/10 
                 rounded-3xl p-10 shadow-2xl"
    >
      <span className="text-pink-400 uppercase text-sm tracking-wider">
        Featured Story
      </span>

      <h2 className="text-4xl md:text-5xl font-bold mt-6 leading-tight">
        How EVION is Transforming EV Charging in Bihar
      </h2>

      <p className="mt-6 text-gray-300 text-lg">
        Discover how EVION is building Bihar’s fastest and most reliable charging infrastructure.
      </p>

      <button className="mt-8 px-8 py-3 rounded-full 
                         bg-gradient-to-r from-purple-600 to-pink-500
                         hover:scale-105 transition duration-300 shadow-lg">
        Read Story
      </button>
    </motion.div>

  </div>

</section>

      {/* ================= FILTER BAR ================= */}
      <section className="pb-16 pt-20 bg-gradient-to-r from-purple-900 to-black">
        <div className="max-w-6xl mx-auto px-6 flex justify-center gap-6 flex-wrap">

          {["All", "Charging", "Sustainability", "Travel"].map((cat) => (
            <button
              key={cat}
              onClick={() => setActive(cat)}
              className={`px-6 py-2 rounded-full text-sm transition
                ${active === cat
                  ? "bg-gradient-to-r from-purple-600 to-pink-500"
                  : "bg-white/10 hover:bg-white/20"}`}
            >
              {cat}
            </button>
          ))}

        </div>
      </section>

      {/* ================= STORIES GRID ================= */}
      <section className="pb-24 bg-gradient-to-r from-purple-900 to-black">
        <div className="max-w-7xl mx-auto px-6 grid sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">

          {stories.map((item, index) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.15 }}
              className="bg-white/5 backdrop-blur-xl rounded-3xl overflow-hidden"
            >
              <div className="h-56 overflow-hidden">
                <img
                  src={item.img}
                  alt={item.title}
                  className="w-full h-full object-cover hover:scale-105 transition duration-500"
                />
              </div>

              <div className="p-6">
                <span className="text-pink-400 text-sm uppercase">
                  {item.tag}
                </span>

                <h3 className="mt-3 text-xl font-semibold">
                  {item.title}
                </h3>

                <p className="mt-2 text-gray-400 text-sm">
                  {item.date}
                </p>
              </div>
            </motion.div>
          ))}

        </div>
      </section>

      {/* ================= TRENDING SLIDER ================= */}
      <section className="py-20 ">
        <div className="max-w-7xl mx-auto px-6">

          <h2 className="text-3xl font-bold mb-10">
            Trending Stories
          </h2>

          <div className="flex gap-6 overflow-x-auto scrollbar-hide">
            {trendingStories.map((item,index)=>(
              <div key={item.id}
                className="min-w-[280px] bg-white/5 rounded-2xl p-6">
                <div className="h-40 bg-gray-800 rounded-xl mb-4" style={{ backgroundImage: `url(${item.img})` }}></div>
                <h3>Trending Story {item.id}</h3>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* ================= VIDEO SECTION ================= */}
      <section className="py-24">
  <div className="max-w-6xl mx-auto px-6 text-center">

    <h2 className="text-3xl font-bold mb-12">
      Watch EVION Stories
    </h2>

    <div className="grid md:grid-cols-3 gap-8">

      <div className="relative h-56 rounded-2xl overflow-hidden">

        {/* VIDEO */}
        <video
          autoPlay
          muted
          loop
          playsInline
          className="absolute inset-0 w-full h-full object-cover"
        >
          <source src={car} type="video/mp4" />
        </video>

        {/* Dark Overlay */}
      </div>
    </div>
  </div>
</section>


      {/* ================= CATEGORY EXPLORE ================= */}
      <section className="py-20  text-white">
        <div className="max-w-6xl mx-auto px-6 text-center">

          <h2 className="text-3xl font-bold mb-12">
            Explore by Category
          </h2>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {["Charging", "Travel", "Sustainability", "Technology"].map((cat,i)=>(
              <button key={i}
                className="bg-purple-800 text-white font-semibold rounded-2xl p-6 hover:scale-105 transition">
                {cat}
              </button>
            ))}
          </div>

        </div>
      </section>

     
      <section className="py-24  text-white">
  <div className="max-w-7xl mx-auto px-6">

    <h2 className="text-4xl text-pink-400 font-bold mb-16 text-center">
      Most Read Stories
    </h2>

    <div className="grid md:grid-cols-2 gap-12">

      
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="relative group overflow-hidden rounded-3xl"
        >
          <div className="h-[300px] bg-gray-800 bg-cover bg-no-repeat"
            style={{ backgroundImage: `url(${tr1})` }}></div>

          <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent"></div>

          <div className="absolute bottom-6 left-6">
            <h3 className="text-2xl font-semibold">
              Most Read Story
            </h3>
            <p className="text-gray-300 mt-2">
              Discover how EVION is reshaping charging infrastructure.
            </p>
          </div>
        </motion.div>
        <motion.div
          
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="relative group overflow-hidden rounded-3xl"
        >
          <div className="h-[300px] bg-cover bg-no-repeat bg-gray-800"
            style={{ backgroundImage: `url(${battery})` }}></div>

          <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent"></div>

          <div className="absolute bottom-6 left-6">
            <h3 className="text-2xl font-semibold">
              Most Read Story
            </h3>
            <p className="text-gray-300 mt-2">
              Discover how EVION is reshaping charging infrastructure.
            </p>
          </div>
        </motion.div>
    

    </div>
  </div>
</section>
{/* ================= EV INSIGHTS ================= */}
<section className="py-24 bg-gradient-to-r from-purple-900 to-black">
  <div className="max-w-6xl mx-auto px-6 text-center">

    <h2 className="text-4xl font-bold mb-16">
      EVION Impact in Numbers
    </h2>

    <div className="grid grid-cols-2 md:grid-cols-4 gap-10">

      <div>
        <h3 className="text-5xl font-bold text-pink-400">120+</h3>
        <p className="text-gray-300 mt-3">Charging Stations</p>
      </div>

      <div>
        <h3 className="text-5xl font-bold text-pink-400">50K+</h3>
        <p className="text-gray-300 mt-3">EV Users</p>
      </div>

      <div>
        <h3 className="text-5xl font-bold text-pink-400">99%</h3>
        <p className="text-gray-300 mt-3">Uptime Reliability</p>
      </div>

      <div>
        <h3 className="text-5xl font-bold text-pink-400">24/7</h3>
        <p className="text-gray-300 mt-3">Customer Support</p>
      </div>

    </div>
  </div>
</section>

 {/* ================= NEWSLETTER ================= */}
      <section className="py-20 text-center pl-10 bg-right bg-contain bg-no-repeat bg-gradient-to-r from-purple-900 to-black"
     >
        <h2 className="text-4xl font-bold">
          Never Miss an EVION Story
        </h2>

        <p className="mt-6 text-gray-400">
          Subscribe for charging updates & EV insights.
        </p>

        <div className="mt-10 flex justify-center  gap-5 flex-col sm:flex-row items-left">
          <input
            type="email"
            placeholder="Enter your email"
            className="px-6 py-3 rounded-full bg-white/10 text-white w-72"
          />
          <button className="px-6 py-3 w-[30%] md:w-auto rounded-full 
                             bg-gradient-to-r from-purple-600 to-pink-500">
            Subscribe
          </button>
        </div>
      </section>


    <Footer/>
    </div>
  );
}
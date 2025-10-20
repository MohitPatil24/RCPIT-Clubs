"use client";

import { motion } from "framer-motion";
import {Zap , Cpu, Code2, CircuitBoard, Database, Users , Lightbulb } from "lucide-react";
import Link from "next/link";

export default function ClubsGridPage() {
  const domains = [
    {
      name: "Akatsuki Coding Club",
      desc: "Collaborative environment for coding enthusiasts.",
      icon: <Zap  className="w-8 h-8 text-cyan-400" />,
      url: "https://akatsuki.rcpit.ac.in/",
    },
    {
      name: "Google Developer Group",
      desc: "A platform for aspiring developers and enthusiasts to connect, learn.",
      icon: <Code2 className="w-8 h-8 text-purple-400" />,
      url: "https://gdg.community.dev/gdg-on-campus-r-c-patel-institute-of-technology-shirpur-india/",
    },
    {
      name: "Data Polaris",
      desc: "Transforming ideas into insights with data.",
      icon: <Database className="w-8 h-8 text-orange-400" />,
      url: "https://datapolaris.rcpit.ac.in",
    },
    {
      name: "Fetch AI",
      desc: "Powering the world through smart systems.",
      icon: <Cpu className="w-8 h-8 text-yellow-400" />,
      url: "https://fetchai.rcpit.ac.in",
    },
    {
      name: "Club Samarpan",
      desc: "Communityservice, and Rural Development Initiatives.",
      icon: <Users  className="w-8 h-8 text-sky-400" />,
      url: "https://samarpan.rcpit.ac.in",
    },
    {
      name: "Glitchverse",
      desc: "Game development and design thinking hub.",
      icon: <Lightbulb className="w-8 h-8 text-green-400" />,
      url: "https://glitchverse.rcpit.ac.in",
    },
  ];

  return (
    <main className="min-h-screen bg-gradient-to-b from-gray-950 via-gray-900 to-gray-950 text-gray-100">

      {/* Hero Section */}
      <section className="text-center py-15 relative overflow-hidden px-4 sm:px-6 lg:px-8">
        <motion.h1
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-4xl sm:text-5xl md:text-6xl font-extrabold bg-gradient-to-r from-cyan-400 to-indigo-500 bg-clip-text text-transparent"
        >
          Clubs at RCPIT
        </motion.h1>
        <p className="mt-4 text-gray-400 text-lg sm:text-xl max-w-2xl mx-auto">
          Innovation, precision, and design thinking — where engineering meets imagination.
        </p>

        {/* Floating Glow Circles */}
        <motion.div
          animate={{ y: [0, 15, 0] }}
          transition={{ repeat: Infinity, duration: 6 }}
          className="absolute top-20 left-1/4 w-32 sm:w-40 h-32 sm:h-40 bg-cyan-500/10 blur-3xl rounded-full"
        />
        <motion.div
          animate={{ y: [0, -15, 0] }}
          transition={{ repeat: Infinity, duration: 7 }}
          className="absolute bottom-20 right-1/4 w-48 sm:w-60 h-48 sm:h-60 bg-indigo-500/10 blur-3xl rounded-full"
        />
      </section>

      {/* Clubs Grid */}
      <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-3 gap-6 sm:gap-8 px-4 sm:px-8 pb-24 max-w-7xl mx-auto">
        {domains.map((domain, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            whileHover={{ scale: 1.05, boxShadow: "0 0 25px rgba(56,189,248,0.3)" }}
            transition={{ duration: 0.4 }}
            viewport={{ once: true }}
            className="p-5 sm:p-6 rounded-2xl border border-gray-800 bg-gray-900/60 backdrop-blur-md hover:border-cyan-400 transition cursor-pointer"
          >
            <Link href={domain.url} target="_blank" className="block h-full">
              <div className="flex items-center gap-4 mb-3">
                {domain.icon}
                <h2 className="text-lg sm:text-xl font-semibold">{domain.name}</h2>
              </div>
              <p className="text-gray-400 text-sm sm:text-base leading-relaxed">{domain.desc}</p>
              <span className="mt-4 inline-block text-sm sm:text-base text-cyan-400 font-medium">
                Visit →
              </span>
            </Link>
          </motion.div>
        ))}
      </section>

    </main>
  );
}

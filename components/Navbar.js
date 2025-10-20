"use client";
import React from "react";
import { motion } from "framer-motion";
import { Menu } from "lucide-react";

const Navbar = () => {
  return (
    <motion.nav
      initial={{ y: -60, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className="sticky top-0 z-50 bg-white/80 backdrop-blur-md shadow-sm border-b border-gray-100"
    >
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
        {/* Logo / Title */}
        <h1 className="text-2xl font-bold text-indigo-600 tracking-tight">
          RCPIT <span className="text-gray-800">Clubs</span>
        </h1>

        {/* Navigation Links */}
        <ul className="hidden md:flex space-x-8 text-gray-700 font-medium">
          <li className="hover:text-indigo-600 transition">Home</li>
          <li className="hover:text-indigo-600 transition">Clubs</li>
          <li className="hover:text-indigo-600 transition">Events</li>
          <li className="hover:text-indigo-600 transition">About</li>
          <li className="hover:text-indigo-600 transition">Contact</li>
        </ul>

        {/* Mobile Menu Icon */}
        <button className="md:hidden p-2 rounded-lg hover:bg-indigo-50 transition">
          <Menu className="w-6 h-6 text-gray-700" />
        </button>
      </div>
    </motion.nav>
  );
};

export default Navbar;

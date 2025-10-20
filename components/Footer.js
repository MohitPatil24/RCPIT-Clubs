"use client";
import React from "react";
import { motion } from "framer-motion";
import { Facebook, Instagram, Linkedin, Github } from "lucide-react";

const Footer = () => {
  return (
    <motion.footer
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      viewport={{ once: true }}
      className="bg-white/80 backdrop-blur-md border-t border-gray-200 text-gray-700"
    >
      <div className="max-w-7xl mx-auto px-6 py-12 grid md:grid-cols-3 gap-10">
        {/* Column 1 - About */}
        <div>
          <h2 className="text-xl font-semibold text-indigo-600 mb-3">
            Clubs @ RCPIT
          </h2>
          <p className="text-sm text-gray-600 leading-relaxed">
            A central platform for all student clubs at RCPIT — explore, connect, and
            collaborate across a wide range of technical and cultural groups.
          </p>
        </div>

        {/* Column 2 - Quick Links (horizontal) */}
        <div>
          <h2 className="text-xl font-semibold text-indigo-600 mb-3">
            Quick Links
          </h2>
          <ul className="flex space-x-6 text-sm">
            <li className="hover:text-indigo-600 transition cursor-pointer">Home</li>
            <li className="hover:text-indigo-600 transition cursor-pointer">Clubs</li>
            <li className="hover:text-indigo-600 transition cursor-pointer">Events</li>
            <li className="hover:text-indigo-600 transition cursor-pointer">About</li>
            <li className="hover:text-indigo-600 transition cursor-pointer">Contact</li>
          </ul>
        </div>

        {/* Column 3 - Social Media */}
        <div>
          <h2 className="text-xl font-semibold text-indigo-600 mb-3">Follow Us</h2>
          <div className="flex space-x-5">
            <a href="#" className="hover:text-indigo-600 transition">
              <Facebook className="w-5 h-5" />
            </a>
            <a href="#" className="hover:text-indigo-600 transition">
              <Instagram className="w-5 h-5" />
            </a>
            <a href="#" className="hover:text-indigo-600 transition">
              <Linkedin className="w-5 h-5" />
            </a>
            <a href="#" className="hover:text-indigo-600 transition">
              <Github className="w-5 h-5" />
            </a>
          </div>
        </div>
      </div>

      {/* Bottom Section */}
      <div className="border-t border-gray-200 text-center text-sm text-gray-500 py-4">
        © {new Date().getFullYear()} RCPIT Clubs Portal — Made for Students
      </div>
    </motion.footer>
  );
};

export default Footer;

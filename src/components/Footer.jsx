import React from 'react';
import { motion } from 'framer-motion';

export default function Footer() {
  return (
    <motion.footer
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6 }}
      className="py-8 text-center bg-gradient-to-r from-blue-700 to-purple-700 text-white"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <p className="text-lg">
          © {new Date().getFullYear()} Marium Shahzad. All rights reserved.
        </p>
        <p className="text-sm mt-2 opacity-90">
          Built with Html,CSS,React, Vite, and Tailwind CSS
        </p>
      </div>
    </motion.footer>
  );
}

import React from 'react';
import { motion } from 'framer-motion';

export default function Contact() {
  const socialLinks = [
    {
      name: 'LinkedIn',
      url: 'https://www.linkedin.com/in/marium-shahzad-70ab422b5/',
      icon: '💼',
      color: 'from-blue-600 to-blue-700',
    },
    {
      name: 'GitHub',
      url: `https://github.com/mariumshahzad31`,
      icon: '💻',
      color: 'from-gray-800 to-gray-900',
    },
    {
      name: 'Email',
      url: 'mailto:maryamshahzad0031@gmail.com',
      icon: '📧',
      color: 'from-purple-600 to-purple-700',
    },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { scale: 0.8, opacity: 0 },
    visible: {
      scale: 1,
      opacity: 1,
      transition: {
        duration: 0.5,
        ease: 'easeOut',
      },
    },
  };

  return (
    <section id="connect" className="py-20 px-4 sm:px-6 lg:px-8 bg-white">
      <div className="max-w-4xl mx-auto text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-12"
        >
          <h3 className="text-4xl md:text-5xl font-bold mb-4 text-gradient">
            Let's Connect
          </h3>
          <div className="w-24 h-1 bg-gradient-to-r from-blue-600 to-purple-600 mx-auto rounded-full mb-6"></div>
          <p className="text-xl text-gray-700 mb-2">
            Tech enthusiast | Developer | Lifelong learner
          </p>
          <p className="text-gray-600">
            I'm always open to discussing new projects, creative ideas, or opportunities to be part of your visions.
          </p>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="flex flex-wrap justify-center gap-6"
        >
          {socialLinks.map((link, index) => (
            <motion.a
              key={index}
              href={link.url}
              target={link.name !== 'Email' ? '_blank' : '_self'}
              rel={link.name !== 'Email' ? 'noopener noreferrer' : ''}
              variants={itemVariants}
              whileHover={{ scale: 1.1, y: -5 }}
              whileTap={{ scale: 0.95 }}
              className={`bg-gradient-to-r ${link.color} text-white px-8 py-4 rounded-xl font-semibold text-lg shadow-lg hover:shadow-xl transition-all duration-300 flex items-center gap-3`}
            >
              <span className="text-2xl">{link.icon}</span>
              <span>{link.name}</span>
            </motion.a>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

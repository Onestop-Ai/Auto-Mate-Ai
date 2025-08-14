import React from 'react';
import { motion } from 'framer-motion';

const Header = ({ userName }) => {
  return (
    <motion.div 
      className="mb-10"
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
    >
      <h1 className="text-4xl md:text-5xl font-bold text-black text-center tracking-tight leading-tight">
        Hi {userName}, I am Autoass!
      </h1>
    </motion.div>
  );
};

export default Header;

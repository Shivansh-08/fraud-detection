import React from 'react';
import { motion } from 'framer-motion';

const StatCard = ({ title, value, icon: Icon, color }) => {
  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="bg-slate-800 p-6 rounded-xl border border-slate-700 shadow-lg flex items-center gap-4 relative overflow-hidden"
    >
      <div className={`p-4 rounded-full bg-${color}-500/10 text-${color}-400`}>
        <Icon size={32} />
      </div>
      <div>
        <p className="text-slate-400 text-sm font-medium uppercase tracking-wider">{title}</p>
        <h3 className="text-3xl font-bold text-white mt-1">{value}</h3>
      </div>
      {/* Decorative Glow */}
      <div className={`absolute -right-6 -bottom-6 w-24 h-24 bg-${color}-500/20 rounded-full blur-2xl`} />
    </motion.div>
  );
};

export default StatCard;
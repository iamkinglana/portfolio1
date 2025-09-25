import { motion } from "framer-motion";

export default function Hero() {
  return (
    <section className="text-center py-20">
      <motion.h1
        className="text-4xl md:text-5xl font-extrabold tracking-tight mb-4"
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
      >
        Hi, I’m <span className="text-teal-400">Enock</span> 👋
      </motion.h1>
      <motion.p
        className="text-lg text-slate-300 max-w-xl mx-auto"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.2 }}
      >
        I build modern web apps & e-commerce experiences with React, Rails, and
        WordPress. Always pushing for speed, UX, and measurable impact.
      </motion.p>
    </section>
  );
}

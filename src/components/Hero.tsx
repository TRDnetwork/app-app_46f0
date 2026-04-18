import { motion } from 'framer-motion';

function Hero() {
  return (
    <section className="text-center space-y-6" aria-label="Introduction">
      <motion.h1
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.6 }}
        className="text-4xl md:text-6xl font-bold text-[#1a1a1a]"
      >
        Alex Morgan
      </motion.h1>
      <motion.p
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.2 }}
        className="text-xl md:text-2xl text-[#4a4a4a] max-w-3xl mx-auto"
        aria-label="Professional title: Full-Stack Developer & UI Designer"
      >
        Full-Stack Developer & UI Designer
      </motion.p>
    </section>
  );
}

export default Hero;
import { motion, AnimatePresence } from 'framer-motion';

const dotVariants = {
  initial: { y: 0 },
  animate: (i) => ({
    y: [-5, 5, -5],
    transition: { duration: 0.7, repeat: Infinity, ease: 'easeInOut', delay: i * 0.15 },
  }),
};

export default function Preloader({ isLoading }) {
  return (
    <AnimatePresence>
      {isLoading && (
        <motion.div
          key="preloader"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.5 }}
          className="fixed inset-0 z-[9999] flex flex-col items-center justify-center"
          style={{ background: 'linear-gradient(135deg, #0c1222 0%, #0f172a 40%, #1e1b4b 100%)' }}
        >
          {/* Glow orb behind */}
          <div className="absolute w-64 h-64 bg-cyan-500/20 rounded-full blur-[80px] animate-pulse" />

          <motion.div
            animate={{ scale: [1, 1.06, 1], opacity: [0.85, 1, 0.85] }}
            transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}
            className="relative"
          >
            <span className="text-4xl md:text-5xl font-black tracking-[0.2em] bg-clip-text text-transparent bg-gradient-to-r from-cyan-400 via-blue-400 to-purple-400" style={{ fontFamily: "'Inter', sans-serif" }}>
              SHOPHUB
            </span>
          </motion.div>

          <div className="flex gap-2 mt-8">
            {[0, 1, 2].map((i) => (
              <motion.div
                key={i}
                custom={i}
                variants={dotVariants}
                initial="initial"
                animate="animate"
                className="w-2.5 h-2.5 rounded-full bg-gradient-to-r from-cyan-400 to-blue-500"
              />
            ))}
          </div>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: [0.3, 0.7, 0.3] }}
            transition={{ duration: 2, repeat: Infinity }}
            className="text-cyan-400/50 text-xs tracking-[0.3em] uppercase mt-6"
          >
            Loading Experience
          </motion.p>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

import { monthImages } from '@/lib/images';
import { format } from 'date-fns';
import { motion, AnimatePresence } from 'framer-motion';

export function HeroPanel({ cur }: { cur: Date }) {
  const m = cur.getMonth();
  const url = monthImages[m] || monthImages[0];

  return (
    <div className="relative w-full h-[220px] sm:h-[280px] lg:h-full lg:w-[320px] xl:w-[360px] flex-shrink-0 overflow-hidden bg-charcoal/10 lg:rounded-l-3xl shadow-xl z-10 border-r border-charcoal/5">
      <AnimatePresence mode="popLayout">
        <motion.img
          key={url}
          src={url}
          alt="Month Hero"
          initial={{ opacity: 0, scale: 1.05 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.6 }}
          className="absolute inset-0 w-full h-full object-cover"
        />
      </AnimatePresence>
      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
      <div className="absolute bottom-6 left-6 lg:bottom-12 lg:left-8">
        <AnimatePresence mode="popLayout">
          <motion.div
            key={cur.toISOString()}
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: -20, opacity: 0 }}
            className="text-[#F5F0E8] font-display text-5xl lg:text-7xl italic font-bold tracking-tight shadow-black/50 drop-shadow-lg"
          >
            {format(cur, 'MMMM')}
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}

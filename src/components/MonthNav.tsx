import { ChevronLeft, ChevronRight } from 'lucide-react';
import { format } from 'date-fns';
import { motion, AnimatePresence } from 'framer-motion';

export function MonthNav({
  cur,
  prev,
  next
}: {
  cur: Date;
  prev: () => void;
  next: () => void;
}) {
  return (
    <div className="flex items-center justify-between mb-8 px-4 sm:px-0">
      <button onClick={prev} className="p-2 hover:bg-black/5 rounded-full transition-colors active:scale-95">
        <ChevronLeft className="w-5 h-5 text-charcoal" />
      </button>
      <div className="overflow-hidden h-10 flex flex-col justify-center relative w-48">
        <AnimatePresence mode="popLayout">
          <motion.div
            key={cur.toISOString()}
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: -20, opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="absolute inset-0 flex items-center justify-center font-display text-2xl font-semibold"
          >
            {format(cur, 'MMMM yyyy')}
          </motion.div>
        </AnimatePresence>
      </div>
      <button onClick={next} className="p-2 hover:bg-black/5 rounded-full transition-colors active:scale-95">
        <ChevronRight className="w-5 h-5 text-charcoal" />
      </button>
    </div>
  );
}

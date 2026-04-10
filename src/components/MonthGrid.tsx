import { DayCell } from './DayCell';
import { isSameMonth, isToday } from 'date-fns';
import { motion } from 'framer-motion';

interface Props {
  days: Date[];
  cur: Date;
  start: Date | null;
  end: Date | null;
  inRange: (d: Date) => boolean;
  isStart: (d: Date) => boolean;
  isEnd: (d: Date) => boolean;
  onClick: (d: Date) => void;
  onEnter: (d: Date) => void;
}

export function MonthGrid({
  days,
  cur,
  start,
  end,
  inRange,
  isStart,
  isEnd,
  onClick,
  onEnter
}: Props) {
  const w = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

  return (
    <div className="w-full">
      <div className="grid grid-cols-7 mb-4">
        {w.map((day) => (
          <div key={day} className="text-center text-xs font-mono font-medium text-charcoal/50 uppercase tracking-widest">
            {day}
          </div>
        ))}
      </div>
      <div className="grid grid-cols-7 gap-y-1">
        {days.map((d, i) => (
          <motion.div
            key={d.toISOString()}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.015, duration: 0.3 }}
          >
            <DayCell
              d={d}
              cur={isSameMonth(d, cur)}
              today={isToday(d)}
              start={isStart(d)}
              end={isEnd(d)}
              inRange={inRange(d)}
              onClick={onClick}
              onEnter={onEnter}
            />
          </motion.div>
        ))}
      </div>
    </div>
  );
}

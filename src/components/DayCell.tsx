import clsx from 'clsx';
import { format } from 'date-fns';
import { HolidayBadge } from './HolidayBadge';

interface Props {
  d: Date;
  cur: boolean;
  today: boolean;
  start: boolean;
  end: boolean;
  inRange: boolean;
  onClick: (d: Date) => void;
  onEnter: (d: Date) => void;
}

export function DayCell({
  d,
  cur,
  today,
  start,
  end,
  inRange,
  onClick,
  onEnter
}: Props) {
  const isSelected = start || end;
  
  return (
    <div
      onMouseEnter={() => onEnter(d)}
      onClick={() => onClick(d)}
      className={clsx(
        'relative flex h-16 sm:h-20 flex-col items-center justify-start pt-2 cursor-pointer transition-colors select-none',
        !cur && 'opacity-30',
        inRange && !isSelected && 'bg-sage/40',
        inRange && start && 'bg-gradient-to-r from-transparent to-sage/40',
        inRange && end && 'bg-gradient-to-l from-transparent to-sage/40'
      )}
    >
      <div
        className={clsx(
          'flex h-8 w-8 items-center justify-center rounded-full text-sm font-mono',
          today && !isSelected && 'border border-rust text-rust',
          isSelected && 'bg-rust text-[#F5F0E8] font-medium shadow-md'
        )}
      >
        {format(d, 'd')}
      </div>
      <HolidayBadge d={d} />
    </div>
  );
}

import { useState } from 'react';
import { isSameDay, isWithinInterval, isBefore } from 'date-fns';

export function useRangeSelect() {
  const [start, setStart] = useState<Date | null>(null);
  const [end, setEnd] = useState<Date | null>(null);
  const [hovered, setHovered] = useState<Date | null>(null);

  function onClick(d: Date) {
    if (!start || (start && end)) {
      setStart(d);
      setEnd(null);
    } else if (start && !end) {
      if (isBefore(d, start)) {
        setEnd(start);
        setStart(d);
      } else {
        setEnd(d);
      }
    }
  }

  function isStart(d: Date) {
    if (!start) return false;
    return isSameDay(d, start);
  }

  function isEnd(d: Date) {
    if (!end) return false;
    return isSameDay(d, end);
  }

  function isInRange(d: Date) {
    if (start && end) {
      return isWithinInterval(d, { start, end });
    }
    if (start && !end && hovered) {
      if (isBefore(hovered, start)) {
        return isWithinInterval(d, { start: hovered, end: start });
      }
      return isWithinInterval(d, { start, end: hovered });
    }
    return false;
  }

  function reset() {
    setStart(null);
    setEnd(null);
  }

  return {
    start,
    end,
    hovered,
    setHovered,
    onClick,
    isStart,
    isEnd,
    isInRange,
    reset
  };
}

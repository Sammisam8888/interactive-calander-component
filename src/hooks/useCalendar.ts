import { useState } from 'react';
import { 
  addMonths, 
  subMonths, 
  startOfMonth, 
  startOfWeek, 
  eachDayOfInterval, 
  addDays
} from 'date-fns';

export function useCalendar() {
  const [currentMonth, setCurrentMonth] = useState(startOfMonth(new Date()));

  function goNext() {
    setCurrentMonth(prev => addMonths(prev, 1));
  }

  function goPrev() {
    setCurrentMonth(prev => subMonths(prev, 1));
  }

  function goToday() {
    setCurrentMonth(startOfMonth(new Date()));
  }

  const monthStart = startOfMonth(currentMonth);
  const startDate = startOfWeek(monthStart);
  
  const days = eachDayOfInterval({ 
    start: startDate, 
    end: addDays(startDate, 41)
  });

  return {
    currentMonth,
    days,
    goNext,
    goPrev,
    goToday
  };
}

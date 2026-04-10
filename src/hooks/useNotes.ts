import { useState, useEffect, useRef } from 'react';

export function useNotes(monthKey: string, rangeKey: string | null) {
  const [monthNote, setMonthNote] = useState('');
  const [rangeNote, setRangeNote] = useState('');
  const initializedStore = useRef(false);

  useEffect(() => {
    if (typeof window !== 'undefined') {
      const storedMonth = localStorage.getItem(`notes_month_${monthKey}`);
      if (storedMonth !== null) {
        setMonthNote(storedMonth);
      } else {
        setMonthNote('');
      }
    }
  }, [monthKey]);

  useEffect(() => {
    if (typeof window !== 'undefined' && rangeKey) {
      const storedRange = localStorage.getItem(`notes_range_${rangeKey}`);
      if (storedRange !== null) {
        setRangeNote(storedRange);
      } else {
        setRangeNote('');
      }
    }
  }, [rangeKey]);

  useEffect(() => {
    if (!initializedStore.current) {
      initializedStore.current = true;
      return;
    }
    const handler = setTimeout(() => {
      localStorage.setItem(`notes_month_${monthKey}`, monthNote);
    }, 400);
    return () => clearTimeout(handler);
  }, [monthNote, monthKey]);

  useEffect(() => {
    if (!rangeKey) return;
    const handler = setTimeout(() => {
      localStorage.setItem(`notes_range_${rangeKey}`, rangeNote);
    }, 400);
    return () => clearTimeout(handler);
  }, [rangeNote, rangeKey]);

  return {
    monthNote,
    setMonthNote,
    rangeNote,
    setRangeNote
  };
}

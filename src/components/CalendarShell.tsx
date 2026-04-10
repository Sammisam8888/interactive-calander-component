'use client';
import { useCalendar } from '@/hooks/useCalendar';
import { useRangeSelect } from '@/hooks/useRangeSelect';
import { useNotes } from '@/hooks/useNotes';
import { HeroPanel } from './HeroPanel';
import { MonthNav } from './MonthNav';
import { MonthGrid } from './MonthGrid';
import { NotesDrawer } from './NotesDrawer';
import { format } from 'date-fns';

export function CalendarShell() {
  const cal = useCalendar();
  const range = useRangeSelect();

  const monthKey = format(cal.currentMonth, 'yyyy-MM');
  const rangeKey = range.start && range.end 
    ? `${format(range.start, 'yyyy-MM-dd')}_${format(range.end, 'yyyy-MM-dd')}` 
    : null;

  const notes = useNotes(monthKey, rangeKey);

  return (
    <div className="min-h-screen lg:h-screen lg:overflow-hidden flex flex-col lg:flex-row items-center justify-center p-0 lg:p-8 pb-16 lg:pb-8">
      <div className="w-full lg:max-w-6xl h-full lg:h-[85vh] flex flex-col lg:flex-row bg-[#F5F0E8]/80 backdrop-blur-3xl lg:rounded-3xl shadow-2xl relative lg:border lg:border-charcoal/5">
        <HeroPanel cur={cal.currentMonth} />
        
        <div className="flex-1 flex flex-col lg:px-12 py-8 overflow-y-auto">
          <MonthNav 
            cur={cal.currentMonth} 
            prev={cal.goPrev} 
            next={cal.goNext} 
          />
          <MonthGrid 
            days={cal.days}
            cur={cal.currentMonth}
            start={range.start}
            end={range.end}
            inRange={range.isInRange}
            isStart={range.isStart}
            isEnd={range.isEnd}
            onClick={range.onClick}
            onEnter={range.setHovered}
          />
        </div>

        <NotesDrawer 
          cur={cal.currentMonth}
          start={range.start}
          end={range.end}
          monthNote={notes.monthNote}
          setMonthNote={notes.setMonthNote}
          rangeNote={notes.rangeNote}
          setRangeNote={notes.setRangeNote}
        />
      </div>
    </div>
  );
}

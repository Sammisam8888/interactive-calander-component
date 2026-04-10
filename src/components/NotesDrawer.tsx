import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronUp, ChevronDown } from 'lucide-react';
import clsx from 'clsx';
import { format } from 'date-fns';

interface Props {
  cur: Date;
  start: Date | null;
  end: Date | null;
  monthNote: string;
  setMonthNote: (s: string) => void;
  rangeNote: string;
  setRangeNote: (s: string) => void;
}

export function NotesDrawer({
  cur,
  start,
  end,
  monthNote,
  setMonthNote,
  rangeNote,
  setRangeNote
}: Props) {
  const [tab, setTab] = useState<'month'|'range'>('month');
  const [open, setOpen] = useState(false);

  const hasRange = start && end;
  
  if (tab === 'range' && !hasRange) {
    setTab('month');
  }

  const rangeStr = hasRange ? `${format(start, 'MMM d')} - ${format(end, 'MMM d')}` : '';

  const PanelContent = (
    <div className="flex flex-col h-full bg-[#F5F0E8] lg:bg-transparent lg:h-auto pb-8 lg:pb-0">
      <div className="flex items-center gap-4 border-b border-charcoal/10 p-4 lg:p-0 lg:pb-4 lg:mb-4">
        <button 
          onClick={() => setTab('month')}
          className={clsx('text-sm font-medium transition-colors', tab === 'month' ? 'text-charcoal' : 'text-charcoal/40')}
        >
          This Month
        </button>
        <button
          disabled={!hasRange}
          onClick={() => setTab('range')}
          className={clsx('text-sm font-medium transition-colors', !hasRange && 'opacity-30 cursor-not-allowed', tab === 'range' ? 'text-charcoal' : 'text-charcoal/40')}
        >
          Selected Range
        </button>
        <div className="ml-auto text-xs text-charcoal/30 font-mono">
          {tab === 'month' ? monthNote.length : rangeNote.length} chars
        </div>
      </div>

      <div className="flex-1 p-4 lg:p-0 max-h-full">
        {tab === 'month' ? (
          <textarea
            value={monthNote}
            onChange={e => setMonthNote(e.target.value)}
            placeholder={`Notes for ${format(cur, 'MMMM yyyy')}...`}
            className="w-full h-full lg:h-64 resize-none bg-transparent outline-none text-charcoal/80 placeholder:text-charcoal/30 font-mono text-sm leading-relaxed"
          />
        ) : (
          <div className="flex flex-col h-full">
            <div className="text-xs text-rust font-semibold mb-2">{rangeStr}</div>
            <textarea
              value={rangeNote}
              onChange={e => setRangeNote(e.target.value)}
              placeholder="Notes for this specific range..."
              className="w-full h-full lg:h-64 resize-none bg-transparent outline-none text-charcoal/80 placeholder:text-charcoal/30 font-mono text-sm leading-relaxed max-h-full"
            />
          </div>
        )}
      </div>
    </div>
  );

  return (
    <>
      <div className="hidden lg:block w-72 flex-shrink-0 pt-16 pr-8">
        {PanelContent}
      </div>

      <div className="lg:hidden fixed bottom-0 left-0 right-0 z-50">
        <div 
          onClick={() => setOpen(!open)}
          className="bg-charcoal text-[#F5F0E8] flex items-center justify-between p-4 rounded-t-2xl shadow-lg cursor-pointer"
        >
          <span className="font-semibold text-sm font-mono tracking-widest uppercase">Notes Drawer</span>
          {open ? <ChevronDown className="w-5 h-5" /> : <ChevronUp className="w-5 h-5" />}
        </div>
        <AnimatePresence>
          {open && (
            <motion.div
              initial={{ height: 0 }}
              animate={{ height: '40vh' }}
              exit={{ height: 0 }}
              className="bg-[#F5F0E8] overflow-hidden shadow-[0_-10px_40px_rgba(0,0,0,0.1)] relative"
            >
              {PanelContent}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </>
  );
}

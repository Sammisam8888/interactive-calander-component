import { holidays } from '@/lib/holidays';
import { format } from 'date-fns';

export function HolidayBadge({ d }: { d: Date }) {
  const ds = format(d, 'yyyy-MM-dd');
  const h = holidays.find(x => x.date === ds);
  
  if (!h) return null;

  return (
    <div className="group relative mt-1 flex justify-center">
      <div className="h-1.5 w-1.5 rounded-full bg-rust" />
      <div className="absolute bottom-full mb-1 hidden w-max rounded bg-charcoal px-2 py-1 text-xs text-[#F5F0E8] group-hover:block z-10">
        {h.name}
      </div>
    </div>
  );
}

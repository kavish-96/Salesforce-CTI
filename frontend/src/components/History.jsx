import { useMemo, useState } from 'react';
import { FilterIcon, PhoneIcon, SearchIcon } from './icons';

const filters = ['All', 'Missed', 'Inbound', 'Outbound'];

const historyItems = [
  { id: 1, type: 'Inbound', name: 'Eleanor Shellstrop', phone: '+1 (555) 019-2834', when: '10:42 AM', duration: '5m 12s' },
  { id: 2, type: 'Missed', name: 'Unknown Caller', phone: '+1 (555) 019-9922', when: '09:15 AM', duration: '0s' },
  { id: 3, type: 'Outbound', name: 'Chidi Anagonye', phone: '+1 (555) 019-1122', when: 'Yesterday', duration: '12m 45s' },
  { id: 4, type: 'Inbound', name: 'Tahani Al-Jamil', phone: '+1 (555) 019-9988', when: 'Yesterday', duration: '2m 10s' },
  { id: 5, type: 'Missed', name: 'Jason Mendoza', phone: '+1 (555) 019-4455', when: 'Mon', duration: '0s' },
];

const callTypeColors = {
  inbound: 'text-[#2f80ff] bg-[#eaf2ff]',
  outbound: 'text-mountain-meadow bg-[#dcfce8]',
  missed: 'text-alizarin-crimson bg-danger-soft',
};

function History() {
  const [activeFilter, setActiveFilter] = useState('All');
  const filteredItems = useMemo(() => {
    if (activeFilter === 'All') return historyItems;
    return historyItems.filter((item) => item.type === activeFilter);
  }, [activeFilter]);

  return (
    <section className="min-h-screen flex-1 bg-white">
      <div className="grid grid-cols-[1fr_40px] gap-[10px] pt-[18px] px-[18px] pb-[14px]">
        <div className="min-h-[40px] border border-iron rounded-[4px] bg-[#fbfcfd] text-[#98a1b1] flex items-center gap-[10px] px-[12px]">
          <SearchIcon className="w-[18px] h-[18px]" />
          <input type="search" className="border-0 outline-0 bg-transparent text-shark font-inherit text-[16px] min-w-0 w-full" placeholder="Search history..." aria-label="Search history" />
        </div>
        <button type="button" className="border border-iron rounded-[4px] bg-white text-ghost-dark grid place-items-center cursor-pointer" aria-label="Filter history">
          <FilterIcon />
        </button>
      </div>

      <div className="flex gap-2 px-[18px] pb-[18px] border-b border-athens-border" aria-label="History filters">
        {filters.map((filter) => (
          <button
            key={filter}
            type="button"
            className={`h-[28px] border border-iron rounded-full text-[11px] font-bold uppercase tracking-[.08em] px-[14px] cursor-pointer ${activeFilter === filter ? 'border-bunker bg-bunker text-white' : 'bg-white text-charade'}`}
            onClick={() => setActiveFilter(filter)}
          >
            {filter}
          </button>
        ))}
      </div>

      <div>
        {filteredItems.map((item) => (
          <article className="min-h-[80px] border-b border-athens-border grid grid-cols-[46px_1fr_auto] items-center gap-[12px] py-[12px] px-[18px]" key={item.id}>
            <div className={`w-[44px] h-[44px] rounded-full grid place-items-center ${callTypeColors[item.type.toLowerCase()]}`}>
              <PhoneIcon className="w-[20px] h-[20px]" />
            </div>
            <div className="flex flex-col gap-[2px]">
              <strong className={`text-[15px] ${item.type === 'Missed' ? 'text-alizarin-crimson' : ''}`}>{item.name}</strong>
              <span className="text-ghost-dark text-[13px]">{item.phone}</span>
            </div>
            <div className="text-right flex flex-col gap-[5px]">
              <time className="text-[14px]">{item.when}</time>
              <span className="text-ghost-dark text-[11px]">{item.duration}</span>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

export default History;

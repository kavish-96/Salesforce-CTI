import { useState } from 'react';
import {
  BriefcaseIcon,
  ChevronLeftIcon,
  ChevronRightIcon,
  MessageIcon,
  PhoneIcon,
  SearchIcon,
} from './icons';

const contacts = [
  {
    id: 'eleanor',
    name: 'Eleanor Shellstrop',
    title: 'Sales Director',
    company: 'Acme Corp',
    phone: '+1 (555) 019-2834',
  },
  { id: 'chidi', name: 'Chidi Anagonye', title: 'Ethics Consultant', company: 'St. Anselm', phone: '+1 (555) 019-1122' },
  { id: 'tahani', name: 'Tahani Al-Jamil', title: 'Event Coordinator', company: 'Al-Jamil Group', phone: '+1 (555) 019-9988' },
  { id: 'jason', name: 'Jason Mendoza', title: 'DJ', company: 'Jacksonville Events', phone: '+1 (555) 019-4455' },
  { id: 'michael', name: 'Michael', title: 'Architect', company: 'Neighborhood Design', phone: '+1 (555) 019-7741' },
];

function Contacts() {
  const [selectedContact, setSelectedContact] = useState(null);

  if (selectedContact) {
    return (
      <section className="min-h-screen flex-1 bg-white">
        <header className="h-[68px] flex items-center gap-[12px] px-[20px] border-b border-iron">
          <button type="button" className="border-0 bg-transparent text-ghost-dark w-[36px] h-[36px] grid place-items-center cursor-pointer" onClick={() => setSelectedContact(null)} aria-label="Back to contacts">
            <ChevronLeftIcon />
          </button>
          <h1 className="text-[24px] m-0">Contact Details</h1>
        </header>

        <div className="p-[28px] text-center">
          <div className="w-[88px] h-[88px] mx-auto mb-[18px] text-[26px] rounded-full grid place-items-center font-semibold bg-[#fde0e1] text-alizarin-crimson">{selectedContact.name.charAt(0)}</div>
          <h2 className="m-0 mb-[6px] text-[24px]">{selectedContact.name}</h2>
          <p className="m-0 mb-[28px] text-[16px] text-ghost-dark">{selectedContact.title} at {selectedContact.company}</p>

          <div className="border border-iron rounded-[4px] p-[14px] text-left">
            <span className="block text-ghost-dark text-[12px] uppercase tracking-[.08em] mb-[8px]">Work Phone</span>
            <strong className="text-[15px]">{selectedContact.phone}</strong>
          </div>
        </div>

        <div className="border-t border-iron py-[36px] px-[28px] grid grid-cols-2 gap-[14px]">
          <button type="button" className="min-h-[86px] border border-iron rounded-[4px] bg-white text-charade flex flex-col items-center justify-center gap-[10px] uppercase tracking-[.06em] text-[12px] font-bold cursor-pointer">
            <PhoneIcon />
            <span>Call</span>
          </button>
          <button type="button" className="min-h-[86px] border border-iron rounded-[4px] bg-white text-charade flex flex-col items-center justify-center gap-[10px] uppercase tracking-[.06em] text-[12px] font-bold cursor-pointer">
            <MessageIcon />
            <span>Message</span>
          </button>
          <button type="button" className="col-span-2 min-h-[86px] border border-iron rounded-[4px] bg-white text-charade flex flex-col items-center justify-center gap-[10px] uppercase tracking-[.06em] text-[12px] font-bold cursor-pointer">
            <BriefcaseIcon />
            <span>Create Case</span>
          </button>
        </div>
      </section>
    );
  }

  return (
    <section className="min-h-screen flex-1 bg-white">
      <div className="min-h-[40px] border border-iron rounded-[4px] bg-[#fbfcfd] text-[#98a1b1] flex items-center gap-[10px] px-[12px] m-[18px_18px_16px]">
        <SearchIcon className="w-[18px] h-[18px]" />
        <input type="search" className="border-0 outline-0 bg-transparent text-shark font-inherit text-[16px] min-w-0 w-full" placeholder="Search contacts..." aria-label="Search contacts" />
      </div>

      <div className="border-t border-athens-border">
        {contacts.map((contact) => (
          <button
            type="button"
            className="w-full min-h-[80px] border-0 border-b border-athens-border bg-white grid grid-cols-[46px_1fr_24px] items-center gap-[12px] py-[12px] pr-[22px] pl-[18px] text-left text-charade cursor-pointer hover:bg-[#fafafa]"
            key={contact.id}
            onClick={() => setSelectedContact(contact)}
          >
            <span className="w-[44px] h-[44px] text-[18px] rounded-full bg-[#f0f2f5] text-[#40516a] grid place-items-center font-semibold">{contact.name.charAt(0)}</span>
            <span className="flex flex-col gap-[2px]">
              <strong className="text-[15px] leading-[20px]">{contact.name}</strong>
              <span className="text-ghost-dark text-[14px]">{contact.title}</span>
            </span>
            <ChevronRightIcon className="text-ghost-dark w-[18px]" />
          </button>
        ))}
      </div>
    </section>
  );
}

export default Contacts;

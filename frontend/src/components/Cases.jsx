import { useState } from 'react';
import { BriefcaseIcon, CheckIcon, PlusIcon } from './icons';

function Cases() {
  const [mode, setMode] = useState('empty');

  if (mode === 'new') {
    return (
      <section className="min-h-screen flex-1 bg-athens-gray">
        <header className="h-[74px] border-b border-iron px-[20px] flex items-center justify-between bg-white">
          <h1 className="m-0 text-[24px]">New CRM Case</h1>
          <button type="button" className="border-0 bg-transparent text-charade text-[13px] cursor-pointer" onClick={() => setMode('empty')}>Cancel</button>
        </header>

        <form className="py-[28px] px-[20px] flex flex-col gap-6" onSubmit={(event) => { event.preventDefault(); setMode('created'); }}>
          <label className="flex flex-col gap-2">
            <span className="text-charade text-[12px] font-bold tracking-[.08em] uppercase">Case Title</span>
            <input type="text" className="w-full border border-iron rounded bg-white text-shark font-inherit text-[16px] px-[13px] py-[11px]" placeholder="Brief summary" />
          </label>

          <div className="grid grid-cols-2 gap-5">
            <label className="flex flex-col gap-2">
              <span className="text-charade text-[12px] font-bold tracking-[.08em] uppercase">Category</span>
              <select className="w-full border border-iron rounded bg-white text-shark font-inherit text-[16px] px-[13px] py-[11px]" defaultValue="Billing">
                <option>Billing</option>
                <option>Support</option>
                <option>Account</option>
              </select>
            </label>
            <label className="flex flex-col gap-2">
              <span className="text-charade text-[12px] font-bold tracking-[.08em] uppercase">Priority</span>
              <select className="w-full border border-iron rounded bg-white text-shark font-inherit text-[16px] px-[13px] py-[11px]" defaultValue="Low">
                <option>Low</option>
                <option>Medium</option>
                <option>High</option>
              </select>
            </label>
          </div>

          <label className="flex flex-col gap-2">
            <span className="text-charade text-[12px] font-bold tracking-[.08em] uppercase">Description</span>
            <textarea className="w-full border border-iron rounded bg-white text-shark font-inherit text-[16px] px-[13px] py-[11px] min-h-[138px] resize-y" placeholder="Detailed description..." />
          </label>

          <button type="submit" className="min-h-[52px] border-0 rounded bg-alizarin-crimson text-white text-[16px] font-bold inline-flex items-center justify-center gap-[10px] cursor-pointer shadow-[0_8px_18px_rgba(237,0,15,0.14)] disabled:opacity-55 disabled:cursor-not-allowed">Create Case</button>
        </form>
      </section>
    );
  }

  if (mode === 'created') {
    return (
      <section className="min-h-screen flex-1 bg-athens-gray flex flex-col items-center justify-center text-center p-[28px]">
        <div className="w-[64px] h-[64px] rounded-full grid place-items-center mb-[22px] bg-[#d8fbe7] text-salem">
          <CheckIcon className="w-8 h-8" />
        </div>
        <h1 className="m-0 mb-3 text-[20px]">Case Created</h1>
        <p className="m-0 mb-7 text-ghost-dark text-[16px] leading-[1.45] max-w-[290px]">Case #8829 has been successfully created and assigned.</p>
      </section>
    );
  }

  return (
    <section className="min-h-screen flex-1 bg-athens-gray flex flex-col items-center justify-center text-center p-[28px]">
      <div className="w-[88px] h-[88px] rounded-full bg-white border border-iron shadow-[0_1px_4px_rgba(15,23,42,0.14)] grid place-items-center text-[#98a1b1] mb-[22px]">
        <BriefcaseIcon className="w-10 h-10" />
      </div>
      <h1 className="m-0 mb-3 text-[20px]">No Active Cases</h1>
      <p className="m-0 mb-7 text-ghost-dark text-[16px] leading-[1.45] max-w-[290px]">There are no CRM cases associated with the current caller.</p>
      <button type="button" className="min-h-[44px] border border-iron rounded bg-white text-charade shadow-[0_1px_3px_rgba(15,23,42,0.14)] inline-flex items-center justify-center gap-[10px] px-[18px] text-[16px] cursor-pointer" onClick={() => setMode('new')}>
        <PlusIcon className="w-5 h-5" />
        <span>Create New Case</span>
      </button>
    </section>
  );
}

export default Cases;

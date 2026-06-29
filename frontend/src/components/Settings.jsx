import { ChevronRightIcon, LogOutIcon, UsersIcon } from './icons';

function Settings({ agentState, onStateChange, onLogout }) {
  const displayState = agentState || 'Available';

  const handleStateChange = (e) => {
    const newState = e.target.value;
    if (onStateChange) {
      onStateChange(newState);
    }
  };

  const getDotColor = (state) => {
    switch (state) {
      case 'Available': return 'bg-mountain-meadow';
      case 'UnAvailable':
      case 'Busy':
      case 'Away': return 'bg-alizarin-crimson';
      case 'In a call': return 'bg-tenn';
      default: return 'bg-ghost-dark';
    }
  };

  return (
    <section className="min-h-screen flex-1 bg-athens-gray py-[32px] px-[28px]">
      <div className="text-center mb-[28px]">
        <div className="w-[88px] h-[88px] rounded-full mx-auto mb-[18px] bg-gradient-to-br from-[#f2c086] to-[#54606d] text-white text-[24px] font-bold grid place-items-center relative shadow-[inset_0_0_0_3px_#ffffff]" aria-hidden="true">
          SJ
          <span className={`absolute right-[5px] bottom-[8px] w-[18px] h-[18px] rounded-full border-[3px] border-athens-gray ${getDotColor(displayState)}`} />
        </div>
        <h1 className="mb-[6px] text-[22px]">Sarah Jenkins</h1>
        <p className="m-0 text-ghost-dark text-[16px]">Support Specialist II</p>
      </div>

      <div className="relative h-[44px] border border-iron rounded bg-white mb-[54px]">
        <select className="absolute inset-0 w-full h-full border-0 bg-transparent text-charade font-inherit text-[16px] appearance-none outline-none cursor-pointer pl-[35px] pr-[34px] z-10" value={displayState} onChange={handleStateChange} aria-label="Availability">
          <option value="Available">Available</option>
          <option value="UnAvailable">UnAvailable</option>
          <option value="Busy">Busy</option>
          <option value="Away">Away</option>
          <option value="In a call">In a call</option>
        </select>
        <div className="absolute inset-0 pointer-events-none flex items-center justify-between px-[14px]">
          <span className={`w-[11px] h-[11px] rounded-full flex-shrink-0 ${getDotColor(displayState)}`} />
          <ChevronRightIcon className="w-[18px] rotate-90 text-ghost-dark" />
        </div>
      </div>

      <div className="flex flex-col gap-[14px]">
        <button type="button" className="h-[44px] border border-iron rounded bg-white text-charade shadow-[0_1px_4px_rgba(15,23,42,0.14)] flex items-center gap-[12px] px-[18px] text-[16px] cursor-pointer">
          <UsersIcon className="text-[#98a1b1] w-[18px]" />
          <span>Manage Profile</span>
        </button>
        <button type="button" className="h-[44px] border border-iron rounded bg-white text-charade shadow-[0_1px_4px_rgba(15,23,42,0.14)] flex items-center gap-[12px] px-[18px] text-[16px] cursor-pointer" onClick={onLogout}>
          <LogOutIcon className="text-[#98a1b1] w-[18px]" />
          <span>Sign Out</span>
        </button>
      </div>
    </section>
  );
}

export default Settings;

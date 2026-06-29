import {
  BriefcaseIcon,
  CheckIcon,
  MicIcon,
  MicOffIcon,
  PauseIcon,
  PhoneIcon,
  PlayIcon,
  TransferIcon,
  UserPlusIcon,
  DeleteIcon,
} from './icons';

const dialKeys = [
  { digit: '1', letters: '' },
  { digit: '2', letters: 'ABC' },
  { digit: '3', letters: 'DEF' },
  { digit: '4', letters: 'GHI' },
  { digit: '5', letters: 'JKL' },
  { digit: '6', letters: 'MNO' },
  { digit: '7', letters: 'PQRS' },
  { digit: '8', letters: 'TUV' },
  { digit: '9', letters: 'WXYZ' },
  { digit: '*', letters: '' },
  { digit: '0', letters: '+' },
  { digit: '#', letters: '' },
];

function IdleDialer({ dialNumber, onDialChange, onDialClick, onBackspace, onCall }) {
  return (
    <section className="min-h-screen flex-1 bg-white flex flex-col pt-[28px] pb-[32px] px-[28px]">
      <div className="flex items-center justify-center mb-[34px] relative min-h-[48px]">
        <input
          type="text"
          className="border-0 outline-0 min-w-0 w-full text-center text-bunker font-inherit text-[28px] font-bold placeholder:text-[#898d96]"
          value={dialNumber}
          onChange={(event) => onDialChange(event.target.value)}
          placeholder="Enter number..."
          aria-label="Enter number"
        />
        {dialNumber && (
          <button type="button" className="absolute right-0 border-0 bg-transparent text-ghost-dark cursor-pointer flex items-center justify-center" onClick={onBackspace} aria-label="Backspace">
            <DeleteIcon className="w-8 h-8" />
          </button>
        )}
      </div>

      <div className="grid grid-cols-3 gap-y-[34px] gap-x-[28px] px-[18px]">
        {dialKeys.map((key) => (
          <button type="button" className="h-[60px] border-0 bg-transparent text-bunker flex flex-col items-center justify-center cursor-pointer" key={key.digit} onClick={() => onDialClick(key.digit)}>
            <strong className="text-[28px] leading-[28px]">{key.digit}</strong>
            <span className="min-h-[14px] text-ghost-dark text-[10px] tracking-[.18em] mt-[7px]">{key.letters}</span>
          </button>
        ))}
      </div>

      <div className="mt-auto flex justify-center items-end">
        <button type="button" className="w-[72px] h-[72px] border-0 rounded-full bg-alizarin-crimson text-white grid place-items-center shadow-[0_10px_24px_rgba(237,0,15,0.24)] cursor-pointer" onClick={onCall} aria-label="Call">
          <PhoneIcon className="w-[30px] h-[30px]" />
        </button>
      </div>
    </section>
  );
}

function IncomingCall({ currentCall, onAccept, onReject }) {
  return (
    <section className="min-h-screen flex-1 bg-white flex flex-col">
      <div className="flex-1 flex flex-col items-center justify-center py-[38px] px-[28px] text-center">
        <div className="w-[106px] h-[106px] rounded-full grid place-items-center mb-[28px] bg-[#fde0e1] text-alizarin-crimson">
          <UserPlusIcon className="w-[48px] h-[48px]" />
        </div>
        <h1 className="mb-3 text-[28px]">{currentCall?.customer_name || 'Incoming Caller'}</h1>
        <p className="mb-4 text-ghost-dark text-[18px]">{currentCall?.phone}</p>
        <span className="min-h-[30px] bg-danger-soft border-0 text-alizarin-crimson rounded-full inline-flex items-center gap-2 px-4 text-[16px]">Incoming Call...</span>
      </div>

      <div className="border-t border-iron py-[26px] px-[28px] bg-[#fbfcfd] flex flex-col gap-[14px]">
        <button type="button" className="w-full min-h-[52px] border-0 rounded bg-alizarin-crimson text-white text-[16px] font-bold inline-flex items-center justify-center gap-[10px] cursor-pointer shadow-[0_8px_18px_rgba(237,0,15,0.14)]" onClick={onAccept}>
          <PhoneIcon />
          <span>Answer Call</span>
        </button>
        <button type="button" className="w-full min-h-[44px] border border-iron rounded bg-white text-charade shadow-[0_1px_3px_rgba(15,23,42,0.14)] inline-flex items-center justify-center gap-[10px] px-[18px] text-[16px] cursor-pointer" onClick={onReject}>
          <MicOffIcon />
          <span>Decline</span>
        </button>
      </div>
    </section>
  );
}

function OutboundCalling({ currentCall, onEndCall }) {
  return (
    <section className="min-h-screen flex-1 bg-white flex flex-col">
      <div className="flex-1 flex flex-col items-center justify-center py-[38px] px-[28px] text-center">
        <div className="w-[106px] h-[106px] rounded-full grid place-items-center mb-[28px] bg-[#fde0e1] text-alizarin-crimson">
          <UserPlusIcon className="w-[48px] h-[48px]" />
        </div>
        <h1 className="mb-3 text-[28px]">{currentCall?.customer_name || 'Calling...'}</h1>
        <p className="mb-4 text-ghost-dark text-[18px]">{currentCall?.phone}</p>
        <span className="min-h-[30px] bg-danger-soft border-0 text-alizarin-crimson rounded-full inline-flex items-center gap-2 px-4 text-[16px]">Calling...</span>
      </div>

      <div className="border-t border-iron py-[26px] px-[28px] bg-[#fbfcfd] flex flex-col gap-[14px]">
        <button type="button" className="w-full min-h-[52px] border-0 rounded bg-alizarin-crimson text-white text-[16px] font-bold inline-flex items-center justify-center gap-[10px] cursor-pointer shadow-[0_8px_18px_rgba(237,0,15,0.14)]" onClick={onEndCall}>
          <MicOffIcon />
          <span>Hang Up</span>
        </button>
      </div>
    </section>
  );
}

function ConnectedCall({
  currentCall,
  callDuration,
  formatTime,
  isOnHold,
  onHold,
  onUnhold,
  onMute,
  onUnmute,
  onEndCall,
}) {
  return (
    <section className="min-h-screen flex-1 bg-white flex flex-col">
      <div className="flex-1 flex flex-col items-center justify-center py-[38px] px-[28px] text-center">
        <div className={`w-[106px] h-[106px] rounded-full grid place-items-center mb-[28px] ${isOnHold ? 'bg-[#fff8bf] text-tenn' : 'bg-[#d8fbe7] text-salem'}`}>
          <UserPlusIcon className="w-[48px] h-[48px]" />
        </div>
        <h1 className="mb-3 text-[28px]">{currentCall?.customer_name || 'Connected Call'}</h1>
        <p className="mb-4 text-ghost-dark text-[18px]">{currentCall?.phone}</p>
        <span className={`min-h-[38px] border border-iron rounded-full inline-flex items-center gap-2 px-4 text-[16px] ${isOnHold ? 'text-tenn bg-white' : 'text-charade bg-white'}`}>
          {isOnHold ? <PauseIcon className="w-[15px]" /> : <span className="w-2 h-2 rounded-full bg-[#58d68d]" />}
          {formatTime(callDuration)}
        </span>
        {isOnHold && <span className="mt-[10px] text-tenn text-[13px] font-bold tracking-[.12em] uppercase">On Hold</span>}
      </div>

      <div className="border-t border-iron py-[26px] px-[28px] bg-[#fbfcfd] flex flex-col gap-[14px]">
        <div className="grid grid-cols-4 gap-[10px]">
          <button type="button" className={`h-[72px] border border-iron rounded bg-white text-charade flex flex-col items-center justify-center gap-2 uppercase text-[11px] tracking-[.05em] cursor-pointer ${isOnHold ? 'border-[#ffc4c8] bg-danger-soft text-alizarin-crimson' : ''}`} onClick={isOnHold ? onUnmute : onMute}>
            {isOnHold ? <MicOffIcon className="w-[22px] h-[22px]" /> : <MicIcon className="w-[22px] h-[22px]" />}
            <span>{isOnHold ? 'Mute' : 'Mute'}</span>
          </button>
          <button type="button" className={`h-[72px] border border-iron rounded bg-white text-charade flex flex-col items-center justify-center gap-2 uppercase text-[11px] tracking-[.05em] cursor-pointer ${isOnHold ? 'border-[#ffe48a] bg-[#fff8d9] text-tenn' : ''}`} onClick={isOnHold ? onUnhold : onHold}>
            {isOnHold ? <PlayIcon className="w-[22px] h-[22px]" /> : <PauseIcon className="w-[22px] h-[22px]" />}
            <span>{isOnHold ? 'Resume' : 'Hold'}</span>
          </button>
          <button type="button" className="h-[72px] border border-iron rounded bg-white text-charade flex flex-col items-center justify-center gap-2 uppercase text-[11px] tracking-[.05em] cursor-pointer">
            <TransferIcon className="w-[22px] h-[22px]" />
            <span>Transfer</span>
          </button>
          <button type="button" className="h-[72px] border border-iron rounded bg-white text-charade flex flex-col items-center justify-center gap-2 uppercase text-[11px] tracking-[.05em] cursor-pointer">
            <UserPlusIcon className="w-[22px] h-[22px]" />
            <span>Conf</span>
          </button>
        </div>
        <button type="button" className="w-full min-h-[52px] border-0 rounded bg-alizarin-crimson text-white text-[16px] font-bold inline-flex items-center justify-center gap-[10px] cursor-pointer shadow-[0_8px_18px_rgba(237,0,15,0.14)]" onClick={onEndCall}>
          <MicOffIcon />
          <span>Hang Up</span>
        </button>
      </div>
    </section>
  );
}

function AfterCallWork({ onComplete }) {
  return (
    <section className="min-h-screen flex-1 flex flex-col bg-athens-gray">
      <header className="h-[88px] border-b border-iron bg-white py-[18px] px-[28px] flex justify-between items-start">
        <div>
          <h1 className="mb-1 text-[20px]">After Call Work</h1>
          <p className="m-0 text-ghost-dark text-[13px]">Wrap-up timer: <strong className="text-alizarin-crimson">01:08</strong></p>
        </div>
        <button type="button" className="w-[28px] h-[28px] rounded-full border-2 border-[#98a1b1] bg-white text-[#98a1b1] grid place-items-center cursor-pointer" aria-label="Complete after call work" onClick={onComplete}>
          <CheckIcon className="w-4" />
        </button>
      </header>

      <div className="py-[34px] px-[28px] flex flex-col gap-6">
        <label className="flex flex-col gap-2">
          <span className="text-charade text-[12px] font-bold tracking-[.08em] uppercase">Disposition</span>
          <select className="w-full border border-iron rounded bg-white text-shark font-inherit text-[16px] px-[13px] py-[11px]" defaultValue="Issue Resolved">
            <option>Issue Resolved</option>
            <option>Follow Up Required</option>
            <option>Escalated</option>
          </select>
        </label>
        <label className="flex flex-col gap-2">
          <span className="text-charade text-[12px] font-bold tracking-[.08em] uppercase">Notes</span>
          <textarea className="w-full border border-iron rounded bg-white text-shark font-inherit text-[16px] px-[13px] py-[11px] min-h-[138px] resize-y" placeholder="Enter interaction notes..." />
        </label>
        <button type="button" className="min-h-[44px] border border-iron rounded bg-white text-charade shadow-[0_1px_3px_rgba(15,23,42,0.14)] inline-flex items-center justify-center gap-[10px] px-[18px] text-[16px] cursor-pointer">
          <BriefcaseIcon />
          <span>Create CRM Case</span>
        </button>
      </div>

      <div className="border-t border-iron py-[26px] px-[28px] bg-[#fbfcfd] flex flex-col gap-[14px]">
        <button type="button" className="min-h-[52px] border-0 rounded bg-alizarin-crimson text-white text-[16px] font-bold inline-flex items-center justify-center gap-[10px] cursor-pointer shadow-[0_8px_18px_rgba(237,0,15,0.14)]" onClick={onComplete}>Complete & Ready</button>
      </div>
    </section>
  );
}

function DialPad(props) {
  const {
    callStatus,
    isOnHold,
    afterCallWork,
    onCompleteAfterCall,
  } = props;

  let content;

  if (afterCallWork) {
    content = <AfterCallWork onComplete={onCompleteAfterCall} />;
  } else if (callStatus === 'incoming') {
    content = <IncomingCall {...props} />;
  } else if (callStatus === 'connected') {
    content = <ConnectedCall {...props} isOnHold={isOnHold} />;
  } else if (callStatus === 'outbound_calling') {
    content = <OutboundCalling {...props} />;
  } else {
    content = <IdleDialer {...props} />;
  }

  return (
    <>
      {content}
    </>
  );
}

export default DialPad;

import {
  ClockIcon,
  PhoneIcon,
  TransferIcon,
  UsersIcon,
} from './icons';

const timelineItems = [
  { id: 1, tone: 'blue', icon: PhoneIcon, title: 'Call Started', detail: 'Inbound from +1 (555) 019-2834', time: '10:02 AM' },
  { id: 2, tone: 'gray', icon: ClockIcon, title: 'IVR Menu', detail: 'Selected Support > Billing', time: '10:02 AM' },
  { id: 3, tone: 'yellow', icon: ClockIcon, title: 'Queue', detail: 'Billing Queue (3m wait)', time: '10:05 AM' },
  { id: 4, tone: 'green', icon: UsersIcon, title: 'Agent Connected', detail: 'Sarah Jenkins', time: '10:08 AM' },
  { id: 5, tone: 'purple', icon: TransferIcon, title: 'Warm Transfer', detail: 'To Technical Support', time: '10:14 AM' },
  { id: 6, tone: 'red', icon: PhoneIcon, title: 'Call Ended', detail: 'Duration: 20m 14s', time: '10:22 AM' },
];

const toneClasses = {
  blue: 'text-[#2f80ff] bg-[#eaf2ff]',
  gray: 'text-[#687386] bg-[#f5f6f8]',
  yellow: 'text-[#d98700] bg-[#fff5bc]',
  green: 'text-salem bg-[#d8fbe7]',
  purple: 'text-[#b33dff] bg-[#f5ddff]',
  red: 'text-alizarin-crimson bg-[#ffe2e5]',
};

function Timeline() {
  return (
    <section className="min-h-screen flex-1 bg-white">
      <header className="h-[74px] px-[20px] border-b border-iron flex items-center justify-between">
        <h1 className="m-0 text-[24px]">Interaction Timeline</h1>
        <span className="border border-iron rounded-[4px] px-[10px] py-[6px] text-[13px]">ID: #4092-B</span>
      </header>

      <div className="py-[26px] pr-[24px] pl-[30px] relative before:content-[''] before:absolute before:top-[34px] before:bottom-[44px] before:left-[47px] before:w-[2px] before:bg-[#eef0f4]">
        {timelineItems.map((item) => {
          const Icon = item.icon;

          return (
            <article className="grid grid-cols-[48px_1fr] gap-[6px] relative mb-[26px]" key={item.id}>
              <div className={`w-[34px] h-[34px] rounded-full shadow-[0_1px_5px_rgba(15,23,42,0.16)] grid place-items-center justify-self-start z-10 ${toneClasses[item.tone]}`}>
                <Icon className="w-[17px] h-[17px]" />
              </div>
              <div className="min-h-[70px] bg-white border border-iron rounded-[4px] shadow-[0_1px_4px_rgba(15,23,42,0.13)] py-[16px] px-[14px]">
                <div className="flex items-baseline justify-between gap-[8px]">
                  <h2 className="m-0 text-[16px]">{item.title}</h2>
                  <time className="text-ghost-dark text-[12px]">{item.time}</time>
                </div>
                <p className="mt-[8px] mb-0 text-ghost-dark text-[13px]">{item.detail}</p>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}

export default Timeline;

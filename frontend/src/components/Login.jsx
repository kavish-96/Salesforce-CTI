import { BriefcaseIcon } from './icons';

function StatusLine({ registrationStatus }) {
  const labelMap = {
    unregistered: 'Unregistered',
    connecting: 'Registering...',
    registration_failed: 'Registration Failed',
    connected: 'Connected (Registering...)',
    disconnected: 'Disconnected',
    registered: 'Registered',
  };

  const isFailed = registrationStatus === 'registration_failed';

  return (
    <div className={`self-center mb-[18px] text-[12px] ${isFailed ? 'text-alizarin-crimson' : 'text-ghost-dark'}`}>
      {labelMap[registrationStatus] || registrationStatus}
    </div>
  );
}

function Login({
  sipUsername,
  sipPassword,
  registrationStatus,
  onUsernameChange,
  onPasswordChange,
  onRegister,
}) {
  const isBusy = registrationStatus === 'connecting' || registrationStatus === 'connected';

  return (
    <section className="relative flex flex-col bg-white h-full">
      <div className="h-1 bg-alizarin-crimson" />
      <div className="pt-[152px] px-[36px] flex flex-col">
        <div className="w-[52px] h-[52px] rounded-md border border-iron grid place-items-center mx-auto mb-[26px] text-alizarin-crimson">
          <BriefcaseIcon />
        </div>
        <h1 className="mb-2 text-center text-[24px]">Welcome back</h1>
        <p className="mb-8 text-center text-ghost-dark text-[16px]">Sign in to your enterprise contact center</p>

        <StatusLine registrationStatus={registrationStatus} />

        <label className="flex flex-col gap-2 mb-[18px]">
          <span className="text-charade text-[12px] font-bold tracking-[.08em] uppercase flex justify-between">Email</span>
          <input
            type="text"
            className="h-[44px] border border-iron rounded-[4px] px-[14px] text-[16px]"
            value={sipUsername}
            onChange={(event) => onUsernameChange(event.target.value)}
            disabled={isBusy}
            placeholder="agent@company.com"
          />
        </label>

        <label className="flex flex-col gap-2 mb-[18px]">
          <span className="text-charade text-[12px] font-bold tracking-[.08em] uppercase flex justify-between">
            Password
            <button type="button" className="border-0 bg-transparent text-alizarin-crimson normal-case tracking-normal cursor-pointer">Forgot?</button>
          </span>
          <input
            type="password"
            className="h-[44px] border border-iron rounded-[4px] px-[14px] text-[16px]"
            value={sipPassword}
            onChange={(event) => onPasswordChange(event.target.value)}
            disabled={isBusy}
            placeholder="Password"
          />
        </label>

        <label className="flex items-center gap-[10px] my-2 mb-[34px] text-ghost-dark text-[16px]">
          <input type="checkbox" className="w-[18px] h-[18px] accent-charade" />
          <span>Remember me</span>
        </label>

        <button type="button" className="min-h-[52px] border-0 rounded-[4px] bg-alizarin-crimson text-white text-[16px] font-bold inline-flex items-center justify-center gap-[10px] cursor-pointer shadow-[0_8px_18px_rgba(237,0,15,0.14)] disabled:opacity-55 disabled:cursor-not-allowed" onClick={onRegister} disabled={isBusy}>
          Sign In
        </button>
      </div>
      <div className="mt-auto pb-[26px] text-center text-[#98a1b1] text-[13px]">Enterprise Softphone v2.4.1</div>
    </section>
  );
}

export default Login;

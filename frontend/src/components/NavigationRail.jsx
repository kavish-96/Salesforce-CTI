import { useNavigate } from 'react-router-dom';
import {
  BriefcaseIcon,
  ClockIcon,
  ListIcon,
  PhoneIcon,
  SettingsIcon,
  UsersIcon,
} from './icons';

const navItems = [
  { id: 'dialpad', label: 'Dial Pad', icon: PhoneIcon },
  { id: 'contacts', label: 'Contacts', icon: UsersIcon },
  { id: 'timeline', label: 'Timeline', icon: ClockIcon },
  { id: 'cases', label: 'Cases', icon: BriefcaseIcon },
  { id: 'history', label: 'History', icon: ListIcon },
  { id: 'settings', label: 'Settings', icon: SettingsIcon },
];

function NavigationRail({ activeTab }) {
  const navigate = useNavigate();
  return (
    <aside className="w-[60px] min-w-[60px] bg-athens-gray border-l border-iron flex flex-col items-center py-5 gap-[28px]" aria-label="CTI sections">
      {navItems.map((item) => {
        const Icon = item.icon;
        const isActive = activeTab === item.id;

        return (
          <button
            key={item.id}
            type="button"
            className={`w-[44px] h-[42px] border-0 rounded bg-transparent grid place-items-center cursor-pointer relative hover:text-alizarin-crimson hover:bg-danger-soft ${
              isActive 
                ? 'text-alizarin-crimson bg-danger-soft before:content-[""] before:absolute before:-left-[11px] before:w-1 before:h-[30px] before:bg-alizarin-crimson before:rounded-r' 
                : 'text-ghost-dark'
            }`}
            onClick={() => navigate(`/${item.id}`)}
            title={item.label}
            aria-label={item.label}
            aria-pressed={isActive}
          >
            <Icon />
          </button>
        );
      })}
    </aside>
  );
}

export default NavigationRail;

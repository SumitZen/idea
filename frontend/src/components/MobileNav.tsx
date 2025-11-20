import type { NavItem } from '../types';

type MobileNavProps = {
  open: boolean;
  navItems: NavItem[];
  onNavigate: (target: string) => void;
  onClose: () => void;
};

const MobileNav = ({ open, navItems, onNavigate, onClose }: MobileNavProps) => (
  <>
    <div
      className={`fixed inset-0 z-30 bg-black/50 md:hidden ${open ? '' : 'hidden'}`}
      role="presentation"
      onClick={onClose}
    />
    <aside
      className={`fixed left-0 top-0 z-40 flex h-full w-72 flex-col gap-6 border-r border-slate-200 bg-white p-6 shadow-xl transition-transform duration-300 dark:border-slate-800 dark:bg-background-dark md:hidden ${
        open ? 'translate-x-0' : '-translate-x-full'
      }`}
    >
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <span className="material-symbols-outlined text-primary text-3xl">school</span>
          <h2 className="text-lg font-bold leading-tight tracking-[-0.015em] text-content-light dark:text-content-dark">Clarity</h2>
        </div>
        <button
          type="button"
          className="flex h-10 w-10 items-center justify-center rounded-full text-content-light/80 dark:text-content-dark/80"
          aria-label="Close navigation menu"
          onClick={onClose}
        >
          <span className="material-symbols-outlined text-2xl">close</span>
        </button>
      </div>
      <nav className="flex flex-col gap-4 text-base font-medium text-content-light dark:text-content-dark">
        {navItems.map((item) => (
          <button
            key={item.target}
            type="button"
            className="text-left hover:text-primary"
            onClick={() => {
              onNavigate(item.target);
              onClose();
            }}
          >
            {item.label}
          </button>
        ))}
      </nav>
      <div className="mt-auto text-xs text-content-light/70 dark:text-content-dark/70">
        <p>© 2024 Clarity Education</p>
      </div>
    </aside>
  </>
);

export default MobileNav;


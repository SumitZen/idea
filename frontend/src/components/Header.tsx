import type { NavItem } from '../types';

type HeaderProps = {
  navItems: NavItem[];
  onNavigate: (target: string) => void;
  onOpenMobileNav: () => void;
};

const Header = ({ navItems, onNavigate, onOpenMobileNav }: HeaderProps) => (
  <header className="sticky top-0 z-20 w-full bg-background-light/80 dark:bg-background-dark/80 backdrop-blur-sm">
    <div className="mx-auto flex w-full max-w-6xl items-center p-4">
      <div className="flex items-center gap-2">
        <span className="material-symbols-outlined text-primary text-3xl">school</span>
        <h2 className="text-lg font-bold leading-tight tracking-[-0.015em]">Clarity</h2>
      </div>
      <nav className="ml-auto hidden gap-6 text-sm font-medium text-content-light/80 dark:text-content-dark/80 md:flex" aria-label="Primary navigation">
        {navItems.map((item) => (
          <a
            key={item.target}
            className="hover:text-primary cursor-pointer"
            onClick={(event) => {
              event.preventDefault();
              onNavigate(item.target);
            }}
            href={item.target}
          >
            {item.label}
          </a>
        ))}
      </nav>
      <button
        type="button"
        className="ml-4 flex h-12 w-12 items-center justify-center rounded-full md:hidden"
        aria-label="Open navigation menu"
        onClick={onOpenMobileNav}
      >
        <span className="material-symbols-outlined text-2xl">menu</span>
      </button>
    </div>
  </header>
);

export default Header;


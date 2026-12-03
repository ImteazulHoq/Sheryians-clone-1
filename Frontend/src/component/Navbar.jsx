import { useState } from 'react';
import { Link } from 'react-router-dom';

const links = [
  { to: '/', label: 'Home' },
  { to: '/courses', label: 'Courses' },
  { to: '/cohort', label: 'Cohort 2.0' },
  { to: '/callback', label: 'Request Callback' },
  { to: '/signin', label: 'Sign In' },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="relative z-10 border-b border-neutral-800 bg-neutral-950">
      <nav aria-label="Main navigation" className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4 px-5 py-5 sm:px-8">
        <Link to="/" onClick={() => setIsOpen(false)} className="text-lg font-semibold leading-tight text-neutral-100">
          Sheryians <span className="block text-sm font-normal text-neutral-400">coding school</span>
        </Link>
        <button type="button" className="rounded border border-neutral-700 px-4 py-2 text-sm text-neutral-100 md:hidden" aria-expanded={isOpen} aria-controls="main-menu" onClick={() => setIsOpen(!isOpen)}>
          {isOpen ? 'Close menu' : 'Menu'}
        </button>
        <div id="main-menu" className={`${isOpen ? 'flex' : 'hidden'} w-full flex-col gap-2 md:flex md:w-auto md:flex-row md:items-center md:gap-8`}>
          {links.map(({ to, label }) => (
            <Link key={to} to={to} onClick={() => setIsOpen(false)} className={to === '/signin' ? 'rounded bg-emerald-400 px-5 py-2 text-sm font-semibold text-neutral-950' : 'rounded px-1 py-2 text-sm text-neutral-100 hover:text-emerald-400'}>
              {label}
            </Link>
          ))}
        </div>
      </nav>
    </header>
  );
}

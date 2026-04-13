import { NavLink } from 'react-router-dom';
import logoImage from '../../assets/logo.png';
import { useState } from 'react';
import { Menu, X } from 'lucide-react';

const GithubIcon = () => (
  <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor">
    <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" />
  </svg>
);

const navLinks = [
  { to: '/', label: 'Home' },
  { to: '/apps', label: 'Apps' },
  { to: '/install-apps', label: 'Installation' },
  { to: '/dashboard', label: 'Dashboard' },
  { to: '/errorPage', label: 'Error Page' },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="w-full sticky top-0 z-50 bg-white/80 backdrop-blur-md shadow-sm">
      <div className="max-w-330 mx-auto px-6 h-16 flex items-center justify-between">
        
        {/* Logo */}
        <NavLink to="/" className="flex items-center gap-2 no-underline shrink-0">
          <img src={logoImage} alt="Hero.io logo" className="h-8 w-auto object-contain" />
          <span className="text-violet-600 font-bold text-lg">HERO.IO</span>
        </NavLink>

   
             {/* Nav links */}
        <div className="hidden md:flex items-center gap-7">
          {navLinks.map(({ to, label }) => (
              <NavLink
               key={to}
               to={to}
               end={to === '/'}
               className={({ isActive }) =>
                 isActive
                   ? 'text-md font-bold text-violet-700 relative pb-0.5 underline-active no-underline'
                   : 'text-md font-semibold text-gray-500 hover:text-gray-900 no-underline transition-colors'
               }
             >
               {label}
             </NavLink>
           ))}
         </div>

        {/* Action Button */}
        <div className="hidden md:block">
          <a
            href="https://github.com"
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 text-white text-sm font-medium px-4 py-2 rounded-lg no-underline transition-opacity hover:opacity-90"
            style={{ background: 'linear-gradient(135deg, #7c3aed, #4f46e5)' }}
          >
            <GithubIcon />
            Contribute
          </a>
        </div>

        {/* Mobile Toggle */}
        <button onClick={() => setIsOpen(!isOpen)} className="md:hidden p-2 text-gray-600">
          {isOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden bg-white border-t border-gray-100 px-6 py-4 flex flex-col gap-2">
          {navLinks.map(({ to, label }) => (
            <NavLink
              key={to}
              to={to}
              onClick={() => setIsOpen(false)}
              className={({ isActive }) =>
                `text-lg font-semibold no-underline py-2 ${isActive ? 'text-violet-600' : 'text-gray-600'}`
              }
            >
              {label}
            </NavLink>
          ))}
          <a
            href="https://github.com"
            target="_blank"
            rel="noreferrer"
            className="mt-4 flex items-center justify-center gap-2 text-white text-[14px] font-medium py-2.5 rounded-lg no-underline transition-opacity hover:opacity-90"
            style={{ background: 'linear-gradient(135deg, #7c3aed, #4f46e5)' }}
            onClick={() => setIsOpen(false)}
          >
            <GithubIcon />
            Contribute on GitHub
          </a>
        </div>
      )}
    </nav>
  );
}
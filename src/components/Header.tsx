import { useState } from 'react';
import { Menu, X, ArrowUpRight } from 'lucide-react';
import { Link, useLocation, useNavigate } from 'react-router-dom';

interface HeaderProps {
  onOpenBooking: () => void;
}

const Header = ({ onOpenBooking }: HeaderProps) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  const navLinks = [
    { label: 'PORTFOLIO', path: '/portfolio' },
    { label: 'EXPERIENCE', path: '/experience' },
    { label: 'GEAR KIT', path: '/gear' },
    { label: 'BTS & SOCIALS', path: '/socials' },
  ];

  const handleAboutClick = () => {
    setIsMenuOpen(false);
    if (location.pathname !== '/') {
      navigate('/');
      setTimeout(() => {
        document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' });
      }, 100);
    } else {
      document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-black border-b border-zinc-900 uppercase font-sans tracking-widest text-xs">
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
        {/* Brand Logo */}
        <Link
          to="/"
          onClick={() => setIsMenuOpen(false)}
          className="flex items-center gap-3.5 group shrink-0"
        >
          <div className="w-8 h-8 rounded bg-white p-0.5 overflow-hidden flex items-center justify-center">
            <img
              src="/tony_white.png"
              alt="Tonyshotit Logo"
              loading="lazy"
              className="w-full h-full object-cover filter brightness-0"
            />
          </div>
          <div className="flex flex-col text-left">
            <span className="text-base font-black text-white tracking-[0.2em] leading-none">
              TONYSHOTIT
            </span>
            <span className="text-[9px] font-mono text-zinc-500 tracking-widest mt-1">
              STUDIOS
            </span>
          </div>
        </Link>

        {/* Desktop Nav Links */}
        <nav className="hidden md:flex items-center gap-7 pl-8 border-l border-zinc-800">
          <button
            type="button"
            onClick={handleAboutClick}
            className="font-semibold text-[11px] tracking-[0.2em] text-zinc-400 hover:text-white transition-colors duration-200 py-1 cursor-pointer uppercase"
          >
            ABOUT
          </button>

          {navLinks.map((link) => {
            const isActive = location.pathname === link.path;
            return (
              <Link
                key={link.path}
                to={link.path}
                className={`font-semibold text-[11px] tracking-[0.2em] transition-colors duration-200 relative py-1 ${
                  isActive ? 'text-white' : 'text-zinc-400 hover:text-white'
                }`}
              >
                {link.label}
                {isActive && (
                  <span className="absolute -bottom-1 left-0 right-0 h-[2px] bg-sky-500" />
                )}
              </Link>
            );
          })}
        </nav>

        {/* Right Action CTA Button (Desktop) */}
        <div className="hidden md:flex items-center gap-4">
          <button
            type="button"
            onClick={onOpenBooking}
            className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded bg-white hover:bg-sky-500 text-black font-bold text-[10px] tracking-widest transition-colors duration-200 cursor-pointer"
          >
            <span>BOOK PRODUCTION</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </button>
        </div>

        {/* Mobile Menu Button */}
        <div className="md:hidden">
          <button
            type="button"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="p-2 text-zinc-300 hover:text-white focus:outline-none"
            aria-label="Toggle navigation menu"
          >
            {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {isMenuOpen && (
        <div className="md:hidden bg-[#0A0A0A] border-t border-zinc-900 px-6 py-6 space-y-2">
          <button
            type="button"
            onClick={handleAboutClick}
            className="block w-full text-left text-xs font-semibold tracking-[0.25em] text-zinc-300 hover:text-white py-3 border-b border-zinc-900 uppercase"
          >
            ABOUT
          </button>
          {navLinks.map((link) => (
            <Link
              key={link.path}
              to={link.path}
              onClick={() => setIsMenuOpen(false)}
              className="block w-full text-left text-xs font-semibold tracking-[0.25em] text-zinc-300 hover:text-white py-3 border-b border-zinc-900"
            >
              {link.label}
            </Link>
          ))}
          <div className="pt-4">
            <button
              type="button"
              onClick={() => {
                setIsMenuOpen(false);
                onOpenBooking();
              }}
              className="w-full inline-flex items-center justify-center gap-2 py-3.5 rounded bg-white text-black font-bold text-xs tracking-widest uppercase cursor-pointer"
            >
              <span>INQUIRE / BOOK PRODUCTION</span>
              <ArrowUpRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}
    </header>
  );
};

export default Header;
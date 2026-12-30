import { Link } from 'react-router-dom';
import { ArrowUp, ArrowUpRight, Mail, MessageSquare } from 'lucide-react';

const Footer = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const navLinks = [
    { label: 'Portfolio', path: '/portfolio' },
    { label: 'Experience', path: '/experience' },
    { label: 'Gear Kit', path: '/gear' },
    { label: 'BTS & Socials', path: '/socials' },
  ];

  const socialLinks = [
    {
      name: 'YouTube',
      handle: '@tony_shotit',
      url: 'https://youtube.com/@tony_shotit?si=BDPpqC8dbZIHAARQ',
    },
    {
      name: 'Instagram',
      handle: '@_tonyshotit',
      url: 'https://www.instagram.com/_tonyshotit?igsh=MXY0cm9sZzM1eWs5bg%3D%3D&utm_source=qr',
    },
    {
      name: 'TikTok',
      handle: '@_tonyshotit',
      url: 'https://www.tiktok.com/@_tonyshotit?_r=1&_t=ZS-93ZWYqnhTzY',
    },
  ];

  return (
    <footer className="bg-black text-white border-t border-zinc-900">
      <div className="max-w-7xl mx-auto px-6 pt-16 pb-10">
        {/* Top Direct Inquiry Band */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 pb-14 border-b border-zinc-900">
          <div className="max-w-2xl">
            <p className="font-mono text-[11px] font-bold tracking-[0.2em] uppercase text-sky-400 mb-3">
              INQUIRIES &amp; BOOKINGS
            </p>
            <h3 className="text-3xl sm:text-4xl md:text-5xl font-black tracking-tight text-white leading-[1.08] mb-3">
              Have a production coming up?
            </h3>
            <p className="text-zinc-400 text-sm sm:text-base leading-relaxed">
              Available for multi-camera live broadcasts, commercial shoots, and technical directing across Lagos and beyond.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 shrink-0">
            <a
              href="mailto:anthony@tonyshotit.com"
              className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded bg-white hover:bg-sky-400 text-black font-bold text-xs tracking-widest uppercase transition-colors duration-200"
            >
              <Mail className="w-4 h-4" />
              <span>anthony@tonyshotit.com</span>
            </a>
            <a
              href="https://wa.me/2348082186448?text=Hi%20Anthony%2C%20I%27d%20like%20to%20inquire%20about%20a%20production."
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded bg-zinc-950 hover:bg-zinc-900 border border-zinc-800 hover:border-zinc-600 text-white font-bold text-xs tracking-widest uppercase transition-colors duration-200"
            >
              <MessageSquare className="w-4 h-4 text-sky-400" />
              <span>WhatsApp</span>
            </a>
          </div>
        </div>

        {/* Middle 3-Column Studio Directory */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 py-12 border-b border-zinc-900">
          {/* Col 1: Brand Identity */}
          <div className="md:col-span-5 space-y-4">
            <Link to="/" className="inline-flex items-center gap-3 group">
              <div className="w-8 h-8 rounded bg-white p-0.5 overflow-hidden flex items-center justify-center">
                <img
                  src="/tony_white.png"
                  alt="Tonyshotit Logo"
                  loading="lazy"
                  className="w-full h-full object-cover filter brightness-0"
                />
              </div>
              <div className="flex flex-col text-left">
                <span className="text-sm font-black text-white tracking-[0.2em] leading-none">
                  TONYSHOTIT
                </span>
                <span className="text-[9px] font-mono text-zinc-500 tracking-widest mt-1">
                  STUDIOS
                </span>
              </div>
            </Link>
            <p className="text-zinc-400 text-sm leading-relaxed max-w-sm">
              Multi-camera live broadcast engineering and commercial digital cinema studio based in Lagos, Nigeria.
            </p>
            <p className="font-mono text-[11px] text-zinc-500">
              RC/BN: <span className="text-zinc-300">9926513</span> &nbsp;•&nbsp; TIN:{' '}
              <span className="text-zinc-300">2622415188316</span>
            </p>
          </div>

          {/* Col 2: Navigation */}
          <div className="md:col-span-3">
            <p className="font-mono text-[10px] font-bold tracking-[0.2em] uppercase text-zinc-500 mb-4">
              NAVIGATION
            </p>
            <ul className="space-y-2.5">
              {navLinks.map((item) => (
                <li key={item.path}>
                  <Link
                    to={item.path}
                    className="text-sm font-medium text-zinc-400 hover:text-white transition-colors"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 3: Minimal Social Links */}
          <div className="md:col-span-4">
            <p className="font-mono text-[10px] font-bold tracking-[0.2em] uppercase text-zinc-500 mb-4">
              SOCIALS
            </p>
            <div className="divide-y divide-zinc-900 border-y border-zinc-900">
              {socialLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center justify-between py-3 text-sm transition-colors"
                >
                  <div className="flex items-center gap-3">
                    <span className="font-bold text-zinc-200 group-hover:text-sky-400 transition-colors">
                      {link.name}
                    </span>
                    <span className="font-mono text-xs text-zinc-500">{link.handle}</span>
                  </div>
                  <ArrowUpRight className="w-4 h-4 text-zinc-600 group-hover:text-white transition-colors" />
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom Legal & Back to Top Bar */}
        <div className="pt-8 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
          <p className="font-mono text-[11px] text-zinc-500">
            © {new Date().getFullYear()} TONYSHOTIT STUDIOS &nbsp;•&nbsp; LAGOS, NIGERIA
          </p>

          <button
            type="button"
            onClick={scrollToTop}
            className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-zinc-400 hover:text-white transition-colors cursor-pointer"
          >
            <span>Back to top</span>
            <ArrowUp className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
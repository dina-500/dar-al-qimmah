import { useEffect, useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import logo from '../assets/chat_media_5e81f8d313dfc323.png';
import {
  Sun,
  Moon,
  Menu,
  X,
  Phone,
  House,
  Info,
  Hotel,
  BusFront,
  Clock3,
} from 'lucide-react';

import ScheduleModal from './ScheduleModal';
import './Navbar.css';

const CONTACT_INFO = {
  displayPhone: '0541291120',
  rawPhone: '966541291120',
};

const NAV_LINKS = [
  { id: 'home', label: 'الرئيسية', to: '/', icon: House, type: 'page' },
  { id: 'about', label: 'من نحن', to: '/about', icon: Info, type: 'page' },
  { id: 'packages', label: 'باقات العمرة', to: '/packages', icon: Hotel, type: 'page' },
  { id: 'hotels', label: 'الفنادق', to: '/hotels', icon: Hotel, type: 'page' },
  { id: 'buses', label: 'الباصات', to: '/buses', icon: BusFront, type: 'page' },
  { id: 'schedule', label: 'المواعيد', icon: Clock3, type: 'modal' },
];

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scheduleOpen, setScheduleOpen] = useState(false);

  const [darkMode, setDarkMode] = useState(() => {
    return localStorage.getItem('theme') === 'dark';
  });

  useEffect(() => {
    document.documentElement.classList.toggle('dark', darkMode);
    localStorage.setItem('theme', darkMode ? 'dark' : 'light');
  }, [darkMode]);

  const closeMenu = () => setMenuOpen(false);

  return (
    <header className="navbar" dir="rtl">
      <div className="navbar__container">
        <Link to="/" className="navbar__brand" onClick={closeMenu}>
          <img src={logo} alt="شعار دار القمة" className="navbar__logo" />

          <div className="navbar__brand-text">
            <span className="navbar__title">دار القمة</span>
            <span className="navbar__subtitle">
              لتنظيم رحلات العمرة من الرياض
            </span>
          </div>
        </Link>

        <nav
          className={`navbar__nav ${
            menuOpen ? 'navbar__nav--open' : ''
          }`}
        >
          {NAV_LINKS.map((link) => {
            const Icon = link.icon;

            if (link.type === 'modal') {
              return (
                <button
                  key={link.id}
                  type="button"
                  className="navbar__link"
                  onClick={() => {
                    closeMenu();
                    setScheduleOpen(true);
                  }}
                >
                  <Icon size={18} strokeWidth={1.8} />
                  <span>{link.label}</span>
                </button>
              );
            }

            return (
              <NavLink
                key={link.id}
                to={link.to}
                end={link.to === '/'}
                className={({ isActive }) =>
                  `navbar__link ${isActive ? 'navbar__link--active' : ''}`
                }
                onClick={closeMenu}
              >
                <Icon size={18} strokeWidth={1.8} />
                <span>{link.label}</span>
              </NavLink>
            );
          })}

          <a
            href={`tel:+${CONTACT_INFO.rawPhone}`}
            className="navbar__link"
            onClick={closeMenu}
          >
            <Phone size={18} strokeWidth={1.8} />
            <span>اتصل الآن</span>
          </a>

          <Link to="/booking" className="navbar__book-btn" onClick={closeMenu}>
            احجز الآن
          </Link>
        </nav>

        <div className="navbar__actions">
          <button
            type="button"
            className="theme-toggle"
            onClick={() => setDarkMode((prev) => !prev)}
            aria-label={darkMode ? 'الوضع الفاتح' : 'الوضع الداكن'}
            title={darkMode ? 'Light Mode' : 'Dark Mode'}
          >
            <span className="theme-toggle__icons" aria-hidden="true">
              <Sun size={15} />
              <Moon size={15} />
            </span>
            <span
              className={`theme-toggle__thumb ${darkMode ? 'theme-toggle__thumb--dark' : ''}`}
            >
              {darkMode ? <Moon size={14} /> : <Sun size={14} />}
            </span>
          </button>

          <a
            href={`tel:+${CONTACT_INFO.rawPhone}`}
            className="navbar__phone-btn"
            aria-label="اتصل الآن"
          >
            <Phone size={17} />
            <span dir="ltr">{CONTACT_INFO.displayPhone}</span>
          </a>

          <button
            type="button"
            className="navbar__toggle"
            aria-label={menuOpen ? 'إغلاق القائمة' : 'فتح القائمة'}
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((prev) => !prev)}
          >
            {menuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      <ScheduleModal
        open={scheduleOpen}
        onClose={() => setScheduleOpen(false)}
      />
    </header>
  );
}

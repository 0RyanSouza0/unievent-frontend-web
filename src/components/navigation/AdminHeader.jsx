import { ArrowLeft, Award, CalendarDays, Headphones, Home, LogOut, Moon, Sun, UsersRound } from 'lucide-react';
import { Link, NavLink } from 'react-router-dom';
import logoAdmin from '../../assets/images/logo3.png';
import { useLanguage } from '../../hooks/useLanguage.js';
import { useTheme } from '../../hooks/useTheme.js';

const adminLinks = [
  { to: '/home', labelKey: 'navHome', icon: Home },
  { to: '/eventos', labelKey: 'navEvents', icon: CalendarDays },
  { to: '/responsaveis', labelKey: 'navPeople', icon: UsersRound },
  { to: '/certificados', labelKey: 'navCertificates', icon: Award },
  { to: '/suporte', labelKey: 'navSupport', icon: Headphones },
];

export function AdminHeader({ title, backTo = '/home', greeting, actions }) {
  const { language, setLanguage, t } = useLanguage();
  const { isLight, setTheme } = useTheme();

  return (
    <header className="admin-header">
      <div className="admin-brand">
        <img src={logoAdmin} alt="UniEvent" />
        <p>{greeting || title}</p>
      </div>

      <nav className="admin-nav" aria-label={t('navigationAdmin')}>
        {adminLinks.map(({ to, labelKey, icon: Icon }) => (
          <NavLink key={to} to={to} className={({ isActive }) => (isActive ? 'active' : '')}>
            <Icon size={17} />
            <span>{t(labelKey)}</span>
          </NavLink>
        ))}
      </nav>

      <div className="admin-header-actions">
        {actions}
        <button
          className="admin-language-toggle"
          type="button"
          onClick={() => setLanguage(language === 'en' ? 'pt' : 'en')}
          aria-label={t('language')}
          title={t('language')}
        >
          {language === 'en' ? 'PT' : 'EN'}
        </button>
        <button
          className="admin-theme-toggle"
          type="button"
          onClick={() => setTheme(isLight ? 'dark' : 'light')}
          aria-label={isLight ? t('activateDark') : t('activateLight')}
          title={isLight ? t('themeDark') : t('themeLight')}
        >
          {isLight ? <Moon size={18} /> : <Sun size={18} />}
        </button>
        {backTo ? (
          <Link className="back-link" to={backTo}>
            <ArrowLeft size={18} />
            <span>{t('back')}</span>
          </Link>
        ) : (
          <Link className="back-link" to="/login">
            <LogOut size={18} />
            <span>{t('logout')}</span>
          </Link>
        )}
      </div>
    </header>
  );
}

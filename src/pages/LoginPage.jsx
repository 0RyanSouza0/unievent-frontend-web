import { ArrowLeft, CalendarCheck, CheckCircle2, Lock, Mail, Moon, Sun, User } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import { useEffect, useState } from 'react';
import logo from '../assets/images/unieventAdminLogo.svg';
import { useLanguage } from '../hooks/useLanguage.js';
import { useTheme } from '../hooks/useTheme.js';

export function LoginPage({ initialMode = 'signin' }) {
  const isInitialSignUp = initialMode === 'signup';
  const [isSignUp, setIsSignUp] = useState(isInitialSignUp);
  const { language, setLanguage, t } = useLanguage();
  const { isLight, setTheme } = useTheme();
  const navigate = useNavigate();

  useEffect(() => {
    setIsSignUp(isInitialSignUp);
  }, [isInitialSignUp]);

  function submit(event) {
    event.preventDefault();
    navigate('/home');
  }

  function toggleTheme() {
    setTheme(isLight ? 'dark' : 'light');
  }

  return (
    <main className={`auth-page ${isSignUp ? 'auth-sign-up' : 'auth-sign-in'}`}>
      <nav className="auth-topbar">
        <Link className="auth-back-link" to="/" aria-label={t('authBack')}>
          <ArrowLeft size={19} />
        </Link>

        <Link className="auth-brand" to="/">
          <img src={logo} alt="UniEvent Admin" />
          <span>{t('authAdmin')}</span>
        </Link>

        <div className="auth-topbar-actions">
          <button
            className="auth-language-toggle"
            type="button"
            onClick={() => setLanguage(language === 'en' ? 'pt' : 'en')}
            aria-label={t('language')}
            title={t('language')}
          >
            {language === 'en' ? 'PT' : 'EN'}
          </button>
          <button
            className="auth-theme-toggle"
            type="button"
            onClick={toggleTheme}
            aria-label={isLight ? t('activateDark') : t('activateLight')}
            title={isLight ? t('themeDark') : t('themeLight')}
          >
            {isLight ? <Moon size={19} /> : <Sun size={19} />}
          </button>
        </div>
      </nav>

      <section className="auth-shell">
        <aside className="auth-intro">
          <span className="auth-eyebrow">UniEvent Admin</span>
          <h1>{isSignUp ? t('authIntroSignUp') : t('authIntroSignIn')}</h1>
          <p>{t('authCopy')}</p>

          <div className="auth-benefits">
            <span><CheckCircle2 size={18} />{t('authBenefit1')}</span>
            <span><CheckCircle2 size={18} />{t('authBenefit2')}</span>
            <span><CheckCircle2 size={18} />{t('authBenefit3')}</span>
          </div>
        </aside>

        <section className="auth-card">
          <div className="auth-card-header">
            <div className="auth-card-icon">
              <CalendarCheck size={24} />
            </div>
            <div>
              <span>{isSignUp ? t('signup') : t('signin')}</span>
              <h2>{isSignUp ? t('createAccount') : t('welcomeBack')}</h2>
            </div>
          </div>

          <div className="auth-mode-switch" aria-label={t('authSwitch')}>
            <button className={!isSignUp ? 'active' : ''} type="button" onClick={() => setIsSignUp(false)}>
              {t('enter')}
            </button>
            <button className={isSignUp ? 'active' : ''} type="button" onClick={() => setIsSignUp(true)}>
              {t('register')}
            </button>
          </div>

          <form className="auth-form" onSubmit={submit}>
            {isSignUp ? (
              <label className="auth-field">
                <span>{t('fullNameShort')}</span>
                <div>
                  <User size={18} />
                  <input placeholder={t('enterName')} required />
                </div>
              </label>
            ) : null}

            <label className="auth-field">
              <span>{t('institutionalEmail')}</span>
              <div>
                <Mail size={18} />
                <input type="email" placeholder="nome@fatec.sp.gov.br" required />
              </div>
            </label>

            <label className="auth-field">
              <span>{t('password')}</span>
              <div>
                <Lock size={18} />
                <input type="password" placeholder={t('enterPassword')} required />
              </div>
            </label>

            {isSignUp ? (
              <label className="auth-field">
                <span>{t('confirmPassword')}</span>
                <div>
                  <Lock size={18} />
                  <input type="password" placeholder={t('confirmPasswordPlaceholder')} required />
                </div>
              </label>
            ) : (
              <a className="auth-forgot-link" href="#recuperar">{t('forgotPassword')}</a>
            )}

            <button className="auth-submit" type="submit">
              {isSignUp ? t('register') : t('enter')}
            </button>
          </form>
        </section>
      </section>
    </main>
  );
}

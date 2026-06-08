import { ArrowLeft, CalendarCheck, CheckCircle2, Lock, Mail, Moon, Sun } from 'lucide-react';
import { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import logo from '../assets/images/unieventAdminLogo.svg';
import { useAuth } from '../contexts/AuthContext.jsx';
import { useLanguage } from '../hooks/useLanguage.js';
import { useTheme } from '../hooks/useTheme.js';
import { loginAdmin } from '../services/authService.js';

export function LoginPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');
  
  const { language, setLanguage, t } = useLanguage();
  const { isLight, setTheme } = useTheme();
  const navigate = useNavigate();
  const { login } = useAuth();

  useEffect(() => {
    setError('');
  }, []);

  async function handleSubmit(event) {
    event.preventDefault();
    setError('');
    setIsLoading(true);

    try {
      if (!email || !password) {
        throw new Error(t('fillAllFields') || 'Preencha todos os campos');
      }

      const response = await loginAdmin(email, password);
      const loginSuccess = login(response.user, response.token);
      
      if (!loginSuccess) {
        throw new Error('Acesso negado: apenas administradores podem usar este sistema');
      }

      navigate('/home');
    } catch (err) {
      const message = err.message || 'Erro ao fazer login';
      setError(message);
      console.error('Erro de autenticação:', err);
    } finally {
      setIsLoading(false);
    }
  }

  function toggleTheme() {
    setTheme(isLight ? 'dark' : 'light');
  }

  return (
    <main className="auth-page auth-sign-in">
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
          <h1>{t('authIntroSignIn')}</h1>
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
              <span>{t('signin')}</span>
              <h2>{t('welcomeBack')}</h2>
            </div>
          </div>

          {error && (
            <div className="auth-error-message" style={{ color: '#dc2626', marginBottom: '1rem', textAlign: 'center', fontSize: '0.875rem' }}>
              {error}
            </div>
          )}

          <form className="auth-form" onSubmit={handleSubmit}>
            <label className="auth-field">
              <span>{t('institutionalEmail')}</span>
              <div>
                <Mail size={18} />
                <input
                  type="email"
                  placeholder="nome@fatec.sp.gov.br"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                />
              </div>
            </label>

            <label className="auth-field">
              <span>{t('password')}</span>
              <div>
                <Lock size={18} />
                <input
                  type="password"
                  placeholder={t('enterPassword')}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                />
              </div>
            </label>

            <a className="auth-forgot-link" href="#recuperar">{t('forgotPassword')}</a>

            <button className="auth-submit" type="submit" disabled={isLoading}>
              {isLoading ? 'Aguarde...' : t('enter')}
            </button>
          </form>
        </section>
      </section>
    </main>
  );
}

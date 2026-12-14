import { useRef, useState } from 'react';
// import { Link, NavLink, useHref } from 'react-router-dom';
import { Languages, Moon, Sun } from 'lucide-react';
import '../style/menu.css';
import { useLanguage } from '../i18n/LanguageContext';

const navigationLinks = [
    { labelKey: 'menu.home', to: '/' },
    { labelKey: 'menu.projects', to: '/project' },
    { labelKey: 'menu.about', to: '/about' },
    { labelKey: 'menu.offers', to: '/offers' },
    { labelKey: "m'ecrire →", href: 'mailto:emmanuelngompe838@gmail.com' },
];

function Menu() {
    const { language, toggleLanguage, t } = useLanguage();
    const [theme, setTheme] = useState(() =>
        document.documentElement.getAttribute('data-theme') === 'dark' ? 'dark' : 'light'
    );
    const themeTransitionTimerRef = useRef(null);

    function toggleTheme() {
        const nextTheme = theme === 'dark' ? 'light' : 'dark';
        const root = document.documentElement;
        const reduceMotion =
            window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ?? false;

        if (!reduceMotion) {
            window.clearTimeout(themeTransitionTimerRef.current);
            root.classList.add('theme-transitioning');
            themeTransitionTimerRef.current = window.setTimeout(
                () => root.classList.remove('theme-transitioning'),
                320
            );
        }

        root.setAttribute('data-theme', nextTheme);
        const themeColor = nextTheme === 'dark' ? '#030712' : '#f3f6fa';
        document
            .querySelector('meta[name="theme-color"]')
            ?.setAttribute('content', themeColor);

        try {
            window.localStorage.setItem('theme', nextTheme);
        } catch (error) {
            // The theme still applies for this page view when storage is restricted.
        }

        setTheme(nextTheme);
    }

    return (
        <>
            <header className="site-header">
                <Link className="site-header__logo" to="/" aria-label={t('menu.logoLabel')}>
                    <img
                        src="/logo-ntep.png"
                        alt="NTEP"
                        width="1086"
                        height="362"
                        loading="eager"
                    />
                </Link>
                <nav className="site-menu" aria-label={t('menu.mainNavigation')}>
                    {navigationLinks.map((link) => {
                        // Si c'est le lien mail, on fait un <a> normal
                        if (link.href) {
                            return (
                                <a
                                    key="contact-mail"
                                    href={link.href}
                                    className="site-menu__link"
                                >
                                    {link.labelKey}
                                </a>
                            );
                        }

                        // Sinon, c'est un lien interne, on fait un NavLink
                        return (
                            <NavLink
                                key={link.to}
                                to={link.to}
                                end={link.to === '/'}
                                className={({ isActive }) =>
                                    `site-menu__link${isActive ? ' site-menu__link--active' : ''}`
                                }
                            >
                                {t(link.labelKey)}
                            </NavLink>
                        );
                    })}
                </nav>
                <div className="site-header__actions">
                    <button
                        className="language-toggle"
                        type="button"
                        aria-label={language === 'en' ? t('menu.switchToFrench') : t('menu.switchToEnglish')}
                        onClick={toggleLanguage}
                    >
                        <Languages aria-hidden="true" focusable="false" size={18} />
                        <span>{language.toUpperCase()}</span>
                    </button>
                    <button
                        className="theme-toggle"
                        type="button"
                        aria-label={theme === 'dark' ? t('menu.switchToLight') : t('menu.switchToDark')}
                        aria-pressed={theme === 'dark'}
                        onClick={toggleTheme}
                    >
                        {theme === 'dark' ? (
                            <Sun aria-hidden="true" focusable="false" size={20} />
                        ) : (
                            <Moon aria-hidden="true" focusable="false" size={20} />
                        )}
                    </button>
                </div>
            </header>
        </>
    );
}

export default Menu;
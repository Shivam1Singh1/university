import { useCallback, useEffect, useState } from 'react';
import { Link } from 'react-scroll';
import './Navbar.css';
import logo from '../../assets/logo.png';
import menuIcon from '../../assets/menu-icon.png';
import { NAV_LINKS } from '../../data/site';

const STICKY_AFTER_PX = 50;
const SCROLL_DURATION_MS = 500;

function Navbar() {
    const [sticky, setSticky] = useState(false);
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

    useEffect(() => {
        const handleScroll = () => setSticky(window.scrollY > STICKY_AFTER_PX);

        handleScroll(); // sync on mount, in case the page loads already scrolled
        window.addEventListener('scroll', handleScroll, { passive: true });
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const closeMobileMenu = useCallback(() => setMobileMenuOpen(false), []);
    const toggleMobileMenu = () => setMobileMenuOpen((open) => !open);

    return (
        <nav className={sticky ? 'dark-nav' : ''}>
            <Link
                to="hero"
                href="#hero"
                smooth
                offset={0}
                duration={SCROLL_DURATION_MS}
                className="logo-link"
                aria-label="Back to top"
            >
                <img src={logo} alt="University logo" className="logo" />
            </Link>

            <ul id="primary-navigation" className={mobileMenuOpen ? 'show-mobile-menu' : ''}>
                {NAV_LINKS.map(({ to, label, offset, className }) => (
                    <li key={to}>
                        <Link
                            to={to}
                            href={`#${to}`}
                            smooth
                            offset={offset}
                            duration={SCROLL_DURATION_MS}
                            className={className}
                            onClick={closeMobileMenu}
                        >
                            {label}
                        </Link>
                    </li>
                ))}
            </ul>

            <button
                type="button"
                className="menu-toggle"
                onClick={toggleMobileMenu}
                aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
                aria-expanded={mobileMenuOpen}
                aria-controls="primary-navigation"
            >
                <img src={menuIcon} alt="" />
            </button>
        </nav>
    );
}

export default Navbar;

import { useState, useEffect } from 'react';
import './Navbar.css';

const Navbar = () => {
    const [isScrolled, setIsScrolled] = useState(false);
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 50);
        };

        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const scrollToSection = (sectionId) => {
        const element = document.getElementById(sectionId);
        if (element) {
            element.scrollIntoView({ behavior: 'smooth' });
            setIsMobileMenuOpen(false);
        }
    };

    const navItems = [
        { id: 'home', label: 'Home' },
        { id: 'about', label: 'About' },
        { id: 'services', label: 'Services' },
        { id: 'reviews', label: 'Reviews' },
        { id: 'contact', label: 'Contact' },
    ];

    return (
        <nav className={`navbar ${isScrolled ? 'scrolled' : ''}`}>
            <div className="container">
                <div className="navbar-content">
                    <div className="navbar-logo">
                        <span className="logo-icon">🥖</span>
                        <span className="logo-text">
                            <span className="logo-name">Artisan</span>
                            <span className="logo-tagline">Bakery</span>
                        </span>
                    </div>

                    <ul className={`nav-menu ${isMobileMenuOpen ? 'active' : ''}`}>
                        {navItems.map((item, index) => (
                            <li key={item.id} className="nav-item" style={{ '--delay': `${index * 0.1}s` }}>
                                <a
                                    onClick={() => scrollToSection(item.id)}
                                    className="nav-link"
                                >
                                    {item.label}
                                </a>
                            </li>
                        ))}
                        <li className="nav-item nav-cta">
                            <button className="btn btn-accent" onClick={() => scrollToSection('contact')}>
                                Order Now
                            </button>
                        </li>
                    </ul>

                    <button
                        className={`mobile-menu-toggle ${isMobileMenuOpen ? 'active' : ''}`}
                        onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                        aria-label="Toggle menu"
                    >
                        <span></span>
                        <span></span>
                        <span></span>
                    </button>
                </div>
            </div>

            {isMobileMenuOpen && (
                <div className="mobile-overlay" onClick={() => setIsMobileMenuOpen(false)}></div>
            )}
        </nav>
    );
};

export default Navbar;

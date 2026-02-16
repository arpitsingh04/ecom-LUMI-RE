import React, { useState, useEffect } from 'react';
import { ShoppingBag, Search, Menu, X, User } from 'lucide-react';

const Navbar = ({ onCartClick, cartCount }) => {
    const [isScrolled, setIsScrolled] = useState(false);
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 20);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    return (
        <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${isScrolled ? 'py-4' : 'py-6'}`}>
            <div className={`mx-auto max-w-7xl px-6 flex items-center justify-between glass ${isScrolled ? 'rounded-full mx-4 px-8 border-gold shadow-2xl' : 'bg-transparent border-transparent'}`}>
                {/* Logo */}
                <div className="flex items-center gap-2 cursor-pointer group">
                    <div className="w-10 h-10 bg-accent-gold rounded-sm flex items-center justify-center group-hover:rotate-12 transition-transform">
                        <ShoppingBag size={20} className="text-bg-primary" />
                    </div>
                    <span className="text-2xl font-heading font-bold letter-spacing-wider gold-gradient-text uppercase">LUMIÈRE</span>
                </div>

                {/* Desktop Menu */}
                <div className="hidden md:flex items-center gap-10">
                    {['Collections', 'New Arrivals', 'Bespoke', 'Journal'].map((item) => (
                        <a key={item} href={`#${item.toLowerCase()}`} className="text-sm font-medium tracking-widest uppercase hover:text-accent-gold transition-colors text-text-secondary">
                            {item}
                        </a>
                    ))}
                </div>

                {/* Icons */}
                <div className="flex items-center gap-6">
                    <button className="text-text-secondary hover:text-accent-gold transition-colors">
                        <Search size={22} />
                    </button>
                    <button className="text-text-secondary hover:text-accent-gold transition-colors md:block hidden">
                        <User size={22} />
                    </button>
                    <button
                        onClick={onCartClick}
                        className="relative text-text-secondary hover:text-accent-gold transition-colors"
                    >
                        <ShoppingBag size={22} />
                        {cartCount > 0 && (
                            <span className="absolute -top-2 -right-2 bg-accent-gold text-bg-primary text-[10px] font-bold w-4 h-4 rounded-full flex items-center justify-center animate-pulse">
                                {cartCount}
                            </span>
                        )}
                    </button>
                    <button
                        className="md:hidden text-text-secondary"
                        onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                    >
                        {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
                    </button>
                </div>
            </div>

            {/* Mobile Menu */}
            <div className={`md:hidden fixed inset-0 z-40 glass transition-all duration-500 ${isMobileMenuOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'}`}>
                <div className="flex flex-col items-center justify-center h-full gap-8">
                    {['Collections', 'New Arrivals', 'Bespoke', 'Journal'].map((item) => (
                        <a
                            key={item}
                            href={`#${item.toLowerCase()}`}
                            className="text-2xl font-heading font-semibold tracking-widest uppercase hover:text-accent-gold"
                            onClick={() => setIsMobileMenuOpen(false)}
                        >
                            {item}
                        </a>
                    ))}
                    <div className="flex gap-8 mt-4">
                        <User size={24} className="text-text-secondary" />
                        <Search size={24} className="text-text-secondary" />
                    </div>
                </div>
            </div>

            <style>{`
        nav {
          padding-left: 1rem;
          padding-right: 1rem;
        }
        .letter-spacing-wider {
          letter-spacing: 0.15em;
        }
        @media (max-width: 768px) {
          .glass {
            background: rgba(41, 37, 36, 0.9);
          }
        }
      `}</style>
        </nav>
    );
};

export default Navbar;

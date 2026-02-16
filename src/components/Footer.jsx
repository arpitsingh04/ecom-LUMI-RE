import React from 'react';
import { Instagram, Twitter, Facebook, ArrowUpRight, ShoppingBag } from 'lucide-react';

const Footer = () => {
    return (
        <footer className="pt-24 pb-12 bg-bg-secondary/30 relative overflow-hidden">
            {/* Background Decor */}
            <div className="absolute bottom-0 right-0 w-[30%] h-[30%] bg-accent-gold opacity-5 blur-[100px] rounded-full"></div>

            <div className="max-w-7xl mx-auto px-6">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-16 mb-20">
                    {/* Brand */}
                    <div className="space-y-8">
                        <div className="flex items-center gap-2">
                            <div className="w-8 h-8 bg-accent-gold rounded text-bg-primary flex items-center justify-center">
                                <ShoppingBag size={16} />
                            </div>
                            <span className="text-2xl font-heading font-bold tracking-widest gold-gradient-text uppercase">LUMIÈRE</span>
                        </div>
                        <p className="text-text-secondary leading-relaxed">
                            Redefining luxury through timeless craftsmanship and sustainable elegance. Join us in the pursuit of the extraordinary.
                        </p>
                        <div className="flex gap-4">
                            {[Instagram, Twitter, Facebook].map((Icon, i) => (
                                <a key={i} href="#" className="w-10 h-10 glass border-border-glass rounded-full flex items-center justify-center text-text-secondary hover:text-accent-gold hover:border-gold transition-all">
                                    <Icon size={18} />
                                </a>
                            ))}
                        </div>
                    </div>

                    {/* Links */}
                    <div>
                        <h4 className="text-sm uppercase tracking-[0.2em] font-bold mb-8">Boutique</h4>
                        <ul className="space-y-4">
                            {['New Arrivals', 'Best Sellers', 'Collections', 'Menswear', 'Womenswear'].map((link) => (
                                <li key={link}>
                                    <a href="#" className="text-text-secondary hover:text-accent-gold flex items-center gap-1 group">
                                        {link}
                                        <ArrowUpRight size={12} className="opacity-0 group-hover:opacity-100 transition-opacity" />
                                    </a>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Assistance */}
                    <div>
                        <h4 className="text-sm uppercase tracking-[0.2em] font-bold mb-8">Assistance</h4>
                        <ul className="space-y-4">
                            {['Shipping & Returns', 'Bespoke Services', 'Care Guide', 'Contact Us', 'FAQs'].map((link) => (
                                <li key={link}>
                                    <a href="#" className="text-text-secondary hover:text-accent-gold flex items-center gap-1 group">
                                        {link}
                                        <ArrowUpRight size={12} className="opacity-0 group-hover:opacity-100 transition-opacity" />
                                    </a>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Newsletter */}
                    <div className="space-y-8">
                        <h4 className="text-sm uppercase tracking-[0.2em] font-bold">The Journal</h4>
                        <p className="text-sm text-text-secondary italic">Stay informed about new collections and exclusive events.</p>
                        <div className="relative">
                            <input
                                type="email"
                                placeholder="EMAIL ADDRESS"
                                className="w-full bg-transparent border-b border-border-glass pb-4 text-xs font-medium focus:border-accent-gold outline-none transition-colors uppercase tracking-widest"
                            />
                            <button className="absolute right-0 bottom-4 text-accent-gold hover:translate-x-1 transition-transform">
                                <ArrowUpRight size={20} />
                            </button>
                        </div>
                    </div>
                </div>

                <div className="pt-8 border-t border-border-glass flex flex-col md:flex-row justify-between items-center gap-4 text-[10px] uppercase tracking-[0.3em] text-text-secondary">
                    <p>© 2026 LUMIÈRE LUXURY. ALL RIGHTS RESERVED.</p>
                    <div className="flex gap-8">
                        <a href="#" className="hover:text-text-primary transition-colors">Privacy Policy</a>
                        <a href="#" className="hover:text-text-primary transition-colors">Terms of Service</a>
                        <a href="#" className="hover:text-text-primary transition-colors">Cookie Settings</a>
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;

import React from 'react';
import { ArrowRight, Play } from 'lucide-react';

const Hero = () => {
    return (
        <section className="relative min-h-screen flex items-center overflow-hidden pt-20">
            {/* Background Decor */}
            <div className="absolute top-[-10%] right-[-10%] w-[50%] h-[50%] bg-accent-gold opacity-10 blur-[150px] rounded-full"></div>
            <div className="absolute bottom-[-10%] left-[-10%] w-[40%] h-[40%] bg-accent-gold opacity-5 blur-[120px] rounded-full"></div>

            <div className="max-w-7xl mx-auto px-6 w-full grid md:grid-cols-2 gap-12 items-center">
                <div className="relative z-10">
                    <div className="inline-flex items-center gap-2 px-3 py-1 glass-light rounded-full border-gold mb-6 animate-fade-in">
                        <span className="w-2 h-2 rounded-full bg-accent-gold animate-ping"></span>
                        <span className="text-[10px] uppercase tracking-widest font-semibold text-accent-gold">Spring Summer Collection 2026</span>
                    </div>

                    <h1 className="text-6xl md:text-8xl mb-6 leading-tight animate-slide-up">
                        Define Your <br />
                        <span className="gold-gradient-text italic">Signature</span> Style
                    </h1>

                    <p className="text-text-secondary text-lg max-w-lg mb-10 leading-relaxed animate-slide-up delay-200">
                        Discover our curated selection of luxury pieces designed to transcend trends and celebrate the art of craftsmanship.
                    </p>

                    <div className="flex flex-wrap gap-4 animate-slide-up delay-300">
                        <button className="btn-primary group flex items-center gap-3">
                            Explore Collection
                            <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
                        </button>
                        <button className="btn-glass flex items-center gap-3 group">
                            <span className="w-10 h-10 rounded-full bg-accent-gold/10 flex items-center justify-center group-hover:bg-accent-gold/20 transition-colors">
                                <Play size={16} fill="#CA8A04" className="text-accent-gold" />
                            </span>
                            The Film
                        </button>
                    </div>

                    <div className="mt-20 flex gap-12 animate-fade-in delay-500">
                        <div>
                            <p className="text-2xl font-heading font-bold text-accent-gold">2.5k+</p>
                            <p className="text-[10px] uppercase tracking-widest text-text-secondary">Unique Designs</p>
                        </div>
                        <div className="w-px h-10 bg-border-glass"></div>
                        <div>
                            <p className="text-2xl font-heading font-bold text-accent-gold">150+</p>
                            <p className="text-[10px] uppercase tracking-widest text-text-secondary">Artisans</p>
                        </div>
                        <div className="w-px h-10 bg-border-glass"></div>
                        <div>
                            <p className="text-2xl font-heading font-bold text-accent-gold">24/7</p>
                            <p className="text-[10px] uppercase tracking-widest text-text-secondary">Bespoke Care</p>
                        </div>
                    </div>
                </div>

                <div className="relative md:block hidden animate-fade-in delay-300">
                    <div className="relative z-10 rounded-2xl overflow-hidden glass p-4 border-gold group">
                        <img
                            src="https://images.unsplash.com/photo-1539109136881-3be0616acf4b?auto=format&fit=crop&q=80&w=800"
                            alt="Luxury Fashion"
                            className="rounded-xl w-full h-[600px] object-cover group-hover:scale-105 transition-transform duration-700"
                        />
                        <div className="absolute inset-x-8 bottom-8 glass p-6 border-gold translate-y-4 group-hover:translate-y-0 transition-transform">
                            <p className="font-heading text-xl mb-1">Celestial Silk Gown</p>
                            <p className="text-accent-gold font-semibold">$3,450.00</p>
                        </div>
                    </div>

                    {/* Accent Box */}
                    <div className="absolute -bottom-6 -left-6 w-32 h-32 glass border-gold -z-10 rounded-2xl rotate-12"></div>
                </div>
            </div>

            <style>{`
        .delay-200 { animation-delay: 0.2s; }
        .delay-300 { animation-delay: 0.3s; }
        .delay-500 { animation-delay: 0.5s; }
        
        @keyframes fade-in {
          from { opacity: 0; }
          to { opacity: 1; }
        }
        @keyframes slide-up {
          from { opacity: 0; transform: translateY(40px); }
          to { opacity: 1; transform: translateY(0); }
        }
        
        .animate-fade-in { animation: fade-in 1s forwards; }
        .animate-slide-up { opacity: 0; animation: slide-up 0.8s forwards; }
      `}</style>
        </section>
    );
};

export default Hero;

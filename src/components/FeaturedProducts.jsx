import React from 'react';
import { ShoppingBag, Eye, Star } from 'lucide-react';

const products = [
    {
        id: 1,
        name: 'Midnight Velvet Blazer',
        price: 1250.00,
        category: 'Outerwear',
        image: 'https://images.unsplash.com/photo-1591047139829-d91aecb6caea?auto=format&fit=crop&q=80&w=800',
        rating: 4.9
    },
    {
        id: 2,
        name: 'Onyx Silk Evening Gown',
        price: 2800.00,
        category: 'Gowns',
        image: 'https://images.unsplash.com/photo-1566174053879-31528523f8ae?auto=format&fit=crop&q=80&w=800',
        rating: 5.0
    },
    {
        id: 3,
        name: 'Gold-Threaded Pashmina',
        price: 850.00,
        category: 'Accessories',
        image: 'https://images.unsplash.com/photo-1606760227091-3dd870d97f1d?auto=format&fit=crop&q=80&w=800',
        rating: 4.8
    },
    {
        id: 4,
        name: 'Tuscan Leather Boots',
        price: 1100.00,
        category: 'Footwear',
        image: 'https://images.unsplash.com/photo-1621319011735-99d2073aa163?auto=format&fit=crop&q=80&w=800',
        rating: 4.9
    },
    {
        id: 5,
        name: 'Diamond Cascade Earrings',
        price: 4500.00,
        category: 'Jewelry',
        image: 'https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?auto=format&fit=crop&q=80&w=800',
        rating: 5.0
    },
    {
        id: 6,
        name: 'Crimson Satin Clutch',
        price: 650.00,
        category: 'Accessories',
        image: 'https://images.unsplash.com/photo-1547949003-9792a18a2601?auto=format&fit=crop&q=80&w=800',
        rating: 4.7
    }
];

const FeaturedProducts = ({ addToCart }) => {
    return (
        <section id="collections" className="py-24 max-w-7xl mx-auto px-6">
            <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
                <div>
                    <h2 className="text-sm uppercase tracking-[0.3em] text-accent-gold mb-4">Curated Selection</h2>
                    <h3 className="text-4xl md:text-5xl">Featured <span className="italic">Exclusives</span></h3>
                </div>
                <div className="flex gap-4">
                    {['All', 'Apparel', 'Accessories', 'Jewelry'].map((cat) => (
                        <button key={cat} className={`text-xs uppercase tracking-widest font-medium pb-2 transition-all ${cat === 'All' ? 'text-accent-gold border-b border-accent-gold' : 'text-text-secondary hover:text-text-primary'}`}>
                            {cat}
                        </button>
                    ))}
                </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10">
                {products.map((product) => (
                    <div key={product.id} className="group relative">
                        {/* Image Container */}
                        <div className="relative aspect-[3/4] overflow-hidden rounded-sm glass-light items-center justify-center p-2 mb-6">
                            <img
                                src={product.image}
                                alt={product.name}
                                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                            />

                            {/* Overlay Actions */}
                            <div className="absolute inset-0 bg-bg-primary/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center gap-4">
                                <button
                                    onClick={() => addToCart(product)}
                                    className="w-12 h-12 rounded-full glass border-gold flex items-center justify-center text-accent-gold hover:bg-accent-gold hover:text-bg-primary transition-all duration-300 translate-y-4 group-hover:translate-y-0"
                                >
                                    <ShoppingBag size={20} />
                                </button>
                                <button className="w-12 h-12 rounded-full glass border-white/20 flex items-center justify-center text-text-primary hover:bg-white/10 transition-all duration-300 translate-y-4 group-hover:translate-y-0 delay-75">
                                    <Eye size={20} />
                                </button>
                            </div>

                            {/* Tag */}
                            {product.rating >= 4.9 && (
                                <div className="absolute top-4 left-4 glass px-3 py-1 rounded-full border-gold flex items-center gap-1">
                                    <Star size={10} fill="#CA8A04" className="text-accent-gold" />
                                    <span className="text-[10px] uppercase font-bold text-accent-gold">Elite</span>
                                </div>
                            )}
                        </div>

                        {/* Info */}
                        <div className="space-y-2">
                            <div className="flex justify-between items-start">
                                <p className="text-[10px] uppercase tracking-widest text-text-secondary">{product.category}</p>
                                <div className="flex items-center gap-1">
                                    <Star size={10} fill="currentColor" className="text-accent-gold" />
                                    <span className="text-[10px] text-text-secondary">{product.rating}</span>
                                </div>
                            </div>
                            <h4 className="text-xl group-hover:text-accent-gold transition-colors">{product.name}</h4>
                            <p className="font-heading text-lg font-bold">${product.price.toLocaleString('en-US', { minimumFractionDigits: 2 })}</p>
                        </div>

                        <div className="absolute -bottom-4 left-0 w-0 h-px bg-accent-gold group-hover:w-full transition-all duration-500"></div>
                    </div>
                ))}
            </div>

            <div className="mt-20 flex justify-center">
                <button className="btn-glass px-12 uppercase tracking-widest text-xs font-bold hover:border-gold">View All Masterpieces</button>
            </div>
        </section>
    );
};

export default FeaturedProducts;

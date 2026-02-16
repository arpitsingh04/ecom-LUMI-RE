import React from 'react';
import { ShoppingBag, X, Plus, Minus, Trash2, ArrowRight } from 'lucide-react';

const CartSidebar = ({ isOpen, onClose, items, onRemove, onUpdateQuantity }) => {
    const subtotal = items.reduce((acc, item) => acc + (item.price * item.quantity), 0);

    return (
        <>
            {/* Overlay */}
            <div
                className={`fixed inset-0 bg-bg-primary/80 backdrop-blur-sm z-[60] transition-opacity duration-500 ${isOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'}`}
                onClick={onClose}
            />

            {/* Sidebar */}
            <div className={`fixed top-0 right-0 h-full w-full max-w-md glass z-[70] transition-transform duration-500 flex flex-col ${isOpen ? 'translate-x-0' : 'translate-x-full'}`}>
                {/* Header */}
                <div className="p-8 border-b border-border-glass flex items-center justify-between">
                    <div className="flex items-center gap-3">
                        <ShoppingBag className="text-accent-gold" />
                        <h2 className="text-2xl font-heading font-bold uppercase tracking-wider">Your Bag</h2>
                        <span className="text-xs bg-accent-gold/10 text-accent-gold px-2 py-1 rounded-full">{items.length} items</span>
                    </div>
                    <button onClick={onClose} className="p-2 hover:bg-white/10 rounded-full transition-colors">
                        <X size={24} />
                    </button>
                </div>

                {/* Content */}
                <div className="flex-1 overflow-y-auto p-8 space-y-8">
                    {items.length === 0 ? (
                        <div className="h-full flex flex-col items-center justify-center text-center space-y-6">
                            <div className="w-20 h-20 rounded-full bg-white/5 flex items-center justify-center">
                                <ShoppingBag size={32} className="text-text-secondary" />
                            </div>
                            <div>
                                <p className="text-xl font-heading mb-2">Your bag is empty</p>
                                <p className="text-sm text-text-secondary">Discover our latest collection to find your next signature piece.</p>
                            </div>
                            <button onClick={onClose} className="btn-primary">Start Shopping</button>
                        </div>
                    ) : (
                        items.map((item) => (
                            <div key={item.id} className="flex gap-6 group animate-fade-in">
                                <div className="w-24 h-32 rounded-lg overflow-hidden glass-light flex-shrink-0">
                                    <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
                                </div>
                                <div className="flex-1 flex flex-col justify-between">
                                    <div>
                                        <div className="flex justify-between items-start mb-1">
                                            <h4 className="text-lg font-medium">{item.name}</h4>
                                            <button onClick={() => onRemove(item.id)} className="text-text-secondary hover:text-red-400 transition-colors">
                                                <Trash2 size={18} />
                                            </button>
                                        </div>
                                        <p className="text-xs text-text-secondary uppercase tracking-widest">{item.category}</p>
                                    </div>
                                    <div className="flex justify-between items-end">
                                        <div className="flex items-center glass-light rounded-full border border-border-glass">
                                            <button
                                                onClick={() => onUpdateQuantity(item.id, -1)}
                                                className="p-1.5 hover:text-accent-gold transition-colors"
                                            >
                                                <Minus size={14} />
                                            </button>
                                            <span className="w-8 text-center text-sm font-medium">{item.quantity}</span>
                                            <button
                                                onClick={() => onUpdateQuantity(item.id, 1)}
                                                className="p-1.5 hover:text-accent-gold transition-colors"
                                            >
                                                <Plus size={14} />
                                            </button>
                                        </div>
                                        <p className="font-heading text-lg font-bold">${(item.price * item.quantity).toLocaleString()}</p>
                                    </div>
                                </div>
                            </div>
                        ))
                    )}
                </div>

                {/* Footer */}
                {items.length > 0 && (
                    <div className="p-8 border-t border-border-glass bg-bg-secondary/50 space-y-6">
                        <div className="space-y-2">
                            <div className="flex justify-between text-text-secondary text-sm">
                                <span>Subtotal</span>
                                <span>${subtotal.toLocaleString()}</span>
                            </div>
                            <div className="flex justify-between text-text-secondary text-sm">
                                <span>Shipping</span>
                                <span className="text-accent-gold uppercase tracking-widest text-[10px] font-bold">Complimentary</span>
                            </div>
                            <div className="flex justify-between text-xl font-heading font-bold pt-4">
                                <span>Total</span>
                                <span className="text-accent-gold">${subtotal.toLocaleString()}</span>
                            </div>
                        </div>
                        <button className="w-full btn-primary py-4 flex items-center justify-center gap-3 text-sm font-bold tracking-[0.2em] group">
                            Proceed to Checkout
                            <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
                        </button>
                    </div>
                )}
            </div>
        </>
    );
};

export default CartSidebar;

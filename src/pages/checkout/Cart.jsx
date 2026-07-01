import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Minus, Plus, Truck, RotateCcw, ChevronDown } from 'lucide-react';
import { useCart } from '../../context/CartContext';

const Cart = () => {
  const { cartItems, removeFromCart, updateQuantity, subtotal } = useCart();
  const navigate = useNavigate();
  const [showPromo, setShowPromo] = useState(false);

  const estimatedTax = subtotal * 0.08;
  const shipping = subtotal >= 200 ? 0 : 15;
  const total = subtotal + estimatedTax + shipping;

  return (
    <div className="max-w-[1400px] mx-auto px-6 md:px-12 py-12 md:py-20 min-h-[70vh]">
      {/* Title */}
      <h1 className="text-4xl md:text-5xl font-serif italic text-black dark:text-white mb-2 transition-colors">Your Shopping Bag</h1>
      <p className="text-sm text-gray-500 mb-12">
        {cartItems.length} {cartItems.length === 1 ? 'item' : 'items'} in your collection
      </p>

      {cartItems.length === 0 ? (
        <div className="text-center py-20">
          <p className="text-gray-500 mb-6">Your bag is currently empty.</p>
          <Link to="/products" className="inline-block bg-black text-white px-10 py-4 text-[10px] font-semibold tracking-[0.2em] uppercase hover:bg-gray-800 transition-colors">
            Continue Shopping
          </Link>
        </div>
      ) : (
        <div className="flex flex-col lg:flex-row gap-12 lg:gap-16">

          {/* Left Column: Cart Items */}
          <div className="lg:w-[60%] lg:max-h-[calc(100vh-200px)] lg:overflow-y-auto custom-scrollbar lg:pr-6">
            {/* Column Headers (Desktop) */}
            <div className="hidden md:grid grid-cols-12 gap-4 pb-4 border-b border-gray-200 dark:border-gray-700 text-[10px] font-semibold tracking-[0.2em] uppercase text-gray-400">
              <div className="col-span-6">Product</div>
              <div className="col-span-3 text-center">Quantity</div>
              <div className="col-span-3 text-right">Total</div>
            </div>

            {/* Items */}
            {cartItems.map((item) => (
              <div key={`${item.id}-${item.color}-${item.size}`} className="flex flex-col md:grid md:grid-cols-12 gap-4 md:gap-6 items-start md:items-center py-8 border-b border-gray-100 dark:border-gray-800">

                {/* Product Info */}
                <div className="md:col-span-6 flex gap-5 w-full">
                  <img src={item.image} alt={item.name} className="w-24 h-28 md:w-28 md:h-32 object-cover bg-gray-100 dark:bg-gray-900 flex-shrink-0" />

                  <div className="flex flex-col justify-between flex-grow py-1">
                    <div>
                      <div className="flex justify-between items-start">
                        <Link to={`/products/${item.id}`} className="text-base font-serif text-black dark:text-white hover:text-gray-600 dark:hover:text-gray-400 transition-colors pr-4">
                          {item.name}
                        </Link>
                        {/* Mobile Price */}
                        <p className="text-sm tracking-wider text-black dark:text-white md:hidden font-medium">
                          ${(item.price * item.quantity).toFixed(2)}
                        </p>
                      </div>
                      <p className="text-xs text-gray-500 mt-1">{item.color} / {item.size}</p>
                      <p className="text-[10px] text-gray-400 mt-1 mb-3">SKU: {item.id.padStart(4, '0')}-{item.color?.[0]}</p>
                      <button
                        onClick={() => removeFromCart(item.id, item.color, item.size)}
                        className="hidden md:inline-block text-[10px] tracking-widest uppercase text-gray-400 hover:text-black dark:hover:text-white transition-colors underline underline-offset-4 cursor-pointer"
                      >
                        Remove
                      </button>
                    </div>

                    {/* Mobile Quantity + Remove */}
                    <div className="flex justify-between items-end mt-3 md:hidden">
                      <div className="flex items-center border border-gray-200 dark:border-gray-700">
                        <button
                          onClick={() => updateQuantity(item.id, item.color, item.size, item.quantity - 1)}
                          className="px-3 py-2 text-gray-500 hover:text-black dark:hover:text-white transition-colors text-xs cursor-pointer"
                        >
                          -
                        </button>
                        <span className="w-8 text-center text-xs">{item.quantity}</span>
                        <button
                          onClick={() => updateQuantity(item.id, item.color, item.size, item.quantity + 1)}
                          className="px-3 py-2 text-gray-500 hover:text-black dark:hover:text-white transition-colors text-xs cursor-pointer"
                        >
                          +
                        </button>
                      </div>
                      <button
                        onClick={() => removeFromCart(item.id, item.color, item.size)}
                        className="text-[10px] tracking-widest uppercase cursor-pointer text-gray-400 hover:text-black dark:hover:text-white transition-colors underline underline-offset-4"
                      >
                        Remove
                      </button>
                    </div>
                  </div>
                </div>

                {/* Desktop Quantity */}
                <div className="hidden md:flex md:col-span-3 justify-center">
                  <div className="flex items-center border border-gray-200 dark:border-gray-700">
                    <button
                      onClick={() => updateQuantity(item.id, item.color, item.size, item.quantity - 1)}
                      className="px-3 py-2 text-gray-500 hover:text-black dark:hover:text-white transition-colors cursor-pointer"
                    >
                      <Minus size={14} strokeWidth={1.5} />
                    </button>
                    <span className="w-8 text-center text-sm">{item.quantity}</span>
                    <button
                      onClick={() => updateQuantity(item.id, item.color, item.size, item.quantity + 1)}
                      className="px-3 py-2 text-gray-500 hover:text-black dark:hover:text-white transition-colors cursor-pointer"
                    >
                      <Plus size={14} strokeWidth={1.5} />
                    </button>
                  </div>
                </div>

                {/* Desktop Price */}
                <div className="hidden md:flex md:col-span-3 justify-end">
                  <p className="text-sm tracking-wider text-black dark:text-white">${(item.price * item.quantity).toFixed(2)}</p>
                </div>
              </div>
            ))}
          </div>

          {/* Right Column: Order Summary */}
          <div className="lg:w-[40%]">
            <div className="bg-[#f8f7f5] dark:bg-[#1e1e1e] p-8 md:p-10 sticky top-24 transition-colors">
              <h2 className="text-2xl font-serif italic text-black dark:text-white mb-8 transition-colors">Order Summary</h2>

              <div className="space-y-4 text-sm mb-8 pb-8 border-b border-gray-200 dark:border-gray-700">
                <div className="flex justify-between text-gray-600">
                  <span>Subtotal</span>
                  <span>${subtotal.toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-gray-600">
                  <span>Shipping</span>
                  <span className={shipping === 0 ? 'text-green-700 font-medium' : ''}>
                    {shipping === 0 ? 'Complimentary' : `$${shipping.toFixed(2)}`}
                  </span>
                </div>
                <div className="flex justify-between text-gray-600">
                  <span>Estimated Tax</span>
                  <span>${estimatedTax.toFixed(2)}</span>
                </div>
              </div>

              <div className="flex justify-between items-center mb-8">
                <span className="text-sm font-semibold tracking-wider text-black dark:text-white transition-colors">Total</span>
                <span className="text-xl tracking-wider font-serif text-black dark:text-white transition-colors">${total.toFixed(2)}</span>
              </div>

              <button
                onClick={() => navigate('/checkout')}
                className="w-full bg-black text-white py-4 text-[10px] font-semibold tracking-[0.2em] uppercase hover:bg-gray-800 transition-colors mb-4"
              >
                Proceed to Checkout
              </button>

              <p className="text-[10px] tracking-[0.15em] uppercase text-gray-400 text-center mb-8">
                Tax calculated at checkout
              </p>


            </div>

            {/* Promo Code */}
            <div className="mt-4 border border-gray-200 dark:border-gray-700">
              <button
                onClick={() => setShowPromo(!showPromo)}
                className="w-full flex justify-between items-center px-6 py-4 text-[10px] font-semibold tracking-[0.2em] uppercase text-black dark:text-white transition-colors"
              >
                Apply Promo Code
                <ChevronDown size={16} className={`text-gray-400 transition-transform ${showPromo ? 'rotate-180' : ''}`} />
              </button>
              {showPromo && (
                <div className="px-6 pb-4">
                  <div className="flex border border-gray-200">
                    <input
                      type="text"
                      placeholder="ENTER CODE"
                      className="flex-grow px-4 py-3 text-xs tracking-widest bg-transparent focus:outline-none"
                    />
                    <button className="px-6 py-3 bg-black text-white text-[10px] font-semibold tracking-[0.15em] uppercase hover:bg-gray-800 transition-colors">
                      Apply
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Cart;
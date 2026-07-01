import React from 'react';
import { Link } from 'react-router-dom';
import { useCart } from '../../context/CartContext';

const ProductCard = ({ product }) => {
  const { addToCart } = useCart();

  const handleQuickAdd = (e) => {
    e.preventDefault();
    e.stopPropagation();
    const defaultColor = product.colors?.[0] || '';
    const defaultSize = product.sizes?.[0] || '';
    if (defaultSize) {
      addToCart(product, defaultColor, defaultSize);
    }
  };

  return (
    <div className="group cursor-pointer">
      {/* Image Container */}
      <div className="relative aspect-[3/4] overflow-hidden bg-gray-100 dark:bg-gray-900 mb-4">
        <Link to={`/products/${product.id}`}>
          <img 
            src={product.image} 
            alt={product.name} 
            loading="lazy"
            className="object-cover w-full h-full transition-transform duration-700 group-hover:scale-105"
          />
        </Link>
        {/* Subtle 'Quick Add' button overlay that appears on hover (desktop only) */}
        <div className="absolute bottom-0 left-0 w-full p-4 translate-y-full opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300 hidden md:block">
            <button 
              onClick={handleQuickAdd} 
              className="cursor-pointer block text-center w-full bg-white/90 dark:bg-black/80 backdrop-blur-sm text-black dark:text-white text-xs font-medium tracking-widest uppercase py-3 hover:bg-black hover:text-white dark:hover:bg-white dark:hover:text-black transition-colors"
            >
                Quick Add
            </button>
        </div>
      </div>

      {/* Product Info */}
      <div className="flex flex-col items-center text-center space-y-1">
        <Link to={`/products/${product.id}`} className="text-sm font-serif text-black dark:text-white hover:text-gray-600 dark:hover:text-gray-400 transition-colors">
            {product.name}
        </Link>
        <p className="text-xs text-gray-500 tracking-wider">${product.price.toFixed(2)}</p>
      </div>
    </div>
  );
};

export default ProductCard;
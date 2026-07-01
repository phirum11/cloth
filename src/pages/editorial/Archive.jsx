import React, { useState } from 'react';
import ProductCard from '../../components/common/ProductCard';
import { products } from '../../data/data';

const categories = ['All', 'Tops', 'Bottoms', 'Outerwear', 'Accessories'];

const Archive = () => {
  const [activeCategory, setActiveCategory] = useState('All');
  const [sortOrder, setSortOrder] = useState('default');

  // Filter products by category
  const filteredProducts = activeCategory === 'All' 
    ? products 
    : products.filter(p => p.category === activeCategory);
  // Sort products
  const sortedProducts = [...filteredProducts].sort((a, b) => {
    if (sortOrder === 'price-asc') return a.price - b.price;
    if (sortOrder === 'price-desc') return b.price - a.price;
    if (sortOrder === 'name') return a.name.localeCompare(b.name);
    return 0;
  });

  return (
    <div className="flex flex-col min-h-screen pt-12">
      {/* Header Section */}
      <div className="text-center mb-16 px-6">
        <p className="text-xs tracking-widest uppercase text-gray-400 mb-4">Full Collection</p>
        <h1 className="text-4xl font-serif text-black mb-4">Archive</h1>
        <p className="text-sm text-gray-500 max-w-xl mx-auto">
          Browse our complete archive of past and present collections. Every piece tells a story.
        </p>
      </div>

      {/* Filters & Grid */}
      <section className="px-6 md:px-12 max-w-[1600px] mx-auto w-full mb-24">
        {/* Filter Bar */}
        <div className="flex flex-wrap justify-between items-center mb-12 border-b border-gray-100 pb-4 gap-4">
          <div className="flex flex-wrap gap-4 md:gap-6 text-xs font-medium tracking-widest uppercase text-gray-500">
            {categories.map(cat => (
              <button 
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`transition-colors ${
                  activeCategory === cat 
                    ? 'text-black border-b border-black pb-1' 
                    : 'hover:text-black pb-1'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
          <select
            value={sortOrder}
            onChange={(e) => setSortOrder(e.target.value)}
            className="text-xs font-medium rounded-2xl tracking-widest uppercase text-gray-500 bg-transparent border-none focus:outline-none cursor-pointer"
          >
            <option value="default">Sort By</option>
            <option value="price-asc">Price: Low → High</option>
            <option value="price-desc">Price: High → Low</option>
            <option value="name">Name: A → Z</option>
          </select>
        </div>

        {/* Results Count */}
        <p className="text-xs tracking-widest uppercase text-gray-400 mb-8">
          {sortedProducts.length} {sortedProducts.length === 1 ? 'piece' : 'pieces'}
        </p>

        {/* Product Grid */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-x-4 md:gap-x-8 gap-y-12 md:gap-y-16">
          {sortedProducts.map(product => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>
    </div>
  );
};
export default Archive;

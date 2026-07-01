import React from 'react';
import ProductCard from '../../components/common/ProductCard';
import { products } from '../../data/data';

const NewArrivals = () => {
  // Show the latest 20 products (simulating "new arrivals")
  const newProducts = products.slice(0, 20);

  return (
    <div className="flex flex-col min-h-screen pt-12">
      {/* Header Section */}
      <div className="text-center mb-16 px-6">
        <p className="text-xs tracking-widest uppercase text-gray-400 mb-4">Latest Drops</p>
        <h1 className="text-4xl font-serif text-black mb-4">New Arrivals</h1>
        <p className="text-sm text-gray-500 max-w-xl mx-auto">
          The newest additions to our collection — designed with intention, crafted with care.
        </p>
      </div>

      {/* Product Grid */}
      <section className="px-6 md:px-12 max-w-[1600px] mx-auto w-full mb-24">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-x-4 md:gap-x-8 gap-y-12 md:gap-y-16">
          {newProducts.map(product => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>
    </div>
  );
};

export default NewArrivals;

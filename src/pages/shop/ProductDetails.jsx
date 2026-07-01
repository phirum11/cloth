import React, { useState } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { ChevronDown } from 'lucide-react';
import { useCart } from '../../context/CartContext';
import { products } from '../../data/data';
import ProductCard from '../../components/common/ProductCard';

const getColorHex = (colorName) => {
  const map = {
    'Optic White': '#f5f0eb', 'Oatmeal': '#c8b89e', 'Charcoal': '#3d3d3d',
    'Navy': '#1e2a3a', 'Olive': '#5c6b4f', 'Black': '#1a1a1a',
    'Heather Grey': '#9e9e9e', 'Sand': '#c4a97d',
  };
  return map[colorName] || '#ccc';
};

const ProductDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { addToCart } = useCart();

  const product = products.find(p => p.id === id);

  const [selectedColor, setSelectedColor] = useState(product?.colors?.[0] || '');
  const [selectedSize, setSelectedSize] = useState('');
  const [openAccordion, setOpenAccordion] = useState('materials');
  const [showSizeGuide, setShowSizeGuide] = useState(false);
  const [isAdding, setIsAdding] = useState(false);

  if (!product) {
    return (
      <div className="text-center py-32">
        <p className="text-gray-500 mb-6">Product not found.</p>
        <Link to="/products" className="text-xs tracking-widest uppercase text-black dark:text-white border-b border-black dark:border-white pb-1">
          Back to Collections
        </Link>
      </div>
    );
  }

  const mainImage = product.images?.[selectedColor] || product.image;
  // Get a second image (different color variant or same)
  const colorKeys = product.images ? Object.keys(product.images) : [];
  const secondColorKey = colorKeys.find(c => c !== selectedColor) || selectedColor;
  const secondImage = product.images?.[secondColorKey] || product.image;

  const handleAddToBag = () => {
    if (!selectedSize) return;
    setIsAdding(true);
    addToCart(product, selectedColor, selectedSize);
    setTimeout(() => setIsAdding(false), 1200);
  };

  // "Complete the Look" — 4 random related products
  const relatedProducts = products
    .filter(p => p.id !== product.id)
    .sort(() => 0.5 - Math.random())
    .slice(0, 4);

  const toggleAccordion = (section) => {
    setOpenAccordion(openAccordion === section ? null : section);
  };

  // Map sizes to display format
  const sizeMap = { 'Small': 'S', 'Medium': 'M', 'Large': 'L', 'X-Large': 'XL' };

  return (
    <div className="flex flex-col min-h-screen">
      {/* Main Product Section */}
      <section className="max-w-[1400px] mx-auto w-full px-6 md:px-12 py-8 md:py-12">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-10">

          {/* Left: Images — takes 7 of 12 cols */}
          <div className="md:col-span-7 grid grid-cols-2 gap-3">
            <div className="aspect-[3/4] bg-gray-100 dark:bg-gray-900 overflow-hidden">
              <img
                src={mainImage}
                alt={`${product.name} in ${selectedColor}`}
                className="w-full h-full object-cover transition-all duration-300"
              />
            </div>
            <div className="aspect-[3/4] bg-gray-100 dark:bg-gray-900 overflow-hidden">
              <img
                src={secondImage}
                alt={`${product.name} detail`}
                className="w-full h-full object-cover"
              />
            </div>
          </div>

          {/* Right: Product Info — takes 5 of 12 cols */}
          <div className="md:col-span-5 flex flex-col">
            {/* Category */}
            <p className="text-[10px] font-semibold tracking-[0.2em] uppercase text-gray-400 mb-3">
              {product.category}
            </p>

            {/* Name */}
            <h1 className="text-2xl md:text-3xl font-serif text-black dark:text-white mb-3 transition-colors">
              {product.name}
            </h1>

            {/* Price */}
            <p className="text-lg tracking-wider text-black dark:text-white mb-8 transition-colors">
              ${product.price.toFixed(2)}
            </p>

            {/* Size Selector */}
            <div className="mb-6">
              <div className="flex justify-between items-center mb-3">
                <span className="text-[10px] font-semibold tracking-[0.2em] uppercase text-black dark:text-white transition-colors">Select Size</span>
                <button
                  onClick={() => setShowSizeGuide(true)}
                  className="text-[10px] tracking-[0.15em] uppercase text-gray-500 underline underline-offset-4 hover:text-black dark:hover:text-white transition-colors"
                >
                  Size Guide
                </button>
              </div>
              <div className="flex gap-2">
                {(product.sizes || []).map(size => (
                  <button
                    key={size}
                    onClick={() => setSelectedSize(size)}
                    className={`w-12 h-12 text-xs font-medium border transition-colors ${
                      selectedSize === size
                        ? 'bg-black dark:bg-white text-white dark:text-black border-black dark:border-white'
                        : 'bg-white dark:bg-transparent text-black dark:text-gray-300 border-gray-200 dark:border-gray-700 hover:border-black dark:hover:border-white'
                    }`}
                  >
                    {sizeMap[size] || size}
                  </button>
                ))}
              </div>
            </div>

            {/* Color Selector */}
            <div className="mb-8">
              <p className="text-[10px] font-semibold tracking-[0.2em] uppercase text-black dark:text-white mb-3 transition-colors">
                Color: <span className="font-normal text-gray-500">{selectedColor}</span>
              </p>
              <div className="flex gap-3">
                {(product.colors || []).map(color => (
                  <button
                    key={color}
                    onClick={() => setSelectedColor(color)}
                    className={`w-7 h-7 rounded-full border-2 transition-all ${
                      selectedColor === color ? 'border-black dark:border-white scale-110' : 'border-gray-300 dark:border-gray-600 hover:border-gray-500'
                    }`}
                    style={{ backgroundColor: getColorHex(color) }}
                    title={color}
                  />
                ))}
              </div>
            </div>

            {/* Add to Bag */}
            <button
              onClick={handleAddToBag}
              disabled={!selectedSize || isAdding}
              className="w-full bg-black text-white py-4 text-[10px] font-semibold tracking-[0.2em] uppercase hover:bg-gray-800 transition-colors disabled:bg-gray-300 disabled:cursor-not-allowed mb-8 flex justify-center items-center"
            >
              {isAdding ? (
                <span className="inline-block w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></span>
              ) : !selectedSize ? (
                'Select a Size'
              ) : (
                'Add to Bag'
              )}
            </button>

            {/* Accordions */}
            <div className="border-t border-gray-200 dark:border-gray-700">
              {/* Description */}
              <div className="border-b border-gray-200">
                <button
                  onClick={() => toggleAccordion('description')}
                  className="w-full flex justify-between items-center py-5 text-left"
                >
                  <span className="text-[10px] font-semibold tracking-[0.2em] uppercase text-black dark:text-white transition-colors">Description</span>
                  <ChevronDown size={16} className={`text-gray-400 transition-transform ${openAccordion === 'description' ? 'rotate-180' : ''}`} />
                </button>
                {openAccordion === 'description' && (
                  <div className="pb-5">
                    <p className="text-sm text-gray-500 leading-relaxed">{product.description}</p>
                  </div>
                )}
              </div>

              {/* Materials & Care */}
              <div className="border-b border-gray-200">
                <button
                  onClick={() => toggleAccordion('materials')}
                  className="w-full flex justify-between items-center py-5 text-left"
                >
                  <span className="text-[10px] font-semibold tracking-[0.2em] uppercase text-black dark:text-white transition-colors">Materials & Care</span>
                  <ChevronDown size={16} className={`text-gray-400 transition-transform ${openAccordion === 'materials' ? 'rotate-180' : ''}`} />
                </button>
                {openAccordion === 'materials' && (
                  <div className="pb-5">
                    <ul className="space-y-2 text-sm text-gray-500">
                      <li className="flex items-start gap-2"><span>•</span> 100% Premium Fabric</li>
                      <li className="flex items-start gap-2"><span>•</span> Lining: 100% Viscose</li>
                      <li className="flex items-start gap-2"><span>•</span> Dry clean only</li>
                      <li className="flex items-start gap-2"><span>•</span> Made in Cambodia</li>
                    </ul>
                  </div>
                )}
              </div>

              {/* Shipping & Returns */}
              <div className="border-b border-gray-200">
                <button
                  onClick={() => toggleAccordion('shipping')}
                  className="w-full flex justify-between items-center py-5 text-left"
                >
                  <span className="text-[10px] font-semibold tracking-[0.2em] uppercase text-black dark:text-white transition-colors">Shipping & Returns</span>
                  <ChevronDown size={16} className={`text-gray-400 transition-transform ${openAccordion === 'shipping' ? 'rotate-180' : ''}`} />
                </button>
                {openAccordion === 'shipping' && (
                  <div className="pb-5">
                    <p className="text-sm text-gray-500 leading-relaxed mb-2">Free shipping on orders over $200.</p>
                    <p className="text-sm text-gray-500 leading-relaxed">Returns accepted within 30 days for any reason. Items must be unworn with tags attached.</p>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Complete the Look */}
      <section className="py-16 md:py-24 px-6 md:px-12 max-w-[1600px] mx-auto w-full border-t border-gray-100 dark:border-gray-800">
        <div className="flex justify-between items-end mb-12">
          <h2 className="text-2xl md:text-3xl font-serif italic text-black dark:text-white transition-colors">Complete the Look</h2>
          <Link to="/products" className="text-[10px] font-semibold tracking-[0.2em] uppercase text-black dark:text-white border-b border-black dark:border-white pb-1 hover:text-gray-600 hover:border-gray-600 transition-colors">
            Shop All
          </Link>
        </div>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-x-4 md:gap-x-8 gap-y-12">
          {relatedProducts.map(p => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      </section>

      {/* Size Guide Modal */}
      {showSizeGuide && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-black/40" onClick={() => setShowSizeGuide(false)}></div>
          <div className="relative bg-white dark:bg-[#1e1e1e] p-8 md:p-10 max-w-lg w-full max-h-[80vh] overflow-y-auto shadow-xl transition-colors">
            <button onClick={() => setShowSizeGuide(false)} className="absolute top-4 right-4 text-gray-400 hover:text-black dark:hover:text-white">
              ✕
            </button>
            <h3 className="text-xl font-serif text-black dark:text-white mb-6 transition-colors">Size Guide</h3>
            <table className="w-full text-sm text-left">
              <thead>
                <tr className="border-b border-gray-200 dark:border-gray-700 text-[10px] tracking-[0.15em] uppercase text-gray-500">
                  <th className="pb-3 font-semibold">Size</th>
                  <th className="pb-3 font-semibold">Chest (in)</th>
                  <th className="pb-3 font-semibold">Waist (in)</th>
                  <th className="pb-3 font-semibold">Hips (in)</th>
                </tr>
              </thead>
              <tbody className="text-gray-600">
                <tr className="border-b border-gray-100"><td className="py-3 font-medium">S</td><td>34-36</td><td>28-30</td><td>34-36</td></tr>
                <tr className="border-b border-gray-100"><td className="py-3 font-medium">M</td><td>38-40</td><td>32-34</td><td>38-40</td></tr>
                <tr className="border-b border-gray-100"><td className="py-3 font-medium">L</td><td>42-44</td><td>36-38</td><td>42-44</td></tr>
                <tr><td className="py-3 font-medium">XL</td><td>46-48</td><td>40-42</td><td>46-48</td></tr>
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
};

export default ProductDetails;

import React, { useState, useMemo, useEffect, useRef } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import ProductCard from '../../components/common/ProductCard';
import { products } from '../../data/data';
import { ChevronLeft, ChevronRight, SlidersHorizontal, X, ChevronDown, Search } from 'lucide-react';

const ITEMS_PER_PAGE = 12;
const sizes = ['XS', 'S', 'M', 'L', 'XL'];
const colors = [
  { name: 'Noir', value: 'Black', hex: '#1a1a1a' },
  { name: 'Pebble', value: 'Oatmeal', hex: '#c8b89e' },
  { name: 'Anthracite', value: 'Charcoal', hex: '#3d3d3d' },
  { name: 'Oatmeal', value: 'Optic White', hex: '#e8e0d4' },
  { name: 'Navy', value: 'Navy', hex: '#1e2a3a' },
  { name: 'Olive', value: 'Olive', hex: '#5c6b4f' },
];
const categories = ['All', 'Tops', 'Bottoms', 'Outerwear', 'Accessories'];
const sortOptions = [
  { label: 'Newest First', value: 'newest' },
  { label: 'Price: Low → High', value: 'price-asc' },
  { label: 'Price: High → Low', value: 'price-desc' },
  { label: 'Name: A → Z', value: 'name' },
];

const Products = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const currentPage = Number(searchParams.get('page')) || 1;

  const [activeCategory, setActiveCategory] = useState('All');
  const [selectedSize, setSelectedSize] = useState(null);
  const [selectedColor, setSelectedColor] = useState(null);
  const [sortOrder, setSortOrder] = useState('newest');
  const [showMobileFilters, setShowMobileFilters] = useState(false);
  const [isSortOpen, setIsSortOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const sortRef = useRef(null);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (sortRef.current && !sortRef.current.contains(event.target)) {
        setIsSortOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const setCurrentPage = (page) => {
    const p = typeof page === 'function' ? page(currentPage) : page;
    setSearchParams(p <= 1 ? {} : { page: String(p) });
    document.documentElement.style.scrollBehavior = 'auto';
    window.scrollTo(0, 0);
    document.documentElement.style.scrollBehavior = '';
  };

  // Filter and sort
  const filteredProducts = useMemo(() => {
    let filtered = [...products];
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      filtered = filtered.filter(p => p.name.toLowerCase().includes(q) || p.description.toLowerCase().includes(q));
    }
    if (activeCategory !== 'All') {
      filtered = filtered.filter(p => p.category === activeCategory);
    }
    if (selectedSize) {
      filtered = filtered.filter(p => p.sizes && p.sizes.some(s => s.toLowerCase().startsWith(selectedSize.toLowerCase())));
    }
    if (selectedColor) {
      filtered = filtered.filter(p => p.colors && p.colors.includes(selectedColor));
    }
    // Sort
    filtered.sort((a, b) => {
      if (sortOrder === 'price-asc') return a.price - b.price;
      if (sortOrder === 'price-desc') return b.price - a.price;
      if (sortOrder === 'name') return a.name.localeCompare(b.name);
      return 0;
    });
    return filtered;
  }, [activeCategory, selectedSize, selectedColor, sortOrder, searchQuery]);

  const totalPages = Math.ceil(filteredProducts.length / ITEMS_PER_PAGE);
  const paginatedProducts = filteredProducts.slice(
    (currentPage - 1) * ITEMS_PER_PAGE,
    currentPage * ITEMS_PER_PAGE
  );

  const clearFilters = () => {
    setActiveCategory('All');
    setSelectedSize(null);
    setSelectedColor(null);
    setSearchQuery('');
    setCurrentPage(1);
  };

  const hasActiveFilters = activeCategory !== 'All' || selectedSize || selectedColor || searchQuery.trim() !== '';

  // Page numbers to render
  const getPageNumbers = () => {
    const pages = [];
    if (totalPages <= 5) {
      for (let i = 1; i <= totalPages; i++) pages.push(i);
    } else {
      pages.push(1, 2, 3);
      if (currentPage > 3 && currentPage < totalPages - 1) pages.push(currentPage);
      pages.push('...');
      pages.push(totalPages);
    }
    return [...new Set(pages)];
  };

  const FilterSidebar = () => (
    <div className="space-y-10">
      {/* Category filter (mobile only, desktop uses tabs) */}
      <div className="md:hidden">
        <h3 className="text-[10px] font-semibold tracking-[0.2em] uppercase text-black dark:text-white mb-4 transition-colors">Category</h3>
        <div className="flex flex-wrap gap-2">
          {categories.map(cat => (
            <button
              key={cat}
              onClick={() => { setActiveCategory(cat); setCurrentPage(1); }}
              className={`px-4 py-2 text-xs border transition-colors cursor-pointer ${
                activeCategory === cat
                  ? 'bg-black dark:bg-white text-white dark:text-black border-black dark:border-white'
                  : 'bg-white dark:bg-transparent text-black dark:text-gray-300 border-gray-200 dark:border-gray-700 hover:border-black dark:hover:border-white'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Size */}
      <div>
        <h3 className="text-[10px] font-semibold tracking-[0.2em] uppercase text-black dark:text-white mb-4 transition-colors">Size</h3>
        <div className="flex flex-wrap gap-2">
          {sizes.map(size => (
            <button
              key={size}
              onClick={() => { setSelectedSize(selectedSize === size ? null : size); setCurrentPage(1); }}
              className={`w-10 h-10 text-xs font-medium border transition-colors cursor-pointer ${
                selectedSize === size
                  ? 'bg-black dark:bg-white text-white dark:text-black border-black dark:border-white'
                  : 'bg-white dark:bg-transparent text-black dark:text-gray-300 border-gray-200 dark:border-gray-700 hover:border-black dark:hover:border-white'
              }`}
            >
              {size}
            </button>
          ))}
        </div>
      </div>

      {/* Color */}
      <div>
        <h3 className="text-[10px] font-semibold tracking-[0.2em] uppercase text-black dark:text-white mb-4 transition-colors">Color</h3>
        <div className="space-y-3">
          {colors.map(color => (
            <button
              key={color.name}
              onClick={() => { setSelectedColor(selectedColor === color.value ? null : color.value); setCurrentPage(1); }}
              className="flex items-center gap-3 group w-full text-left cursor-pointer"
            >
              <span
                className={`w-5 h-5 rounded-full border-2 transition-all ${
                  selectedColor === color.value ? 'border-black dark:border-white scale-110' : 'border-gray-300 dark:border-gray-600 group-hover:border-gray-500'
                }`}
                style={{ backgroundColor: color.hex }}
              ></span>
              <span className={`text-sm transition-colors ${
                selectedColor === color.value ? 'text-black dark:text-white font-medium' : 'text-gray-600 dark:text-gray-400 group-hover:text-black dark:group-hover:text-white'
              }`}>
                {color.name}
              </span>
            </button>
          ))}
        </div>
      </div>

      {/* Clear All */}
      {hasActiveFilters && (
        <button
          onClick={clearFilters}
          className="w-full py-3 border border-black dark:border-white text-[10px] font-semibold tracking-[0.2em] uppercase text-black dark:text-white hover:bg-black hover:text-white dark:hover:bg-white dark:hover:text-black transition-colors cursor-pointer"
        >
          Clear All Filters
        </button>
      )}
    </div>
  );

  return (
    <div className="flex flex-col min-h-screen">
      {/* Sticky Header Section — stays pinned below the nav */}
      <div className="sticky top-[73px] z-30 bg-white dark:bg-[#121212] border-b border-gray-100 dark:border-gray-800 transition-colors duration-300">
        <div className="pt-6 pb-4 px-6 md:px-12 max-w-[1600px] mx-auto w-full">
          {/* Breadcrumb */}
          <div className="flex items-center gap-2 text-[10px] tracking-[0.2em] uppercase text-gray-400 mb-4">
            <Link to="/" className="hover:text-black dark:hover:text-white transition-colors">Home</Link>
            <span>›</span>
            <span className="text-black dark:text-white transition-colors">All Collections</span>
          </div>

          {/* Title + Sort */}
          <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-4 gap-3">
            <h1 className="text-3xl md:text-4xl font-serif italic text-black dark:text-white transition-colors">Signature Collections</h1>
            <div className="flex flex-wrap items-center gap-4">
              {/* Search Bar */}
              <div className="relative flex items-center">
                <Search size={14} className="absolute left-0 text-gray-400" />
                <input
                  type="text"
                  placeholder="Search products..."
                  value={searchQuery}
                  onChange={(e) => { setSearchQuery(e.target.value); setCurrentPage(1); }}
                  className="pl-6 pr-6 py-1 border-b border-gray-200 dark:border-gray-700 text-[10px] font-semibold tracking-widest uppercase focus:outline-none focus:border-black dark:focus:border-white transition-colors w-40 md:w-56 bg-transparent text-black dark:text-white"
                />
                {searchQuery && (
                  <button onClick={() => { setSearchQuery(''); setCurrentPage(1); }} className="absolute right-0 text-gray-400 hover:text-black dark:hover:text-white cursor-pointer">
                    <X size={12} />
                  </button>
                )}
              </div>

              {/* Mobile filter toggle */}
              <button
                onClick={() => setShowMobileFilters(true)}
                className="md:hidden flex items-center gap-2 text-[10px] font-semibold tracking-[0.2em] uppercase text-black dark:text-white cursor-pointer"
              >
                <SlidersHorizontal size={16} /> Filters
              </button>
              
              <div className="flex items-center gap-3 relative md:ms-4" ref={sortRef}>
                <span className="text-[10px] font-semibold tracking-[0.2em] uppercase text-gray-500">Sort By</span>
                <button
                  onClick={() => setIsSortOpen(!isSortOpen)}
                  className="flex items-center gap-2 text-[10px]  font-semibold tracking-[0.15em] uppercase text-black dark:text-white bg-transparent border-none focus:outline-none cursor-pointer hover:text-gray-600 dark:hover:text-gray-400 transition-colors"
                >
                  {sortOptions.find(opt => opt.value === sortOrder)?.label || 'Sort By'}
                  <ChevronDown size={14} className={`transition-transform duration-200 ${isSortOpen ? 'rotate-180' : ''}`} />
                </button>
                
                {isSortOpen && (
                  <div className="absolute top-full right-0 mt-2 w-48 bg-white dark:bg-[#1e1e1e] border border-gray-100 dark:border-gray-800 shadow-xl z-50 py-2">
                    {sortOptions.map(opt => (
                      <button
                        key={opt.value}
                        onClick={() => {
                          setSortOrder(opt.value);
                          setCurrentPage(1);
                          setIsSortOpen(false);
                        }}
                        className={`w-full text-left px-4 py-3 text-[10px] font-semibold tracking-[0.15em] uppercase transition-colors cursor-pointer ${
                          sortOrder === opt.value 
                            ? 'bg-gray-50 dark:bg-gray-800 text-black dark:text-white border-l-2 border-black dark:border-white pl-[14px]' 
                            : 'text-gray-500 hover:bg-gray-50 dark:hover:bg-gray-800 hover:text-black dark:hover:text-white border-l-2 border-transparent pl-[14px]'
                        }`}
                      >
                        {opt.label}
                      </button>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Desktop Category Tabs */}
          <div className="hidden md:flex gap-6 pb-0">
            {categories.map(cat => (
              <button
                key={cat}
                onClick={() => { setActiveCategory(cat); setCurrentPage(1); }}
                className={`text-[10px] font-semibold tracking-[0.2em] uppercase pb-1 transition-colors cursor-pointer ${
                  activeCategory === cat
                    ? 'text-black dark:text-white border-b-2 border-black dark:border-white'
                    : 'text-gray-400 dark:text-gray-500 hover:text-black dark:hover:text-white'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Main Content: Sidebar + Grid */}
      <div className="flex-grow px-6 md:px-12 max-w-[1600px] mx-auto w-full py-10">
        <div className="flex gap-12">
          {/* Desktop Sidebar */}
          <aside className="hidden md:block w-56 flex-shrink-0">
            <div className="sticky top-[240px]">
              <FilterSidebar />
            </div>
          </aside>

          {/* Product Grid */}
          <div className="flex-grow">
            {/* Results Count */}
            <p className="text-xs text-gray-400 mb-8">
              {filteredProducts.length} {filteredProducts.length === 1 ? 'piece' : 'pieces'}
            </p>

            <div className="grid grid-cols-2 lg:grid-cols-3 gap-x-4 md:gap-x-8 gap-y-12 md:gap-y-16">
              {paginatedProducts.map(product => (
                <div key={product.id}>
                  <ProductCard product={product} />
                  <p className="text-[10px] tracking-[0.15em] uppercase text-gray-400 mt-2 text-center">{product.category}</p>
                </div>
              ))}
            </div>

            {paginatedProducts.length === 0 && (
              <div className="text-center py-20">
                <p className="text-gray-500 mb-4">No products match your filters.</p>
                <button onClick={clearFilters} className="text-xs tracking-widest uppercase text-black dark:text-white border-b border-black dark:border-white pb-1 cursor-pointer">
                  Clear Filters
                </button>
              </div>
            )}

            {/* Pagination */}
            {totalPages > 1 && (
              <div className="flex items-center justify-center gap-2 mt-20">
                <button
                  onClick={() => setCurrentPage(p => Math.max(1, p - 1))}
                  disabled={currentPage === 1}
                  className="p-2 text-gray-400 cursor-pointer hover:text-black dark:hover:text-white disabled:opacity-30 transition-colors"
                >
                  <ChevronLeft size={18} />
                </button>
                {getPageNumbers().map((page, i) => (
                  page === '...' ? (
                    <span key={`dots-${i}`} className="px-2 text-sm text-gray-400">…</span>
                  ) : (
                    <button
                      key={page}
                      onClick={() => setCurrentPage(page)}
                      className={`w-9 h-9 text-sm transition-colors cursor-pointer ${
                        currentPage === page
                          ? 'text-black dark:text-white font-semibold border-b-2 border-black dark:border-white'
                          : 'text-gray-400 hover:text-black dark:hover:text-white'
                      }`}
                    >
                      {String(page).padStart(2, '0')}
                    </button>
                  )
                ))}
                <button
                  onClick={() => setCurrentPage(p => Math.min(totalPages, p + 1))}
                  disabled={currentPage === totalPages}
                  className="p-2 text-gray-400 cursor-pointer hover:text-black dark:hover:text-white disabled:opacity-30 transition-colors"
                >
                  <ChevronRight size={18} />
                </button>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Mobile Filter Drawer */}
      {showMobileFilters && (
        <div className="fixed inset-0 z-[100] md:hidden">
          <div className="absolute inset-0 bg-black/30" onClick={() => setShowMobileFilters(false)}></div>
          <div className="absolute right-0 top-0 h-full w-[85%] max-w-sm bg-white dark:bg-[#1e1e1e] px-6 py-8 overflow-y-auto shadow-xl transition-colors">
            <div className="flex justify-between items-center mb-8">
              <h2 className="text-sm font-semibold tracking-[0.15em] uppercase text-black dark:text-white">Filters</h2>
              <button onClick={() => setShowMobileFilters(false)} className="p-2 text-black dark:text-white cursor-pointer">
                <X size={20} />
              </button>
            </div>
            <FilterSidebar />
          </div>
        </div>
      )}
    </div>
  );
};

export default Products;

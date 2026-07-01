import React from 'react';
import { Link } from 'react-router-dom';
import ProductCard from '../../components/common/ProductCard';
import { products } from '../../data/data';

const Home = () => {
  return (
    <div className="flex flex-col min-h-screen">

      {/* ═══════════════════════════════════════════════════ */}
      {/* HERO SECTION — Dark, cinematic, full-bleed */}
      {/* ═══════════════════════════════════════════════════ */}
      <section className="relative h-[85vh] md:h-[90vh] bg-[#1a1a1a] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0">
          <img 
            src="https://images.unsplash.com/photo-1490481651871-ab68de25d43d?ixlib=rb-4.0.3&auto=format&fit=crop&w=2000&q=80" 
            alt="Hero" 
            className="w-full h-full object-cover opacity-40"
          />
        </div>

        <div className="relative z-10 text-center px-6">
          <p className="text-[10px] md:text-xs tracking-[0.3em] uppercase text-gray-400 mb-6">
            Autumn / Winter 2026
          </p>
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-serif italic text-white mb-10 tracking-wide">
            Forms of Silence
          </h1>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link 
              to="/products" 
              className="px-10 py-4 bg-white text-black text-[10px] font-semibold tracking-[0.2em] uppercase hover:bg-gray-200 transition-colors"
            >
              Explore Collection
            </Link>
            <Link 
              to="/journal" 
              className="px-10 py-4 border border-white/40 text-white text-[10px] font-semibold tracking-[0.2em] uppercase hover:bg-white/10 transition-colors"
            >
              The Lookbook
            </Link>
          </div>
        </div>
      </section>


      {/* ═══════════════════════════════════════════════════ */}
      {/* THE CURATED EDIT — Category cards */}
      {/* ═══════════════════════════════════════════════════ */}
      <section className="py-20 md:py-28 px-6 md:px-12 max-w-[1400px] mx-auto w-full">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-12 gap-4">
          <div>
            <h2 className="text-3xl md:text-4xl font-serif italic text-black dark:text-white mb-3 transition-colors">The Curated Edit</h2>
            <p className="text-sm text-gray-500 max-w-md leading-relaxed">
              A selection of pieces defined by their longevity and craftsmanship, designed to be the foundation of a modern wardrobe.
            </p>
          </div>
          <Link to="/products" className="text-[10px] font-semibold tracking-[0.2em] uppercase text-black dark:text-white border-b border-black dark:border-white pb-1 hover:text-gray-600 hover:border-gray-600 transition-colors whitespace-nowrap">
            View All Categories
          </Link>
        </div>

        {/* Category Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
          {/* New Arrivals Card */}
          <Link to="/new-arrivals" className="relative aspect-[4/3] bg-gray-100 dark:bg-gray-900 overflow-hidden group">
            <img 
              src="https://images.unsplash.com/photo-1620799140408-edc6dcb6d633?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80" 
              alt="New Arrivals" 
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
            />
            <div className="absolute inset-0 bg-black/20"></div>
            <div className="absolute bottom-6 left-6 md:bottom-8 md:left-8">
              <h3 className="text-2xl md:text-3xl font-serif italic text-white mb-1">New Arrivals</h3>
              <p className="text-[10px] tracking-[0.2em] uppercase text-white/70">Discover Latest Drops</p>
            </div>
          </Link>

          {/* Essentials Card */}
          <Link to="/products" className="relative aspect-[4/3] bg-gray-100 dark:bg-gray-900 overflow-hidden group">
            <img 
              src="https://images.unsplash.com/photo-1564859228273-274232fdb516?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80" 
              alt="Essentials" 
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
            />
            <div className="absolute inset-0 bg-black/20"></div>
            <div className="absolute bottom-6 left-6 md:bottom-8 md:left-8">
              <h3 className="text-2xl md:text-3xl font-serif italic text-white mb-1">Essentials</h3>
              <p className="text-[10px] tracking-[0.2em] uppercase text-white/70">Core Collection</p>
            </div>
          </Link>
        </div>

        {/* Archive Banner */}
        <Link to="/archive" className="relative block w-full aspect-[16/5] md:aspect-[16/4] bg-gray-100 dark:bg-gray-900 overflow-hidden group">
          <img 
            src="https://images.unsplash.com/photo-1489987707025-afc232f7ea0f?ixlib=rb-4.0.3&auto=format&fit=crop&w=2000&q=80" 
            alt="The Archive" 
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
          />
          <div className="absolute inset-0 bg-black/30"></div>
          <div className="absolute inset-0 flex flex-col items-center justify-center">
            <h3 className="text-3xl md:text-4xl font-serif italic text-white mb-2">The Archive</h3>
            <p className="text-[10px] tracking-[0.2em] uppercase text-white/70">Past Seasons & Prototypes</p>
          </div>
        </Link>
      </section>


      {/* ═══════════════════════════════════════════════════ */}
      {/* PHILOSOPHY SECTION */}
      {/* ═══════════════════════════════════════════════════ */}
      <section className="py-20 md:py-28 px-6 md:px-12 bg-white dark:bg-[#121212] transition-colors duration-300">
        <div className="max-w-[1400px] mx-auto grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-20 items-center">
          {/* Left: Text */}
          <div>
            <span className="inline-block border border-black dark:border-white text-[10px] font-semibold tracking-[0.2em] uppercase px-4 py-2 mb-8 text-black dark:text-white transition-colors">
              Philosophy
            </span>
            <h2 className="text-3xl md:text-4xl font-serif text-black dark:text-white leading-snug mb-10 transition-colors">
              Sustainability through <br />
              <em>Craftsmanship</em> and intentionality.
            </h2>

            <div className="space-y-8 mb-10">
              <div className="flex gap-4">
                <span className="text-xs text-gray-400 font-medium mt-1">01</span>
                <div>
                  <h4 className="text-sm font-semibold tracking-wide text-black dark:text-white mb-2 transition-colors">Traceable Sourcing</h4>
                  <p className="text-sm text-gray-500 leading-relaxed">
                    Every fiber has a story. We partner only with mills that share our commitment to ethical production and environmental stewardship.
                  </p>
                </div>
              </div>

              <div className="flex gap-4">
                <span className="text-xs text-gray-400 font-medium mt-1">02</span>
                <div>
                  <h4 className="text-sm font-semibold tracking-wide text-black dark:text-white mb-2 transition-colors">Artisanal Precision</h4>
                  <p className="text-sm text-gray-500 leading-relaxed">
                    Our garments are constructed by master tailors using techniques passed down through generations, ensuring each piece lasts a lifetime.
                  </p>
                </div>
              </div>
            </div>

            <Link to="/journal" className="inline-flex items-center gap-2 text-[10px] font-semibold tracking-[0.2em] uppercase text-black dark:text-white hover:text-gray-600 dark:hover:text-gray-400 transition-colors">
              Read Our Journal
              <span className="text-lg">→</span>
            </Link>
          </div>

          {/* Right: Image */}
          <div className="relative">
            <div className="aspect-[3/4] bg-gray-100 dark:bg-gray-900 overflow-hidden">
              <img 
                src="https://images.unsplash.com/photo-1558171813-4c088753af8f?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" 
                alt="Craftsmanship" 
                className="w-full h-full object-cover"
              />
            </div>
            <div className="absolute bottom-6 left-6 bg-black text-white px-5 py-4 text-center">
              <p className="text-[9px] tracking-[0.2em] uppercase text-gray-400 mb-1">Established</p>
              <p className="text-sm font-serif tracking-wider">MMXXV</p>
              <p className="text-[9px] tracking-[0.2em] uppercase text-gray-400 mt-1">Phnom Penh</p>
            </div>
          </div>
        </div>
      </section>




    </div>
  );
};

export default Home;

import React from 'react';
import { Link } from 'react-router-dom';

const Footer = () => {
  return (
    <footer className="bg-[#fcfcfc] dark:bg-[#121212] border-t border-gray-100 dark:border-gray-800 pt-16 pb-10 px-6 md:px-12 mt-auto transition-colors duration-300">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-8">
        
        {/* Brand Column */}
        <div className="col-span-1">
          <Link to="/" className="text-xl font-serif tracking-widest uppercase text-black dark:text-white mb-6 block transition-colors">
            Khmer Store
          </Link>
          <p className="text-sm text-gray-500 leading-relaxed pr-4">
            Curating a life of restraint and quiet luxury through intentional design and artisanal craft.
          </p>
        </div>

        {/* Assistance Column */}
        <div className="col-span-1">
          <h3 className="text-xs font-semibold tracking-widest uppercase text-black dark:text-white mb-4 transition-colors">Assistance</h3>
          <ul className="space-y-3">
            <li><Link to="#" className="text-sm text-gray-500 hover:text-black dark:hover:text-white transition-colors">Shipping & Returns</Link></li>
            <li><Link to="#" className="text-sm text-gray-500 hover:text-black dark:hover:text-white transition-colors">Store Locator</Link></li>
            <li><Link to="#" className="text-sm text-gray-500 hover:text-black dark:hover:text-white transition-colors">Size Guide</Link></li>
            <li><Link to="#" className="text-sm text-gray-500 hover:text-black dark:hover:text-white transition-colors">Contact</Link></li>
            
          </ul>
        </div>

        {/* Developer Column */}
        <div className="col-span-1">
          <h3 className="text-xs font-semibold tracking-widest uppercase text-black dark:text-white mb-4 transition-colors">Developer</h3>
          <ul className="space-y-3">
            <li>
              <a 
                href='https://web.facebook.com/phirum.pon.2025' 
                target="_blank" 
                rel="noopener noreferrer" 
                className="text-sm text-[#1877F2] transition-colors flex items-center gap-2"
              >
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                  <path fillRule="evenodd" d="M22 12c0-5.523-4.477-10-10-10S2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.878v-6.987h-2.54V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33v6.988C18.343 21.128 22 16.991 22 12z" clipRule="evenodd" />
                </svg>
                <span className='text-gray-500 hover:text-[#1877F2] transition-colors'>facebook</span>
              </a>
            </li>
            <li>
              <a 
                href='https://t.me/phirumpon' 
                target="_blank" 
                rel="noopener noreferrer" 
                className="text-sm text-[#0088cc] transition-colors flex items-center gap-2"
              >
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M11.944 0A12 12 0 0 0 0 12a12 12 0 0 0 12 12 12 12 0 0 0 12-12A12 12 0 0 0 12 0a12 12 0 0 0-.056 0zm4.962 7.224c.1-.002.321.023.465.14a.506.506 0 0 1 .171.325c.016.093.036.306.02.472-.18 1.898-.962 6.502-1.36 8.627-.168.9-.499 1.201-.82 1.233-.696.065-1.225-.46-1.9-.902-1.056-.693-1.653-1.124-2.678-1.8-1.185-.78-.417-1.21.258-1.91.177-.184 3.247-2.977 3.307-3.23.007-.032.014-.15-.056-.212s-.174-.041-.249-.024c-.106.024-1.793 1.14-5.061 3.345-.48.33-.913.49-1.302.48-.428-.008-1.252-.241-1.865-.44-.752-.245-1.349-.374-1.297-.789.027-.216.325-.437.893-.663 3.498-1.524 5.83-2.529 6.998-3.014 3.332-1.386 4.025-1.627 4.476-1.635z"/>
                </svg>
                <span className='text-gray-500 hover:text-[#0088cc] transition-colors'>Telegram</span>
              </a>
            </li>
          </ul>
        </div>
        

        {/* Newsletter Column */}
        <div className="col-span-1">
          <h3 className="text-xs font-semibold tracking-widest uppercase text-black dark:text-white mb-4 transition-colors">Newsletter</h3>
          <form className="relative border-b border-gray-300 dark:border-gray-700 pb-2 flex items-center transition-colors">
            <input 
              type="email" 
              placeholder="ENTER YOUR EMAIL" 
              className="w-full bg-transparent text-sm text-black dark:text-white placeholder-gray-400 dark:placeholder-gray-600 focus:outline-none transition-colors"
            />
            <button type="submit" className="text-xs font-medium tracking-widest uppercase text-black dark:text-white hover:text-gray-500 dark:hover:text-gray-400 transition-colors">
              Join
            </button>
          </form>
        </div>
      </div>

      {/* Copyright */}
      <div className="mt-24 text-center">
        <p className="text-[10px] tracking-widest uppercase text-gray-400">
          &copy; {new Date().getFullYear()} Khmer Store. All rights reserved.
        </p>
      </div>
    </footer>
  );
};

export default Footer;
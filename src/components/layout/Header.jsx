import React, { useState } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { ShoppingBag, User, Menu, X, Moon, Sun } from 'lucide-react';
import { useCart } from '../../context/CartContext';
import { useAuth } from '../../context/AuthContext';
import { useTheme } from '../../context/ThemeContext';
const navbar = [
    {
        name: 'Collections',
        path: '/products'
    },
    {
        name: 'New Arrivals',
        path: '/new-arrivals'
    },
    {
        name: 'Archive',
        path: '/archive'
    },
    {
        name: 'Journal',
        path: '/journal'
    }
];

const Header = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const { totalItems } = useCart();
  const { isAuthenticated, logout, user } = useAuth();
  const { theme, toggleTheme } = useTheme();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <header className="relative w-full bg-white dark:bg-[#121212] z-50 border-b border-gray-100 dark:border-gray-800 sticky top-0 transition-colors duration-300">
        <div className="flex items-center justify-between py-5 px-6 md:px-12">
            
            {/* LEFT SECTION: Hamburger (Mobile) OR Logo (Desktop) */}
            <div className="flex items-center w-1/3">
                {/* Mobile Hamburger */}
                <button 
                    className="lg:hidden text-gray-800 dark:text-gray-200 hover:text-black dark:hover:text-white focus:outline-none bg-transparent -ml-2 p-2 transition-colors"
                    onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                    aria-label="Toggle mobile menu"
                >
                    {isMobileMenuOpen ? (
                        <X strokeWidth={1.2} size={26} />
                    ) : (
                        <Menu strokeWidth={1.2} size={26} />
                    )}
                </button>

                {/* Desktop Logo */}
                <Link to="/" className="hidden lg:block text-2xl font-serif tracking-widest uppercase text-black dark:text-white transition-colors">
                    Khmer Store
                </Link>
            </div>

            {/* CENTER SECTION: Logo (Mobile) OR Navigation (Desktop) */}
            <div className="flex justify-center items-center w-1/3">
                {/* Mobile Logo (Perfectly Centered) */}
                <Link to="/" className="lg:hidden text-lg font-serif tracking-widest uppercase text-black dark:text-white whitespace-nowrap transition-colors">
                    Khmer Store
                </Link>

                {/* Desktop Navigation */}
                <nav className="hidden lg:flex space-x-6 xl:space-x-10">
                    {navbar.map((item, index) => (
                        <NavLink 
                            key={item.id || index} 
                            to={item.path}
                            className={({ isActive }) => 
                                `text-xs font-medium tracking-[0.15em] uppercase transition-colors hover:text-black dark:hover:text-white ${
                                    isActive ? 'text-black dark:text-white' : 'text-gray-400 dark:text-gray-500'
                                }`
                            }
                        >
                            {item.name}
                        </NavLink>
                    ))}
                </nav>
            </div>

            {/* RIGHT SECTION: Icons (Desktop & Mobile) */}
            <div className="flex items-center justify-end space-x-4 lg:space-x-6 w-1/3">
                <button 
                  onClick={toggleTheme} 
                  className="text-gray-800 dark:text-gray-200 hover:text-black dark:hover:text-white focus:outline-none bg-transparent transition-colors"
                  aria-label="Toggle theme"
                >
                  {theme === 'dark' ? <Sun strokeWidth={1.2} size={22} /> : <Moon strokeWidth={1.2} size={22} />}
                </button>
                {isAuthenticated ? (
                  <div className="hidden lg:flex items-center space-x-4">
                    {user?.picture && (
                       <img src={user.picture} alt="Profile" referrerPolicy="no-referrer" className="w-7 h-7 rounded-full border border-gray-200 dark:border-gray-700 shadow-sm" />
                    )}
                    <button onClick={handleLogout} className="text-[10px] font-semibold tracking-[0.15em] uppercase text-gray-500 dark:text-gray-400 hover:text-black dark:hover:text-white transition-colors mt-1">
                      Logout
                    </button>
                  </div>
                ) : (
                  <Link to="/login" className="hidden lg:block text-gray-800 dark:text-gray-200 hover:text-black dark:hover:text-white focus:outline-none bg-transparent transition-colors">
                      <User strokeWidth={1.2} size={22} />
                  </Link>
                )}
                <Link to="/cart" className="relative flex items-center text-gray-800 dark:text-gray-200 hover:text-black dark:hover:text-white focus:outline-none -mr-2 p-2 transition-colors">
                    <ShoppingBag strokeWidth={1.2} size={24} />
                    {totalItems > 0 && (
                      <span className="absolute bottom-1 right-1 bg-black dark:bg-white text-white dark:text-black text-[10px] w-4 h-4 rounded-full flex items-center justify-center transition-colors">
                        {totalItems}
                      </span>
                    )}
                </Link>
            </div>
        </div>

        {/* MOBILE MENU DROPDOWN */}
        {isMobileMenuOpen && (
            <>
                {/* Backdrop */}
                <div 
                    className="absolute top-full left-0 w-full h-screen bg-black/40 z-30 lg:hidden transition-opacity"
                    onClick={() => setIsMobileMenuOpen(false)}
                ></div>

                <div className="absolute top-full left-0 w-full md:w-[45%] h-screen bg-white dark:bg-[#121212] pt-2 pb-24 px-6 md:px-10 flex flex-col items-start justify-start lg:hidden z-40 border-r border-gray-100 dark:border-gray-800 shadow-2xl overflow-y-auto transition-colors duration-300">
                    {navbar.map((item, index) => (
                        <NavLink 
                            key={item.id || index} 
                            to={item.path}
                            onClick={() => setIsMobileMenuOpen(false)}
                            className={({ isActive }) => 
                                `w-full py-5 text-xl md:text-2xl font-serif tracking-[0.15em] uppercase transition-all duration-300 ${
                                    isActive ? 'text-black dark:text-white' : 'text-gray-400 dark:text-gray-500 hover:text-black dark:hover:text-white'
                                }`
                            }
                        >
                            {item.name}
                        </NavLink>
                    ))}
                    
                    <div className="w-full h-[1px] bg-gray-100 dark:bg-gray-800 my-2 transition-colors"></div>
                    
                    {isAuthenticated ? (
                      <button 
                          onClick={() => { setIsMobileMenuOpen(false); handleLogout(); }}
                          className="w-full text-left py-5 text-sm md:text-base font-medium tracking-[0.2em] uppercase text-gray-500 dark:text-gray-400 hover:text-black dark:hover:text-white transition-all duration-300"
                      >
                          Logout
                      </button>
                    ) : (
                      <Link 
                          to="/login"
                          onClick={() => setIsMobileMenuOpen(false)}
                          className="w-full py-5 text-sm md:text-base font-medium tracking-[0.2em] uppercase text-gray-500 dark:text-gray-400 hover:text-black dark:hover:text-white transition-all duration-300"
                      >
                          Account
                      </Link>
                    )}
                </div>
            </>
        )}
    </header>
  );
};

export default Header;
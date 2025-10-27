import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { 
  ShoppingCart, 
  User, 
  Menu, 
  X, 
  Search, 
  ChevronDown,
  LogOut,
  Settings,
  Package
} from 'lucide-react';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isUserMenuOpen, setIsUserMenuOpen] = useState(false);
  const { getItemCount } = useCart();
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    setIsUserMenuOpen(false);
    navigate('/');
  };

  return (
    
    <nav className="bg-gradient-to-r from-amber-500 to-amber-600 text-white shadow-lg relative z-500">
      <div className="">
        <div className="flex items-center justify-between px-6 py-4 max-w-screen-xl mx-auto">
          {/* Logo */}
          <Link to="/" className="flex items-center space-x-2 no-underlinem">
            <div className="">
              <span className="text-5xl font-bold font-lato">Emjay</span>
            </div>

            <span className=" ">Submarine</span>
          </Link>
          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            <Link to="/" className="text-white hover:text-yellow-300 transition-all duration-300 font-semibold hover:scale-100 transform no-underline">
              Home
            </Link>
            <Link to="/products" className="text-white hover:text-yellow-300 transition-all duration-300 font-semibold hover:scale-100 transform no-underline">
              Products
            </Link>
            <Link to="/about" className="text-white hover:text-yellow-300 transition-all duration-300 font-semibold hover:scale-110 transform no-underline">
              About
            </Link>
            <Link to="/contact" className="text-white hover:text-yellow-300 transition-all duration-300 font-semibold hover:scale-110 transform no-underline">
              Contact
            </Link>
          </div>

          {/* Search Bar */}
          <div className="hidden lg:flex items-center flex-1 max-w-md mx-8">
            <div className="relative w-full">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-white hover:text-yellow-400 w-5 h-5" />
              <input
                type="text"
                placeholder="Search submarines..."
                className="w-full pl-10 pr-4 py-3 border-2 border-transparent rounded-full focus:ring-4 focus:ring-yellow-300 focus:border-yellow-400 bg-white/90 backdrop-blur-sm shadow-lg"
              />
            </div>
          </div>

          {/* Right side icons */}
          <div className="flex items-center space-x-4">
            {/* Cart */}
            <Link to="/cart" className="relative p-3 text-white hover:text-yellow-300 transition-all duration-300 transform hover:scale-110">
              <ShoppingCart className="w-6 h-6" />
              {getItemCount() > 0 && (
                <span className="absolute -top-1 -right-1 bg-gradient-to-r from-red-500 to-pink-600 text-white text-xs rounded-full w-6 h-6 flex items-center justify-center font-bold shadow-lg animate-pulse">
                  {getItemCount()}
                </span>
              )}
            </Link>

            {/* User Menu */}
            {user ? (
              <div className="relative">
                <button
                  onClick={() => setIsUserMenuOpen(!isUserMenuOpen)}
                  className="flex items-center space-x-2 p-2 rounded-xl hover:bg-white/20 transition-all duration-300 transform hover:scale-105"
                >
                  <img
                    src={user.avatar}
                    alt={user.name}
                    className="w-8 h-8 rounded-full border-2 border-yellow-300 shadow-lg"
                  />
                  <span className="hidden sm:block text-white font-semibold">{user.name}</span>
                  <ChevronDown className="w-4 h-4 text-yellow-300" />
                </button>

                {isUserMenuOpen && (
                  <div className="absolute right-0 mt-2 w-56 bg-white rounded-2xl shadow-2xl border-2 border-purple-200 py-2 z-50">
                    <Link
                      to="/profile"
                      className="flex items-center px-4 py-3 text-gray-700 hover:bg-gradient-to-r hover:from-purple-50 hover:to-pink-50 transition-all duration-300"
                      onClick={() => setIsUserMenuOpen(false)}
                    >
                      <User className="w-5 h-5 mr-3 text-purple-600" />
                      <span className="font-semibold">Profile</span>
                    </Link>
                    <Link
                      to="/orders"
                      className="flex items-center px-4 py-3 text-gray-700 hover:bg-gradient-to-r hover:from-purple-50 hover:to-pink-50 transition-all duration-300"
                      onClick={() => setIsUserMenuOpen(false)}
>
                      <Package className="w-5 h-5 mr-3 text-pink-600" />
                      <span className="font-semibold">Orders</span>
                    </Link>
                    <Link
                      to="/profile"
                      className="flex items-center px-4 py-3 text-gray-700 hover:bg-gradient-to-r hover:from-purple-50 hover:to-pink-50 transition-all duration-300"
                      onClick={() => setIsUserMenuOpen(false)}
                    >
                      <Settings className="w-5 h-5 mr-3 text-orange-600" />
                      <span className="font-semibold">Settings</span>
                    </Link>
                    <hr className="my-2 border-purple-200" />
                    <button
                      onClick={handleLogout}
                      className="flex items-center w-full px-4 py-3 text-gray-700 hover:bg-gradient-to-r hover:from-red-50 hover:to-pink-50 transition-all duration-300"
                    >
                      <LogOut className="w-5 h-5 mr-3 text-red-600" />
                      <span className="font-semibold">Logout</span>
                    </button>
                  </div>
                )}
              </div>
            ) : (
              <div className="hidden sm:flex items-center space-x-4">
                <Link
                  to="/login"
                  className="text-white hover:text-yellow-300 transition-all duration-300 font-semibold hover:scale-110 transform"
                >
                  Login
                </Link>
                <Link
                  to="/register"
                  className="bg-gradient-to-r from-yellow-400 to-orange-500 hover:from-yellow-500 hover:to-orange-600 text-gray-900 px-6 py-3 rounded-full font-bold transition-all transform hover:scale-105 shadow-lg"
                >
                  Sign Up
                </Link>
              </div>
            )}

            {/* Mobile menu button */}
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="md:hidden p-2 text-white hover:text-yellow-300 transition-all duration-300 transform hover:scale-110"
            >
              {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Search */}
        <div className="lg:hidden mb-4">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
            <input
              type="text"
              placeholder="Search submarines..."
              className="w-full pl-10 pr-4 py-3 border-2 border-transparent rounded-full focus:ring-4 focus:ring-yellow-300 focus:border-yellow-400 bg-white/90 backdrop-blur-sm shadow-lg"
            />
          </div>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div className="md:hidden py-4 border-t-2 border-yellow-400">
            <div className="flex flex-col space-y-4">
              <Link
                to="/"
                className="text-white hover:text-yellow-300 transition-all duration-300 font-semibold hover:scale-105 transform"
                onClick={() => setIsMenuOpen(false)}
              >
                Home
              </Link>
              <Link
                to="/products"
                className="text-white hover:text-yellow-300 transition-all duration-300 font-semibold hover:scale-105 transform"
                onClick={() => setIsMenuOpen(false)}
              >
                Products
              </Link>
              <Link
                to="/about"
                className="text-white hover:text-yellow-300 transition-all duration-300 font-semibold hover:scale-105 transform"
                onClick={() => setIsMenuOpen(false)}
              >
                About
              </Link>
              <Link
                to="/contact"
                className="text-white hover:text-yellow-300 transition-all duration-300 font-semibold hover:scale-105 transform"
                onClick={() => setIsMenuOpen(false)}
              >
                Contact
              </Link>
              {!user && (
                <>
                  <Link
                    to="/login"
                    className="text-white hover:text-yellow-300 transition-all duration-300 font-semibold hover:scale-105 transform"
                    onClick={() => setIsMenuOpen(false)}
                  >
                    Login
                  </Link>
                  <Link
                    to="/register"
                    className="bg-gradient-to-r from-yellow-400 to-orange-500 hover:from-yellow-500 hover:to-orange-600 text-gray-900 px-6 py-3 rounded-full font-bold transition-all transform hover:scale-105 shadow-lg text-center"
                    onClick={() => setIsMenuOpen(false)}
                  >
                    Sign Up
                  </Link>
                </>
              )}
            </div>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar; 
import React, { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { Menu, X, Phone, ChevronRight } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

const Navbar = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();
  const { isAuthenticated, logout } = useAuth();

  const navLinks = [
    { name: 'Accueil', path: '/' },
    { name: 'Secteurs', path: '/secteurs' },
    { name: 'Services', path: '/services' },
    { name: 'À propos', path: '/a-propos' },
    { name: 'Contact', path: '/contact' },
  ];

  const isActive = (path) => location.pathname === path;

  const handleLogout = () => {
    logout();
    navigate('/');
    setMobileMenuOpen(false);
  };

  return (
    <>
      <nav className="fixed top-0 left-0 right-0 z-50 glass" data-testid="navbar">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-20">
            {/* Logo */}
            <Link to="/" className="flex items-center gap-3" data-testid="logo-link">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-violet-600 to-teal-500 flex items-center justify-center">
                <span className="text-white font-bold text-lg">E</span>
              </div>
              <span className="text-xl font-bold text-slate-900">EVS Services</span>
            </Link>

            {/* Desktop Navigation */}
            <div className="hidden lg:flex items-center gap-8">
              {navLinks.map((link) => (
                <Link
                  key={link.path}
                  to={link.path}
                  className={`nav-link ${isActive(link.path) ? 'active' : ''}`}
                  data-testid={`nav-${link.name.toLowerCase().replace(/\s/g, '-')}`}
                >
                  {link.name}
                </Link>
              ))}
            </div>

            {/* Desktop CTA */}
            <div className="hidden lg:flex items-center gap-4">
              <a
                href="tel:+33184160305"
                className="flex items-center gap-2 text-slate-600 hover:text-slate-900 transition-colors"
                data-testid="phone-link"
              >
                <Phone size={18} strokeWidth={1.5} />
                <span className="font-medium">01 84 16 03 05</span>
              </a>
              
              {isAuthenticated ? (
                <>
                  <Link
                    to="/extranet"
                    className="btn-secondary text-sm py-3 px-6"
                    data-testid="extranet-btn"
                  >
                    Mon Espace
                  </Link>
                  <button
                    onClick={handleLogout}
                    className="text-slate-500 hover:text-slate-700 text-sm font-medium"
                    data-testid="logout-btn"
                  >
                    Déconnexion
                  </button>
                </>
              ) : (
                <Link
                  to="/extranet/login"
                  className="btn-secondary text-sm py-3 px-6"
                  data-testid="login-btn"
                >
                  Espace Client
                </Link>
              )}
              
              <Link
                to="/contact"
                className="btn-primary text-sm py-3 px-6 flex items-center gap-2"
                data-testid="devis-btn"
              >
                Devis gratuit
                <ChevronRight size={16} strokeWidth={2} />
              </Link>
            </div>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="lg:hidden p-2 rounded-lg hover:bg-slate-100 transition-colors"
              data-testid="mobile-menu-toggle"
            >
              {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile Menu Overlay */}
      {mobileMenuOpen && (
        <div 
          className="fixed inset-0 bg-black/50 z-40 lg:hidden"
          onClick={() => setMobileMenuOpen(false)}
        />
      )}

      {/* Mobile Menu */}
      <div className={`mobile-menu lg:hidden ${mobileMenuOpen ? 'open' : ''}`} data-testid="mobile-menu">
        <div className="p-6">
          <div className="flex items-center justify-between mb-8">
            <span className="text-xl font-bold text-slate-900">Menu</span>
            <button
              onClick={() => setMobileMenuOpen(false)}
              className="p-2 rounded-lg hover:bg-slate-100"
            >
              <X size={24} />
            </button>
          </div>

          <div className="flex flex-col gap-2">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                onClick={() => setMobileMenuOpen(false)}
                className={`py-3 px-4 rounded-xl font-medium transition-colors ${
                  isActive(link.path)
                    ? 'bg-violet-50 text-violet-600'
                    : 'text-slate-600 hover:bg-slate-50'
                }`}
              >
                {link.name}
              </Link>
            ))}
          </div>

          <div className="mt-8 pt-8 border-t border-slate-100">
            {isAuthenticated ? (
              <div className="flex flex-col gap-3">
                <Link
                  to="/extranet"
                  onClick={() => setMobileMenuOpen(false)}
                  className="btn-secondary text-center"
                >
                  Mon Espace Client
                </Link>
                <button
                  onClick={handleLogout}
                  className="text-slate-500 hover:text-slate-700 font-medium py-2"
                >
                  Déconnexion
                </button>
              </div>
            ) : (
              <Link
                to="/extranet/login"
                onClick={() => setMobileMenuOpen(false)}
                className="btn-secondary text-center block mb-3"
              >
                Espace Client
              </Link>
            )}
            
            <Link
              to="/contact"
              onClick={() => setMobileMenuOpen(false)}
              className="btn-primary text-center block w-full mt-3"
            >
              Devis gratuit
            </Link>

            <a
              href="tel:+33184160305"
              className="flex items-center justify-center gap-2 mt-6 text-slate-600"
            >
              <Phone size={18} />
              <span className="font-medium">01 84 16 03 05</span>
            </a>
          </div>
        </div>
      </div>
    </>
  );
};

export default Navbar;

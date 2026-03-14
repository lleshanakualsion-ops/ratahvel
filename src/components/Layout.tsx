import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, Instagram, Facebook, Mail, Phone, MapPin } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export const Header = () => {
  const [isOpen, setIsOpen] = React.useState(false);
  const location = useLocation();

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'About', path: '/about' },
    { name: 'Rooms', path: '/rooms' },
    { name: 'Spa', path: '/spa' },
    { name: 'Dining', path: '/dining' },
    { name: 'Activities', path: '/activities' },
    { name: 'Gallery', path: '/gallery' },
    { name: 'Reviews', path: '/reviews' },
    { name: 'Contact', path: '/contact' },
  ];

  return (
    <header className="fixed top-0 left-0 right-0 z-50 glass-nav">
      <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
        <Link to="/" className="text-2xl font-serif tracking-widest text-alpine-green font-bold">
          RATHVEL
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden lg:flex items-center space-x-8">
          {navLinks.map((link) => (
            <Link
              key={link.path}
              to={link.path}
              className={`text-sm uppercase tracking-widest transition-colors hover:text-alpine-wood ${
                location.pathname === link.path ? 'text-alpine-wood font-semibold' : 'text-alpine-green'
              }`}
            >
              {link.name}
            </Link>
          ))}
          <Link to="/contact" className="btn-primary py-2 px-6 text-xs tracking-widest">
            BOOK NOW
          </Link>
        </nav>

        {/* Mobile Menu Toggle */}
        <button className="lg:hidden text-alpine-green" onClick={() => setIsOpen(!isOpen)}>
          {isOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* Mobile Nav */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="lg:hidden absolute top-20 left-0 right-0 bg-alpine-snow border-b border-alpine-green/10 p-6 flex flex-col space-y-4"
          >
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                onClick={() => setIsOpen(false)}
                className="text-lg font-serif text-alpine-green hover:text-alpine-wood"
              >
                {link.name}
              </Link>
            ))}
            <Link
              to="/contact"
              onClick={() => setIsOpen(false)}
              className="btn-primary text-center"
            >
              BOOK NOW
            </Link>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};

export const Footer = () => {
  return (
    <footer className="bg-alpine-green text-alpine-snow pt-20 pb-10">
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
        <div className="space-y-6">
          <h3 className="text-2xl font-serif tracking-widest font-bold">RATHVEL</h3>
          <p className="text-alpine-mist/70 text-sm leading-relaxed">
            A luxury mountain retreat in the Swiss Prealps offering relaxation, alpine adventures, and wellness experiences since 1920.
          </p>
          <div className="flex space-x-4">
            <Instagram className="cursor-pointer hover:text-alpine-wood transition-colors" size={20} />
            <Facebook className="cursor-pointer hover:text-alpine-wood transition-colors" size={20} />
          </div>
        </div>

        <div className="space-y-6">
          <h4 className="text-lg font-serif font-semibold">Contact Us</h4>
          <ul className="space-y-4 text-sm text-alpine-mist/70">
            <li className="flex items-start space-x-3">
              <MapPin size={18} className="mt-0.5" />
              <span>Rathvel Village, Canton Fribourg, Switzerland</span>
            </li>
            <li className="flex items-center space-x-3">
              <Phone size={18} />
              <span>+41 26 555 9821</span>
            </li>
            <li className="flex items-center space-x-3">
              <Mail size={18} />
              <span>info@rathvelalpine.ch</span>
            </li>
          </ul>
        </div>

        <div className="space-y-6">
          <h4 className="text-lg font-serif font-semibold">Quick Links</h4>
          <ul className="space-y-2 text-sm text-alpine-mist/70">
            <li><Link to="/rooms" className="hover:text-alpine-wood">Rooms & Suites</Link></li>
            <li><Link to="/spa" className="hover:text-alpine-wood">Spa & Wellness</Link></li>
            <li><Link to="/dining" className="hover:text-alpine-wood">Restaurant & Bar</Link></li>
            <li><Link to="/activities" className="hover:text-alpine-wood">Activities</Link></li>
          </ul>
        </div>

        <div className="space-y-6">
          <h4 className="text-lg font-serif font-semibold">Newsletter</h4>
          <p className="text-sm text-alpine-mist/70">Subscribe to receive updates and special offers.</p>
          <form 
            className="flex" 
            onSubmit={(e) => {
              e.preventDefault();
              alert('Thank you for subscribing to our newsletter!');
              (e.target as HTMLFormElement).reset();
            }}
          >
            <input
              type="email"
              required
              placeholder="Your email"
              className="bg-transparent border-b border-alpine-mist/30 py-2 flex-grow focus:outline-none focus:border-alpine-wood transition-colors"
            />
            <button type="submit" className="ml-4 text-alpine-wood uppercase text-xs tracking-widest font-bold hover:text-alpine-snow transition-colors">Join</button>
          </form>
        </div>
      </div>
      <div className="max-w-7xl mx-auto px-6 mt-20 pt-8 border-t border-alpine-mist/10 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-alpine-mist/40 uppercase tracking-widest">
        <span>&copy; {new Date().getFullYear()} Rathvel Alpine Resort & Spa. All rights reserved.</span>
        <span>
          Designed by{' '}
          <a 
            href="https://instagram.com/alsion.ll" 
            target="_blank" 
            rel="noopener noreferrer"
            className="text-alpine-wood hover:text-alpine-snow transition-colors"
          >
            Alsion Lleshanaku
          </a>
        </span>
      </div>
    </footer>
  );
};

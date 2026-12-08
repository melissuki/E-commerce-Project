import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Search, ShoppingCart, Heart, Menu, X, User, Phone, Mail } from 'lucide-react';


const menuLinks = [
  { label: 'Home', to: '/' },
  { label: 'Shop', to: '/shop' },
  { label: 'About', to: '/about' },
  { label: 'Team', to: '/team' },
  { label: 'Contact', to: '/contact' },
];

export default function Header() {

    const [isMenuOpen, setIsMenuOpen] = useState(false);

    return (
        <header className='flex flex-col w-full bg-white'>
            <div className="hidden md:flex justify-between items-center bg-dark text-white text-sm font-bold px-8 py-3">
        <div className="flex items-center gap-6">
          <span className="flex items-center gap-2">
            <Phone size={16} /> (225) 555-0118
          </span>
          <span className="flex items-center gap-2">
            <Mail size={16} /> michelle.rivera@example.com
          </span>
        </div>
        <p>Follow Us and get a chance to win 80% off</p>
        <p>Follow Us :</p>
      </div>

        <div className="flex justify-between items-center px-6 py-5 md:px-8">
        <Link to="/" className="text-2xl font-bold text-dark">
          Bandage
        </Link>

        <nav className="hidden md:flex items-center gap-5 text-sm font-bold text-muted">
          {menuLinks.map((link) => (
            <Link key={link.to} to={link.to} className="hover:text-primary">
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="hidden md:flex items-center gap-6 text-sm font-bold text-primary">
          <Link to="/login" className="flex items-center gap-1">
            <User size={16} /> Login / Register
          </Link>
          <Search size={16} className="cursor-pointer" />
          <ShoppingCart size={16} className="cursor-pointer" />
          <Heart size={16} className="cursor-pointer" />
        </div>

        <div className="flex md:hidden items-center gap-5 text-dark">
          <Search size={24} className="cursor-pointer" />
          <ShoppingCart size={24} className="cursor-pointer" />
          <button onClick={() => setIsMenuOpen(!isMenuOpen)} aria-label="Menüyü aç/kapat">
            {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {isMenuOpen && (
        <nav className="flex md:hidden flex-col items-center gap-8 py-10 text-3xl text-muted">
          {menuLinks.map((link) => (
            <Link key={link.to} to={link.to} onClick={() => setIsMenuOpen(false)}>
              {link.label}
            </Link>
          ))}
        </nav>
      )}
        </header>
    );
}
import { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Link, NavLink } from 'react-router-dom';
import { Search, ShoppingCart, Heart, Menu, X, User, Phone, Mail, LogOut, ChevronDown } from 'lucide-react';
import Gravatar from '../components/Gravatar';
import { logoutUser } from '../store/actions/clientActions';
import { getCategoryPath } from '../utils/categoryPath';

const menuLinks = [
  { label: 'Home', to: '/' },
  { label: 'Shop', to: '/shop' },
  { label: 'About', to: '/about' },
  { label: 'Team', to: '/team' },
  { label: 'Contact', to: '/contact' },
];

export default function Header() {

    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const user = useSelector((state) => state.client.user);
    const dispatch = useDispatch();
    const isLoggedIn = Boolean(user.email);
    const categories = useSelector((state) => state.product.categories);
    const womenCategories = categories.filter((category) => category.gender === 'k');
    const menCategories = categories.filter((category) => category.gender === 'e');

    return (
        <header className='flex flex-col w-full bg-white'>
            <div className="hidden md:flex justify-between items-center bg-dark text-white text-sm font-bold px-8 py-3">
        <div className="flex items-center gap-6">
          <span className="flex items-center gap-2">
            <Phone size={16} /> (534) 032-9626
          </span>
          <span className="flex items-center gap-2">
            <Mail size={14} /> melissukaya2004@gmail.com
          </span>
        </div>
        <p>Welcome back!</p>
        <p>Follow us:</p>
      </div>

        <div className="flex justify-between items-center px-6 py-5 md:px-8">
        <Link to="/" className="text-2xl font-bold text-dark">
          Bandage
        </Link>

        <nav className="hidden md:flex items-center gap-5 text-sm font-bold text-muted">
          {menuLinks.map((link) => 
            link.label === 'Shop' ? (
              <div key={link.to} className="relative group">
                <NavLink to={link.to} className="flex items-center gap-1 py-2 hover:text-primary" activeClassName="text-dark">
                  {link.label} <ChevronDown size={14} />
                </NavLink>

                <div className="absolute left-0 top-full z-20 hidden group-hover:flex gap-12 bg-white shadow-lg rounded p-6">
                  <div className="flex flex-col gap-3">
                    <h5 className="text-dark">Kadın</h5>
                    {womenCategories.map((category) => (
                      <Link key={category.id} to={getCategoryPath(category)} className="font-normal whitespace-nowrap hover:text-primary">
                        {category.title}
                      </Link>
                    ))}
                  </div>
                  <div className="flex flex-col gap-3">
                    <h5 className="text-dark">Erkek</h5>
                    {menCategories.map((category) => (
                      <Link key={category.id} to={getCategoryPath(category)} className="font-normal whitespace-nowrap hover:text-primary">
                        {category.title}
                      </Link>
                    ))}
                  </div>
                </div>
              </div>
            ) : (
              <NavLink key={link.to} to={link.to} exact={link.to === '/'}
                className="hover:text-primary"
                activeClassName="text-dark">
                {link.label}
              </NavLink>
            )
          )}
        </nav>

        <div className="hidden md:flex items-center gap-6 text-sm font-bold text-primary">
                    {isLoggedIn ? (
            <div className="flex items-center gap-2">
              <Gravatar email={user.email} size={28} />
              <span className="text-dark">{user.name}</span>
              <button onClick={() => dispatch(logoutUser())} aria-label="Çıkış yap" className="text-muted hover:text-danger">
                <LogOut size={16} />
              </button>
            </div>
          ) : (
            <div className="flex items-center gap-1">
              <User size={16} />
              <Link to="/login" className="hover:underline">
                Login
              </Link>
              /
              <Link to="/signup" className="hover:underline">
                Register
              </Link>
            </div>
          )}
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
            <NavLink key={link.to} to={link.to} exact={link.to === '/'}
              activeClassName="text-dark"
              onClick={() => setIsMenuOpen(false)}>
              {link.label}
            </NavLink>
          ))}
        </nav>
      )}
        </header>
    );
}
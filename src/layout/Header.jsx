import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Search, ShoppingCart, Heart, Menu, User } from 'lucide-react';


export default function Header() {

    const [isMenuOpen, setIsMenuOpen] = useState(false);

    return (
        <header className='flex flex-col w-full bg-white'>
            <div className='flex justify-between items-center p-6 md:px-8'>
                <Link to="/" className='text-2xl font-bold text-[##252B42]'>
                    Bandage
                </Link>

                <div className='flex items-center gap-4 md:hidden text-[#252B42]'>
                    <Search size={24} className='cursor-pointer' />
                    <ShoppingCart size={24} className='cursor-pointer' />
                    <Menu 
                    size={24}
                    onClick={() => setIsMenuOpen(!isMenuOpen)}
                    className='cursor-pointer' />
                </div>

                <nav className='hidden md:flex items-center gap-6 text-[##737373] font-bold'>

                </nav>
            </div>
        </header>
    );
}
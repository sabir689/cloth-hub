import React from 'react';
import { Search, User, Heart, ShoppingBag, Menu } from 'lucide-react';

const Navbar = () => {
    const navOptions = (
        <>
            <li><details><summary>Home</summary></details></li>
            <li><details><summary>Shop</summary></details></li>
            <li><details><summary>Products</summary></details></li>
            <li><details><summary>Pages</summary></details></li>
            <li><details><summary>Blog</summary></details></li>
            <li><a>Buy now</a></li>
        </>
    );

    return (
        <div className="navbar bg-white text-black px-4 md:px-10 sticky top-0 z-50 border-b border-gray-100">
            {/* Mobile Menu & Logo */}
            <div className="navbar-start">
                <div className="dropdown">
                    <div tabIndex={0} role="button" className="btn btn-ghost lg:hidden">
                        <Menu size={24} />
                    </div>
                    <ul tabIndex={0} className="menu menu-sm dropdown-content mt-3 z-[1] p-2 shadow bg-base-100 rounded-box w-52 uppercase font-medium">
                        {navOptions}
                    </ul>
                </div>
                <a className="text-2xl font-bold tracking-tighter cursor-pointer">
                    ecomus
                </a>
            </div>

            {/* Desktop Center Navigation */}
            <div className="navbar-center hidden lg:flex">
                <ul className="menu menu-horizontal px-1 gap-2 uppercase font-medium text-[13px]">
                    {navOptions}
                </ul>
            </div>

            {/* Icons Section */}
            <div className="navbar-end gap-2 md:gap-4">
                <button className="btn btn-ghost btn-circle btn-sm md:btn-md">
                    <Search size={20} strokeWidth={1.5} />
                </button>
                <button className="btn btn-ghost btn-circle btn-sm md:btn-md hidden sm:flex">
                    <User size={20} strokeWidth={1.5} />
                </button>
                
                {/* Wishlist Icon with Badge */}
                <div className="indicator">
                    <span className="indicator-item badge badge-error badge-xs text-white">0</span>
                    <button className="btn btn-ghost btn-circle btn-sm md:btn-md">
                        <Heart size={20} strokeWidth={1.5} />
                    </button>
                </div>

                {/* Cart Icon with Badge */}
                <div className="indicator">
                    <span className="indicator-item badge badge-error badge-xs text-white">0</span>
                    <button className="btn btn-ghost btn-circle btn-sm md:btn-md">
                        <ShoppingBag size={20} strokeWidth={1.5} />
                    </button>
                </div>
            </div>
        </div>
    );
};

export default Navbar;
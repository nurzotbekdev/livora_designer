'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useEffect, useState } from 'react';

import phoneCall from '@/public/phone-call.svg';

type NavLink = {
  label: string;
  href: string;
};

const navLink: NavLink[] = [
  { label: 'Home', href: '/' },
  { label: 'About', href: '#about' },
  { label: 'Expertise', href: '#expertise' },
  { label: 'Testimonials', href: '#testimonials' },
  { label: 'Faqs', href: '#faqs' },
  { label: 'Contact Us', href: '#contact' },
];

function Navbar() {
  const [mobileMenuOpen, setMobileOpen] = useState<boolean>(false);
  const [isFixed, setIsFixed] = useState<boolean>(false);

  useEffect(() => {
    const handleScroll = () => setIsFixed(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div
      className={`w-full transition-all py-3 duration-500 fixed top-0 left-0 z-50 fixed-nav ${
        isFixed ? 'bg-black' : 'bg-transparent'
      }`}
    >
      <div
        className={`w-full flex items-center justify-between transition-all duration-500 ${
          isFixed ? 'px-[6%] lg:px-[8%]' : 'px-[4%] lg:px-[6%]'
        }`}
      >
        {/*Desktop Logo*/}
        <Link
          href="/"
          className={`text-3xl lg:text-4xl font-bold Audiowide text-white`}
        >
          Liv<span className="text-(--prim-dark)">ora</span>
        </Link>

        {/*Desktop Nav */}
        <nav className="hidden lg:flex space-x-5 menu-link relative z-40">
          {navLink.map((link) => (
            <Link
              key={link.label}
              href={link.href}
              className="text-lg Rethink text-gray-200 hover:text-(--prim-dark)"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        {/*Right Icon */}
        <div className="flex items-center gap-5">
          <Link href="#" className="hidden md:flex gap-2 text-gray-300 group">
            <Image
              src={phoneCall}
              alt="phone-call"
              width={25}
              height={25}
              className="invert"
            />
            <span className="Rethink font-semibold group-hover:text-white">
              +998 (90) 451 78 41
            </span>
          </Link>

          <Link
            href="#contact"
            className="md:block hidden Rethink font-semibold px-4 py-2 bg-white text-black hover:bg-(--prim) hover:text-white rounded-full transition-all duration-300 cursor-pointer"
          >
            Get in Touch
          </Link>
        </div>

        {/*Mobile Menu Button */}
        <div className="lg:hidden flex items-center justify-between gap-4">
          <button
            onClick={() => setMobileOpen(!mobileMenuOpen)}
            className="text-2xl focus:outline-none"
          >
            <i className="ri-menu-line"></i>
          </button>
        </div>
      </div>

      {/*Mobile Menu */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-black border-t border-gray-500 mt-3 transition-all duration-500">
          <div className="flex flex-col px-[8%] py-3 space-y-1">
            {navLink.map((link) => (
              <Link
                key={link.label}
                href={link.href}
                className="block px-2 py-2 font-medium rounded-md text-gray-100"
                onClick={() => setMobileOpen(!mobileMenuOpen)}
              >
                {link.label}
              </Link>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

export default Navbar;

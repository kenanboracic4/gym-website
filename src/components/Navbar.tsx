import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ShoppingCartIcon, SearchIcon, MenuIcon, XIcon } from 'lucide-react';
export const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const toggleMenu = () => setIsMenuOpen(!isMenuOpen);
  return <motion.nav className="fixed top-0 left-0 right-0 z-50 bg-black bg-opacity-90 py-4 px-6 md:px-12" initial={{
    y: -100
  }} animate={{
    y: 0
  }} transition={{
    duration: 0.5
  }}>
      <div className="flex items-center justify-between">
        <div className="flex items-center">
          <motion.div className="text-xl md:text-2xl font-bold mr-2" whileHover={{
          scale: 1.05
        }}>
            <span className="text-yellow-500">FITNESS</span>{' '}
            <span className="text-white">CLUB</span>
          </motion.div>
        </div>
        {/* Desktop Menu */}
        <div className="hidden md:flex items-center space-x-8">
          <NavLink href="#" text="HOME" isActive={true} />
          <NavLink href="#services" text="STORE" />
          <NavLink href="#equipment" text="BLOGS" />
          <NavLink href="#pricing" text="ABOUT US" />
          <NavLink href="#contact" text="CONTACT US" />
        </div>
        <div className="flex items-center space-x-4">
          <motion.div whileHover={{
          scale: 1.1
        }}>
           
          </motion.div>
          <motion.div whileHover={{
          scale: 1.1
        }}>
            <SearchIcon className="h-6 w-6 text-white cursor-pointer" />
          </motion.div>
          <div className="md:hidden">
            <button onClick={toggleMenu}>
              {isMenuOpen ? <XIcon className="h-6 w-6 text-white" /> : <MenuIcon className="h-6 w-6 text-white" />}
            </button>
          </div>
        </div>
      </div>
      {/* Mobile Menu */}
      {isMenuOpen && <motion.div className="md:hidden mt-4 pb-4" initial={{
      opacity: 0,
      height: 0
    }} animate={{
      opacity: 1,
      height: 'auto'
    }} transition={{
      duration: 0.3
    }}>
          <div className="flex flex-col space-y-4">
            <NavLink href="#" text="HOME" isActive={true} isMobile />
            <NavLink href="#services" text="STORE" isMobile />
            <NavLink href="#equipment" text="BLOGS" isMobile />
            <NavLink href="#pricing" text="ABOUT US" isMobile />
            <NavLink href="#contact" text="CONTACT US" isMobile />
          </div>
        </motion.div>}
    </motion.nav>;
};
const NavLink = ({
  href,
  text,
  isActive = false,
  isMobile = false
}) => {
  return <motion.a href={href} className={`${isActive ? 'text-white' : 'text-gray-400'} ${isMobile ? 'block' : 'inline-block'} font-medium hover:text-white transition-colors`} whileHover={{
    scale: 1.05
  }}>
      {text}
    </motion.a>;
};
import React from 'react'
import logo from '../assets/logo.png'
import { FaBars, FaTimes } from 'react-icons/fa'
import { LINKS } from '../constants';
import { useState } from 'react';

const NavBar = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen)
  }

  const handleScroll = (event, targetId) => {
    event.preventDefault()
    const targetElement = document.getElementById(targetId)
    if (targetElement) {
      const offsetTop = targetElement.offsetTop - 80
      window.scrollTo({
        top: offsetTop,
        behavior: 'smooth'
      })
    }
    setIsMobileMenuOpen(false)
  }

  return (
    <nav className='fixed top-4 flex w-full  flex-col items-center z-20   justify-center  '>
      <div className='flex w-full items-center justify-between  overflow-y-hidden  p-4 m-2 backdrop-blur-lg  md:w-200         rounded-full  md:shadow-lg '>
        <img src={logo} alt="Logo"
          width={80}
          height={22}
        />
        <div className='hidden space-x-6 lg:flex'>
          {LINKS.map((link, index) => (
            <a
              key={index}
              href={`#${link.targetId}`}
              className={`text-sm ${index !== 0 ? "border-l-2  border-neutral-300/20 pl-4" : ""} hover:opacity-80`}
              onClick={(e) => handleScroll(e, link.targetId)}
            >
              {link.text}
            </a>
          ))}
        </div>
        <div className='lg:hidden'>
          <button onClick={toggleMobileMenu} className="cursor-pointer p-2 text-lg focus:outline-none">
            {isMobileMenuOpen ? <FaTimes /> : <FaBars />}
          </button>
        </div>
      </div>
      {isMobileMenuOpen && (
        <div className="md:w-200 w-full  rounded-lg  backdrop-blur-lg lg:hidden">
          {
            LINKS.map((link, index) => (
              <a
                key={index}
                href={`#${link.targetId}`}
                className="block   p-4  uppercase  tracking-tight"
                onClick={(e) => handleScroll(e, link.targetId)}
              >
                {link.text}
              </a>
            ))}
        </div>
      )}
    </nav>)
}

export default NavBar

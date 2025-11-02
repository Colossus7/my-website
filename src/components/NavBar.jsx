import React, {useEffect, useState} from 'react'
import {navLinks} from "../constants/index.js";

const NavBar = () => {
  const [scrolled,setScrolled] = useState(false); // when scroll to the part
  // that has bright background, the navbar should have black background so that it will not be hidden
  //(AKA shown off)
  useEffect(() => {
    const handleScroll = () => {
      const isScrolled = window.scrollY > 10;
      setScrolled(isScrolled);
    }
    window.addEventListener('scroll', handleScroll);

    return() => window.removeEventListener('scroll',handleScroll);
  }, []);



  return (
     //this is for enable scroll logic, since i
    // cannot find the bug, i keep it scroll
    // <header className={`navbar ${scrolled ? 'scrolled' : 'not-scrolled'}`}>
  <header className="navbar scrolled">
    <div className="inner">
        <a className="logo" href="#hero">
          Owen MP
        </a>

        <nav className="desktop">
          <ul>
            {
              navLinks.map(({link,name}) => (
                <li key={name} className="group">
                  <a href={link}>
                    <span>{name}</span>
                    <span className="underline"/>
                  </a>
                </li>
              ))
            }
          </ul>
        </nav>
      <a href ="#contact" className="contact-btn group">
      <div className="inner">
        <span>Contact Me!</span>
      </div>
      </a>

      </div>
    </header>
  )
}
export default NavBar

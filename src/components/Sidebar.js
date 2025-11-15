import React, { useState } from 'react';
import Logo from '../assets/images/logo.png';
import { useNavigate, useLocation } from 'react-router-dom';

function Sidebar() {
  const [show, setShow] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();

  const openMenu = (e) => {
    e.preventDefault();
    setShow(!show);
    document.body.classList.toggle("slide");
  };

  const closeMenu = () => {
    setShow(false);
    document.body.classList.remove("slide");
  };

  // Scroll to a section
  const scrollToSection = (id) => {
    closeMenu();
    if (location.pathname !== '/') {
      navigate('/', { replace: false });
      setTimeout(() => {
        document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
      }, 100); // wait for page to render
    } else {
      document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <>
      <a 
        href="/" 
        onClick={openMenu} 
        className={`js-oliven-nav-toggle oliven-nav-toggle${show ? ' active' : ''}`}
      >
        <i></i>
      </a>

      <aside id="oliven-aside" className={show ? "active" : ""}>
        <div className="oliven-logo">
          <a onClick={() => scrollToSection('header')}>
            <img src={Logo} alt="logo" />
            <span>Journey <small>of</small> Heart</span>
            <h6>15.11.2021</h6>
          </a>
        </div>

        <nav className="oliven-main-menu">
         <ul>
  <li style={{ cursor: 'pointer' }} onClick={() => scrollToSection('home')}>Home</li>
  <li style={{ cursor: 'pointer' }} onClick={() => scrollToSection('couple')}>Couple</li>
  <li style={{ cursor: 'pointer' }} onClick={() => scrollToSection('story')}>Our Story</li>
  <li style={{ cursor: 'pointer' }} onClick={() => scrollToSection('organization')}>Organization</li>
  <li style={{ cursor: 'pointer' }} onClick={() => scrollToSection('gallery')}>Gallery</li>
  <li style={{ cursor: 'pointer' }} onClick={() => scrollToSection('whenwhere')}>When & Where</li>
  <li style={{ cursor: 'pointer' }} onClick={() => scrollToSection('rsvp')}>R.S.V.P</li>
  <li>
    <a 
      style={{ cursor: 'pointer' }} 
      onClick={() => { closeMenu(); navigate('/register'); }}
    >
      Login
    </a>
  </li>
</ul>

        </nav>
      </aside>
    </>
  );
}

export default Sidebar;

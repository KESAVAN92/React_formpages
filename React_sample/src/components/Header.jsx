import React from 'react';
import { NavLink } from 'react-router-dom';

const Header = () => {
  return (
    <header>
      <nav>
        <NavLink to="/home" className={({ isActive }) => (isActive ? 'active' : '')}>Home</NavLink>
        <NavLink to="/about" className={({ isActive }) => (isActive ? 'active' : '')}>About Me</NavLink>
        <NavLink to="/form" className={({ isActive }) => (isActive ? 'active' : '')}>Form</NavLink>
      </nav>
    </header>
  );
};

export default Header;

import React from 'react'
import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import './Navbar.css';

// maybe the title should also link to the main page, per web custom
function Navbar() {
  return (
    <nav className="navbar">
      <p className="title">Buscador de usuarios</p>
      <div className="links">
        <Link to="/">Home</Link>
      </div>
    </nav>
  )
}

export default Navbar
import { useState } from 'react'
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import './App.css'
import Navbar from './components/Navbar';
import Home from './pages/Home';
import Detail from './pages/Detail';

function App() {
  return (
    <BrowserRouter>
      <div className="rootDiv">
        <Navbar />
        <Routes>
          <Route path="/"           element={<Home />} />
          <Route path="/user/:id"   element={<Detail />} />
          <Route path="/user/"   element={<p>Error 404. No hay nada aquí.</p>} />
        </Routes>
      </div>
    </BrowserRouter>
  )
}

export default App

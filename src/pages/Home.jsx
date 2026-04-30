import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import './Home.css';

function Home() {
  const [id, setId] = useState(1);
  const navigate = useNavigate();

  function handleSearch() {
    navigate(`/user/${id}`);   // navigate to /user/3, /user/7, etc
  }

  return (
    <div className="home">
      <p id="homeTitle">Búsqueda</p>
      <p id="homeExplanation">Elige un ID del 1 al 10 (inclusivo)</p>
      <input id="searchInput"
        type="number"
        min="1"
        max="10"
        value={id}
        onChange={(e) => setId(e.target.value)}
      />
      <button id="searchButton" onClick={handleSearch}>Buscar</button>
    </div>
  );
}

export default Home;

import { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import './Detail.css';

function Detail() {
  const { id } = useParams();
  const [user, setUser] = useState(null);

  // Return 404 if user doesn't input a number, or accesses a senseless /user/:something URL.
  // Doesn't catch /user/ (empty). That's handled on App.jsx.
  // Not sure if this is reachable through the text input as it only accepts numerics.
  if (isNaN(Number(id))) {
    return (
        <p>Error 404. No hay nada aquí.</p>
    )
  }

  // I should ideally make the URL a constant
  useEffect(() => {
    setUser("loading");
    fetch(`https://jsonplaceholder.typicode.com/users/${id}`)
      .then((response) => response.json())
      .then((data) => {
        if (!data || !data.id) { setUser("error") } // empty user
        else { setUser(data)}
      })
      .catch(() => { setUser("error") }) // connection or something else failed
  }, [id]);

  if (!user || user === "loading") {
    return (
        <p>Cargando...</p>
    )
  }

  // could disambiguate between error types but this will do for now.
  if (user === "error") {
    return (
        <p>Error. Puede que el usuario con ID {id} no exista, o que la conexión haya fallado.</p>
    )
  }

  return (
    <div className="detail">
      <p id="userName">{user.name}</p>
      <p id="userID">ID {user.id}</p>
      <ul id="otherUserDetails">
        <li>Email: {user.email}</li>
        <li>Ciudad: {user.address.city}</li>
        <li>Empresa: {user.company.name}</li>
      </ul>
    </div>
  );
}

export default Detail;

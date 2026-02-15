import React, { useState } from "react";

function GitHubUserSearch() {
  // Para el input del formulario
  const [username, setUsername] = useState("");
  // Para almacenar los datos del usuario
  const [userData, setUserData] = useState(null);
  // Para almacenar errores
  const [error, setError] = useState(null);

  // Maneja el envío del formulario
  const handleSubmit = async (e) => {
    e.preventDefault(); 
    setError(null); 
    setUserData(null); 

    if (!username) return; 

    try {
      const response = await fetch(`https://api.github.com/users/${username}`);
      if (!response.ok) {
        if (response.status === 404) {
          setError("Usuario no encontrado");
        } else {
          setError("Error al buscar el usuario");
        }
        return;
      }

      const data = await response.json();
      setUserData(data);
    
    // eslint-disable-next-line no-unused-vars
    } catch (err) {
      setError("Error de red");
    }
  };

  return (
    <div style={{ maxWidth: "400px", margin: "0 auto", fontFamily: "Arial" }}>
      <h2>Buscador de usuarios de GitHub</h2>
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Ingrese nombre de usuario"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          style={{ width: "100%", padding: "8px", marginBottom: "8px" }}
        />
        <button type="submit" style={{ width: "100%", padding: "8px" }}>
          Buscar
        </button>
      </form>
      
      {error && <p style={{ color: "red" }}>{error}</p>}

      {userData && (
        <div style={{ marginTop: "16px", textAlign: "center" }}>
          <img
            src={userData.avatar_url}
            alt={userData.login}
            style={{ width: "100px", borderRadius: "50%" }}
          />
          <h3>{userData.login}</h3>
          <a
            href={userData.html_url}
            target="_blank"
            rel="noopener noreferrer"
          >
            Ver perfil en GitHub
          </a>
        </div>
      )}
    </div>
  );
}

export default GitHubUserSearch;

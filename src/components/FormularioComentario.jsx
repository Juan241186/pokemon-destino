import { useState } from "react";

function FormularioComentario({ pokemon }) {
  const [usuario, setUsuario] = useState("");
  const [comentario, setComentario] = useState("");

  const guardarComentario = async () => {
    try {

    const respuesta = await fetch(
        "https://microservicio-comentarios.onrender.com/comentarios",
        {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                pokemon,
                usuario,
                comentario
            })
        }   
    );

      const datos = await respuesta.json();

      console.log(datos);

      alert("Comentario guardado correctamente");

      setUsuario("");
      setComentario("");

    } catch (error) {
      console.error(error);
      alert("Error al guardar");
    }
  };

  return (
    <div>
      <h3>Comentario sobre {pokemon}</h3>

      <input
        type="text"
        placeholder="Usuario"
        value={usuario}
        onChange={(e) => setUsuario(e.target.value)}
      />

      <br /><br />

      <textarea
        placeholder="Escribe tu comentario"
        value={comentario}
        onChange={(e) => setComentario(e.target.value)}
      />

      <br /><br />

      <button onClick={guardarComentario}>
        Guardar comentario
      </button>
    </div>
  );
}

export default FormularioComentario; 
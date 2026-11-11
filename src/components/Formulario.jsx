function Formulario({ respuestas, setRespuestas }) {
  return (
    <div>

      <h2>¿Qué te describe mejor?</h2>

      <select
        onChange={(e) =>
          setRespuestas({
            ...respuestas,
            personalidad: e.target.value
          })
        }
      >
        <option value="">Selecciona</option>
        <option value="valiente">Valiente</option>
        <option value="tranquilo">Tranquilo</option>
        <option value="inteligente">Inteligente</option>
        <option value="energetico">Energético</option>
      </select>

      <h2>¿Qué prefieres hacer?</h2>

      <select
        onChange={(e) =>
          setRespuestas({
            ...respuestas,
            actividad: e.target.value
          })
        }
      >
        <option value="">Selecciona</option>
        <option value="entrenar">Entrenar</option>
        <option value="explorar">Explorar</option>
        <option value="descansar">Descansar</option>
        <option value="competir">Competir</option>
      </select>

      <h2>¿Cómo enfrentas un desafío?</h2>

      <select
        onChange={(e) =>
          setRespuestas({
            ...respuestas,
            estrategia: e.target.value
          })
        }
      >
        <option value="">Selecciona</option>
        <option value="atacar">Atacar de frente</option>
        <option value="analizar">Analizar la situación</option>
        <option value="rapido">Actuar rápido</option>
        <option value="esperar">Esperar el momento adecuado</option>
      </select>

      <h2>¿Qué cualidad valoras más?</h2>

      <select
        onChange={(e) =>
          setRespuestas({
            ...respuestas,
            cualidad: e.target.value
          })
        }
      >
        <option value="">Selecciona</option>
        <option value="valentia">Valentía</option>
        <option value="inteligencia">Inteligencia</option>
        <option value="velocidad">Velocidad</option>
        <option value="lealtad">Lealtad</option>
      </select>

      <h2>¿Qué tipo de compañero prefieres?</h2>

      <select
        onChange={(e) =>
          setRespuestas({
            ...respuestas,
            companero: e.target.value
          })
        }
      >
        <option value="">Selecciona</option>
        <option value="fuerte">Fuerte</option>
        <option value="rapido">Rápido</option>
        <option value="protector">Protector</option>
        <option value="versatil">Versátil</option>
      </select>

    </div>
  );
}

export default Formulario;
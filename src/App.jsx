import { useState } from "react";

import Formulario from "./components/Formulario";
import CartaPokemon from "./components/CartaPokemon";

import { calcularPokemon } from "./lib/calcularPokemon";
import { pokemones } from "./data/pokemones";

import FormularioComentario from "./components/FormularioComentario";

import "./styles/App.css";

function App() {

  const [respuestas, setRespuestas] = useState({});
  const [resultado, setResultado] = useState(null);
  const [cargando, setCargando] = useState(false);

  const descubrirPokemon = () => {
    setCargando(true);

    setTimeout(() => {

      const pokemonId = calcularPokemon(respuestas);

      setResultado(
        pokemones[pokemonId]
      );

      setCargando(false);

    }, 2000);

};

    
  return (
    <div className="app">

      <audio
        src="/audio/pokemon-theme.mp3"
        controls
        loop
      />
      <h1>Pokédex del Destino</h1>

      <Formulario
        respuestas={respuestas}
        setRespuestas={setRespuestas}
      />

      <button onClick={descubrirPokemon}>
        Descubrir Pokémon
      </button>

      {cargando && (
        <p className="cargando">
          🔎 Buscando tu Pokémon...
        </p>
      )}

      {resultado && (
        <>
          <CartaPokemon pokemon={resultado} />
          <FormularioComentario pokemon={resultado.nombre} />
        </>
      )}
      
      <button onClick={() => {
        setResultado(null);
        setRespuestas({});
      }}>
        volver a intentar
      </button>
    

    <div className="equipo-pokemon">
      <img
        src="/pokemones.png"
        alt="Equipo Pokémon"
      />
    </div>


    </div>
  );
}

export default App;
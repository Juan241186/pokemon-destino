import "./CartaPokemon.css";

function CartaPokemon({ pokemon }) {

  const claseTipo =
    pokemon.tipo.toLowerCase();

  return (
    <div className="carta">

      <h2>{pokemon.nombre}</h2>

      <img
        src={pokemon.imagen}
        alt={pokemon.nombre}
      />

      <div className={`tipo ${claseTipo}`}>
        {pokemon.tipo}
      </div>

      <p>
        {pokemon.descripcion}
      </p>

    </div>
  );
}

export default CartaPokemon;
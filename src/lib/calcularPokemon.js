export function calcularPokemon(respuestas) {

  const puntos = {
    charizard: 0,
    arcanine: 0,
    typhlosion: 0,
    infernape: 0,

    blastoise: 0,
    gyarados: 0,
    vaporeon: 0,
    greninja: 0,

    venusaur: 0,
    sceptile: 0,
    leafeon: 0,
    decidueye: 0,

    pikachu: 0,
    luxray: 0,
    jolteon: 0,
    ampharos: 0
  };

  function sumar(pokemon, cantidad) {
    puntos[pokemon] += cantidad;
  }

  // PERSONALIDAD

  if (respuestas.personalidad === "valiente") {
    sumar("charizard", 4);
    sumar("luxray", 3);
    sumar("gyarados", 2);
    sumar("arcanine", 1);
  }

  if (respuestas.personalidad === "tranquilo") {
    sumar("leafeon", 4);
    sumar("vaporeon", 3);
    sumar("ampharos", 2);
    sumar("venusaur", 1);
  }

  if (respuestas.personalidad === "inteligente") {
    sumar("greninja", 4);
    sumar("blastoise", 3);
    sumar("decidueye", 2);
    sumar("venusaur", 1);
  }

  if (respuestas.personalidad === "energetico") {
    sumar("pikachu", 4);
    sumar("jolteon", 3);
    sumar("infernape", 2);
    sumar("typhlosion", 1);
  }

  // ACTIVIDAD

  if (respuestas.actividad === "entrenar") {
    sumar("infernape", 4);
    sumar("charizard", 3);
    sumar("luxray", 2);
    sumar("blastoise", 1);
  }

  if (respuestas.actividad === "explorar") {
    sumar("sceptile", 4);
    sumar("greninja", 3);
    sumar("decidueye", 2);
    sumar("pikachu", 1);
  }

  if (respuestas.actividad === "descansar") {
    sumar("vaporeon", 4);
    sumar("leafeon", 3);
    sumar("ampharos", 2);
    sumar("venusaur", 1);
  }

  if (respuestas.actividad === "competir") {
    sumar("jolteon", 4);
    sumar("gyarados", 3);
    sumar("arcanine", 2);
    sumar("infernape", 1);
  }

  // ESTRATEGIA

  if (respuestas.estrategia === "atacar") {
    sumar("charizard", 4);
    sumar("gyarados", 3);
    sumar("infernape", 2);
    sumar("luxray", 1);
  }

  if (respuestas.estrategia === "analizar") {
    sumar("blastoise", 4);
    sumar("decidueye", 3);
    sumar("greninja", 2);
    sumar("venusaur", 1);
  }

  if (respuestas.estrategia === "rapido") {
    sumar("jolteon", 4);
    sumar("pikachu", 3);
    sumar("sceptile", 2);
    sumar("typhlosion", 1);
  }

  if (respuestas.estrategia === "esperar") {
    sumar("leafeon", 4);
    sumar("ampharos", 3);
    sumar("vaporeon", 2);
    sumar("arcanine", 1);
  }

  // CUALIDAD

  if (respuestas.cualidad === "valentia") {
    sumar("luxray", 4);
    sumar("charizard", 3);
    sumar("arcanine", 2);
    sumar("gyarados", 1);
  }

  if (respuestas.cualidad === "inteligencia") {
    sumar("greninja", 4);
    sumar("blastoise", 3);
    sumar("decidueye", 2);
    sumar("venusaur", 1);
  }

  if (respuestas.cualidad === "velocidad") {
    sumar("jolteon", 4);
    sumar("sceptile", 3);
    sumar("pikachu", 2);
    sumar("typhlosion", 1);
  }

  if (respuestas.cualidad === "lealtad") {
    sumar("arcanine", 4);
    sumar("ampharos", 3);
    sumar("vaporeon", 2);
    sumar("leafeon", 1);
  }

  // COMPAÑERO

  if (respuestas.companero === "fuerte") {
    sumar("gyarados", 4);
    sumar("charizard", 3);
    sumar("blastoise", 2);
    sumar("venusaur", 1);
  }

  if (respuestas.companero === "rapido") {
    sumar("greninja", 4);
    sumar("jolteon", 3);
    sumar("sceptile", 2);
    sumar("infernape", 1);
  }

  if (respuestas.companero === "protector") {
    sumar("arcanine", 4);
    sumar("ampharos", 3);
    sumar("venusaur", 2);
    sumar("blastoise", 1);
  }

  if (respuestas.companero === "versatil") {
    sumar("pikachu", 4);
    sumar("typhlosion", 3);
    sumar("decidueye", 2);
    sumar("vaporeon", 1);
  }

  const mayor = Math.max(...Object.values(puntos));

  const empatados = Object.keys(puntos).filter(
    pokemon => puntos[pokemon] === mayor
  );

  return empatados[
    Math.floor(Math.random() * empatados.length)
  ];
}
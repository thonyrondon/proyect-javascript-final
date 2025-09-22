let jugadores = [];

const render = async () => {
  try {
    const respuesta = await axios.get("http://localhost:3000/jugadores");
    jugadores = respuesta.data;

    const recipiente = document.querySelector(".jugadores");
    let html = "";

    jugadores.forEach((jugador) => {
      html += `
        <div class="pintar">
          <h3>Nombre: ${jugador.nombre}</h3>
          <button onclick="agregarJugador(${jugador.id})">Agregar</button>
        </div>
      `;
    });

    recipiente.innerHTML = html;
  } catch (error) {
    console.error("Error al cargar los jugadores:", error);
  }
};

render();

document.getElementById("obtener-dato").addEventListener("click", async () => {
  const dato = document.getElementById("dato").value.trim().toLowerCase();

  try {
    const respuesta = await axios.get("http://localhost:3000/jugadores");
    const jugadores = respuesta.data;

    const jugadorFind = jugadores.find(
      (jugador) => jugador.nombre.toLowerCase() === dato
    );

    const contenedor = document.querySelector(".info-jugador");

    if (jugadorFind) {
      const contribucionesGol = jugadorFind.goles + jugadorFind.asistencias;
      contenedor.innerHTML = `
        <h3>${jugadorFind.nombre}</h3>
        <p><strong>Edad:</strong> ${jugadorFind.edad}</p>
        <p><strong>Posición:</strong> ${jugadorFind.posicion}</p>
        <p><strong>Equipo:</strong> ${jugadorFind.equipo}</p>
        <p><strong>Nacionalidad:</strong> ${jugadorFind.nacionalidad}</p>
        <p><strong>Goles:</strong> ${jugadorFind.goles}</p>
        <p><strong>Asistencias:</strong> ${jugadorFind.asistencias}</p>
        <p><strong>Contribuciones de gol:</strong> ${contribucionesGol}</p>
      `;

      localStorage.setItem("nombreDelJugador", JSON.stringify(jugadorFind));
    } else {
      contenedor.innerHTML = `<p>No se encontró ningún jugador con el nombre "${dato}".</p>`;
    }
  } catch (error) {
    console.error("Error al buscar jugador:", error);
  }
});

let resultado = JSON.parse(localStorage.getItem("resultado")) || [];

const agregarJugador = async (id) => {
  try {
    const respuesta = await axios.get(`http://localhost:3000/jugadores/${id}`);
    const jugadorEncontrado = respuesta.data;
    resultado.push(jugadorEncontrado);
    localStorage.setItem("resultado", JSON.stringify(resultado));
  } catch (error) {
    console.error("Error al agregar jugador:", error);
  }
};

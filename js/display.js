const catalogo = document.getElementById("catalogo");

const filmes = JSON.parse(localStorage.getItem("filmes")) || [];

const totalFilmes = document.getElementById("totalFilmes");
const totalMinutos = document.getElementById("totalMinutos");

totalFilmes.textContent = `Total de filmes: ${filmes.length}`;


const minutosAssistidos = filmes.reduce(
    (total, filme) => total + Number(filme.duracao),
    0
);

totalMinutos.textContent = `Total de minutos: ${minutosAssistidos}`;

if (filmes.length === 0) {
    catalogo.innerHTML = "<p>Nenhum filme cadastrado.</p>";
}

filmes.forEach((filme) => {
    const card = document.createElement("article");
    card.classList.add("card");

    card.innerHTML = `
        <img src="${filme.capa}" alt="Capa do filme ${filme.titulo}">
        <div class="card-content">
            <h3>${filme.titulo}</h3>
            <p><strong>Gênero:</strong> ${filme.genero}</p>
            <p><strong>Duração:</strong> ${filme.duracao} min</p>
            <iframe
                src="https://www.youtube.com/embed/${filme.trailerId}"
                title="Trailer de ${filme.titulo}"
                allowfullscreen>
            </iframe>
        </div>
    `;

    catalogo.appendChild(card);
});

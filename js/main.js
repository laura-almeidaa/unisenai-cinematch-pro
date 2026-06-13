class Filme {
    constructor(titulo, genero, duracao, capa, trailerId) {
        this.titulo = titulo;
        this.genero = genero;
        this.duracao = Number(duracao); 
        this.capa = capa;
        this.trailerId = trailerId;
    }
}

const form = document.getElementById("filmeForm");

form.addEventListener("submit", (event) => {
    event.preventDefault();

    const titulo = document.getElementById("titulo").value;
    const genero = document.getElementById("genero").value;
    const duracao = document.getElementById("duracao").value;
    const capa = document.getElementById("capa").value;
    const trailerId = document.getElementById("trailer").value;

    const filme = new Filme(titulo, genero, duracao, capa, trailerId);

    const filmes = JSON.parse(localStorage.getItem("filmes")) || [];
    filmes.push(filme);

    localStorage.setItem("filmes", JSON.stringify(filmes));

    alert("Filme cadastrado com sucesso!");
    form.reset();
});

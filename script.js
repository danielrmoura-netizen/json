function buscar() {
    var identificador = document.getElementById('valor').value;
    var encontrado = false;

    banco.forEach(pessoa => {
        if (identificador == pessoa.cpf) {
            encontrado = true;

            var linkSite = `<a href="${pessoa.link}" target="_blank">Visite o site</a>`;

            document.getElementById('imagem').innerHTML = pessoa.imagem;
            document.getElementById('nome').innerHTML = pessoa.nome;
            document.getElementById('sobrenome').innerHTML = pessoa.sobrenome;
            document.getElementById('cidade').innerHTML = pessoa.cidade;
            document.getElementById('pais').innerHTML = pessoa.pais;
            document.getElementById('link').innerHTML = linkSite;
        }
    });

    if (!encontrado) {
        document.getElementById('erro').innerHTML = "CPF não encontrado.";
    } else {
        document.getElementById('erro').innerHTML = "";
    }
}

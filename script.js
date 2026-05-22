

function pegarEntrada() {
    let entrada = document.getElementById("entrada").value
    let confentrada = document.getElementById("confentrada").value

    let parag = document.getElementById('paragrafo')


    if (entrada.length < 4 || confentrada.length < 4) {
        parag.textContent = "Senhas pequenas demais"
        parag.style.color = "yellow"
        return
    }
    if (entrada !== confentrada) {
        parag.textContent = "Senhas diferentes"
        parag.style.color = "red"

        return
    }

    parag.textContent = "Senhas iguais"
    parag.style.color = "green"

}


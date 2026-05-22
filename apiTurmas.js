const BASE_URL = 'https://turmasic.discloud.app'

async function getTurmas() {
    let nomeTurma = document.getElementById('nomeTurmaInput')
    try {
        const response = await fetch(`${BASE_URL}/turmas`, {
            method: 'POST',
            body: JSON.stringify({
                "nome": nomeTurma.value,
                "periodo": 4,
                "ano": 2026
            })
        })

        const data = await response.json()
        console.log(data)
    } catch (error) {
        console.error("Deu erro em algo: ", error)
    }
}

async function getAlunos() {
    try {
        const response = await fetch(`${BASE_URL}/alunos`)

        const data = await response.json()
        console.log(data)
    } catch (error) {
        console.error("Deu erro em algo: ", error)
    }
}

getTurmas()
getAlunos()
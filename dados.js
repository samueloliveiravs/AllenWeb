const alunos = [
    { nome: "ABSALÃO RESPLANDES DA SILVA NETO", cargo: "Desenvolvedor Front-end", nivel: "Júnior", salario: 3500 },
    { nome: "ADRIANO BATISTA DE CARVALHO", cargo: "Desenvolvedor Back-end", nivel: "Júnior", salario: 3800 },
    { nome: "ANA CLARA CARVALHO BATISTA", cargo: "QA Engineer", nivel: "Júnior", salario: 3200 },
    { nome: "ANTONIO EDUARDO PAIVA DE ALMEIDA", cargo: "Desenvolvedor Full Stack", nivel: "Pleno", salario: 7000 },
    { nome: "ANTONIO GUILHERME SANTOS DA SILVA", cargo: "DevOps Engineer", nivel: "Pleno", salario: 8000 },
    { nome: "ARTHUR BRITO CARVALHO", cargo: "Desenvolvedor Mobile", nivel: "Júnior", salario: 4000 },
    { nome: "ARTUR MORAIS SILVA", cargo: "Desenvolvedor Back-end", nivel: "Pleno", salario: 7500 },
    { nome: "BENEDITO ARAUJO DA SILVA NETO", cargo: "QA Engineer", nivel: "Pleno", salario: 6000 },
    { nome: "CAIUS VINÍCIUS ARAÚJO DE FARIAS", cargo: "Desenvolvedor Front-end", nivel: "Pleno", salario: 6800 },
    { nome: "CLIDENOR DE CARVALHO MOURA JÚNIOR", cargo: "Tech Lead", nivel: "Sênior", salario: 12000 },
    { nome: "EDUARDO CASTELO BRANCO LIMA", cargo: "Desenvolvedor Full Stack", nivel: "Júnior", salario: 4200 },
    { nome: "EDUARDO OLIVEIRA DOS SANTOS", cargo: "DevOps Engineer", nivel: "Sênior", salario: 13000 },
    { nome: "ENZO LACERDA DE SANTANA", cargo: "Desenvolvedor Mobile", nivel: "Pleno", salario: 7200 },
    { nome: "ERICK DANIEL PEREIRA BRITO", cargo: "Desenvolvedor Back-end", nivel: "Júnior", salario: 3700 },
    { nome: "GABRIEL KAUÃ BORGES DA SILVA", cargo: "Desenvolvedor Front-end", nivel: "Júnior", salario: 3400 },
    { nome: "GABRIEL MARQUES SOUSA", cargo: "QA Engineer", nivel: "Pleno", salario: 6100 },
    { nome: "GUILHERME DE MORAIS CUNHA RODRIGUES", cargo: "Desenvolvedor Full Stack", nivel: "Sênior", salario: 11000 },
    { nome: "ÍCARO MATOS CASTELO BRANCO", cargo: "DevOps Engineer", nivel: "Júnior", salario: 4500 },
    { nome: "ISAEL CANUTO DE CARVALHO NETO", cargo: "Desenvolvedor Back-end", nivel: "Pleno", salario: 7700 },
    { nome: "JOÃO MARCOS NOGUEIRA MAIA CAVALCANTI", cargo: "Tech Lead", nivel: "Sênior", salario: 12500 },
    { nome: "JOÃO PAULO MOURA SANTIAGO", cargo: "Desenvolvedor Mobile", nivel: "Júnior", salario: 3900 },
    { nome: "JOÃO PEDRO DE MORAES LIMA", cargo: "Desenvolvedor Front-end", nivel: "Pleno", salario: 6900 },
    { nome: "JOSÉ VICTOR DA CRUZ FÉLIX", cargo: "QA Engineer", nivel: "Júnior", salario: 3100 },
    { nome: "KAIK ARAÚJO CABRAL", cargo: "Desenvolvedor Back-end", nivel: "Sênior", salario: 10500 },
    { nome: "LUCAS ROCHA GUERRA", cargo: "Desenvolvedor Full Stack", nivel: "Pleno", salario: 7300 },
    { nome: "MURILO SOUZA DE ANDRADE", cargo: "DevOps Engineer", nivel: "Pleno", salario: 8200 },
    { nome: "PEDRO HENRIQUE DO NASCIMENTO LIMA", cargo: "Desenvolvedor Mobile", nivel: "Sênior", salario: 10800 },
    { nome: "PIETRO IASSEM ELIAS CORNÉLIO", cargo: "Desenvolvedor Front-end", nivel: "Sênior", salario: 10200 },
    { nome: "RENAN AUGUSTO DE MOURA CARVALHO", cargo: "QA Engineer", nivel: "Sênior", salario: 9000 },
    { nome: "RHUAN DOUGLAS MARTINS E SILVA", cargo: "Desenvolvedor Back-end", nivel: "Júnior", salario: 3600 },
    { nome: "SAMUEL EGSON MILHOMEM RODRIGUES", cargo: "Tech Lead", nivel: "Sênior", salario: 13000 },
    { nome: "VINICIUS GOMES DE OLIVEIRA", cargo: "Desenvolvedor Full Stack", nivel: "Júnior", salario: 4300 },
    { nome: "VÍTOR BITENCOURT DE ANDRADE", cargo: "DevOps Engineer", nivel: "Pleno", salario: 8100 },
    { nome: "YAN MAGNUM PINTO COÊLHO MODESTO", cargo: "Desenvolvedor Mobile", nivel: "Pleno", salario: 7400 },
];


// document.getElementById('btn').addEventListener('click', () => {
//     let lista = document.getElementById('lista')
//     lista.innerHTML = ""
//     alunos.forEach((aluno) => {
//         let li = document.createElement('li')

//         li.textContent = `Nome: ${aluno.nome} - Cargo: ${aluno.cargo} - Nível: ${aluno.nivel} - Salário: ${aluno.salario}`
//         lista.appendChild(li)
//     })
// })

const listaTarefas = []


function listarTarefas(){
    let lista = document.getElementById('lista')
    lista.innerHTML = ""
    alunos.forEach((aluno) => {
        let li = document.createElement('li')

        li.textContent = `Nome: ${aluno.nome} - Cargo: ${aluno.cargo} - Nível: ${aluno.nivel} - Salário: ${aluno.salario}`
        lista.appendChild(li)
    })
}

document.getElementById('btn').addEventListener('click', () => {
    let lista = document.getElementById('lista')
    lista.innerHTML = ''

    alunos.forEach((aluno) => {
        // criando o card
        let card = document.createElement('div')
        card.classList.add('card')

        // criando h3 para o nome
        let nome = document.createElement('h3')
        nome.textContent = aluno.nome

        // criando o p para o cargo
        let cargo = document.createElement('p')
        cargo.textContent = aluno.cargo

        // criando o rodapé
        let rodape = document.createElement('div')
        rodape.classList.add('rodape')

        // criando span para o salario
        let salario = document.createElement('span')
        salario.textContent = `R$ ${aluno.salario}`

        // criando span para o nivel de senioridade
        let badge = document.createElement('span')
        badge.textContent = aluno.nivel
        badge.classList.add('badge')

        // Montando o rodapé
        rodape.appendChild(salario)
        rodape.appendChild(badge)

        // montar o card
        card.appendChild(nome)
        card.appendChild(cargo)
        card.appendChild(rodape)

        // adicionando na lista
        lista.appendChild(card)
    })

    listarTarefas()
})
// let frutas = ['Melancia', 'Abacaxi', 'Morango']


// console.log(frutas[1]);

// frutas.push('Manga')
// console.log(frutas[3]);

// frutas.shift()
// frutas.unshift('Limão')
// frutas.pop()

// frutas.forEach((fruta) => console.log(fruta))

// let aluno = {
//     nome: "Josefina",
//     idade: 20,
//     curso: 'Engenharia'
// }

// console.log(aluno.nome)
// console.log(aluno.idade)
// console.log(aluno['curso'])
// aluno.email = "email@email"
// console.log(aluno['email'])


let aluno = {
    nome: "Josefina",
    idade: 20,
    curso: 'Engenharia'
}

let alunos = [
    {
        nome: "Josefina",
        idade: 20,
        curso: 'Engenharia'
    },

    {
        nome: "Leandro",
        idade: 28,
        curso: 'Direito'
    }
]

console.log(alunos[1].nome)

alunos.forEach((aluno)=>{
    console.log(aluno.nome)
    console.log(aluno.idade)
    console.log(aluno.curso)
})


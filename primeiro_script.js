function boasVindas(nome) {
    console.log(`Boas Vindas ao ICEV ${nome}`)
}

boasVindas("Josefina")
boasVindas("Heitor")
boasVindas(999)

const soma = (a, b)=>{
    return a + b
}

const multiplicar = (a, b) => a * b
const dividir = (x, y) => multiplicar(x, y) / soma(x, y)

console.log(dividir(8,9))
console.log(dividir(5,5))
console.log(soma(8,9))
console.log(multiplicar(8,9))
console.log(soma(4,3))
console.log(multiplicar(4,3))

setTimeout(()=>{
    console.log("Vai ser executado depois de 5 segundos")
    console.log(dividir(154, 746))
}, 5000)
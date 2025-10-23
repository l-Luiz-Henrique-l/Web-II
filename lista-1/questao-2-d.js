const n = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10]

somaPrimos = 0
for (let numero of n){
    if (numero % 2 != 0){
        primos = numero
        console.log("Número: " + primos)
        somaPrimos += primos
    }
}

console.log("A soma dos números primos é: " + somaPrimos)
const contaBancaria = {
    numeroConta: "123456",
    saldoAtual: 1111,

    depositar(valor){
        if (valor > 0){
            this.saldoAtual += valor
            console.log("O deposito foi feito com sucesso!")
        }
        else{
            console.log("Deu ruim")
        }
    },

    sacar(valor){
        if (valor > this.saldoAtual){
            console.log("O valor do saque é maior que o saldo atual")
        }
        else if (valor <= 0){
            console.log("O valor de saque não pode ser meno que zero")
        }
        else{
            this.saldoAtual -= valor
            console.log("Saque realizado com sucesso!")
        }
    }
}

console.log(contaBancaria.saldoAtual)
contaBancaria.depositar(123123)
console.log(contaBancaria.saldoAtual)
contaBancaria.sacar(18234)
console.log(contaBancaria.saldoAtual)
contaBancaria.sacar(100000000000000000000000)
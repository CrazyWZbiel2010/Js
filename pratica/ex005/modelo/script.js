const { useCallback } = require("react")

let numadd = document.getElementById('txtadd')
let lista = document.getElementById('tabela')
let res = document.getElementById('res')
let num = []

//função que verifica se esta entre 1 e 100
function isNumber(n){
    if(Number(n) >= 1 && Number(n) <= 100){
        return true
    }else{
        return false
    }
}

//função que verifica se está dentro do array
function inLista(n, l){
    if(l.indexOf(Number(n)) != -1){
        return true
    }else{
        return false
    }
}


//função que será chamada quando o usuario apertar o botão adicionar
function adicionar(){
    if(isNumber(numadd.value) && !inLista(numadd.value, num)){
        num.push(Number(numadd.value))
        let item = document.createElement('option')
        item.text = `Valor ${numadd.value} adicionado!`
        lista.appendChild(item)
        res.innerHTML = ``
        }else{
        alert('[ERRO] valor invalido ou adicinado na lista')
    }
    numadd.value = ''
    numadd.focus()
}

function Verificar(){
    if(num.length == 0){
        alert('[ERRO] Falta dados na lista acima!')
    }else{

        res.innerHTML = '<p>  </p>'
        let tot = num.length
        let maior = num[0]
        let menor = num[0]
        let soma = 0
        let media = 0
        for(let pos in num){
            soma += num[pos]
            if(num[pos] > maior)
                maior = num[pos]
            if(num[pos] < menor)
                menor = num[pos]
        }
        media = soma / tot
        res.innerHTML += `<p>o total de numeros cadastrados na lista é ${tot}!</p>`
        res.innerHTML += `<p>O maior numero da lista é ${maior} e o menor é ${menor}</p>`
        res.innerHTML += `<p> A soma de todos os valores é ${soma}`
        res.innerHTML += `<p> A media entre os valores é ${media}`
        

    }
}
function contar(){
    let ini = document.getElementById('txti')
    let fim = document.getElementById('txtf')
    let passo = document.getElementById('txtp')
    let resul = document.getElementById('res')

    if(ini.value.length == 0 || fim.value.length == 0 || passo.value.length == 0){
        alert('[erro] esta faltando dados!')
    }else{
        resul.innerHTML = 'Contando... '
        let i = Number(ini.value)
        let f = Number(fim.value)
        let p = Number(passo.value)
        if(f > i){
            if(p == 0){
            alert(`[Erro] Não é possivel fazer a contagem com o passo ${p}, vou considerar o passo como 1`)
            p = 1
            }
            for(i ; i <= f; i = i+p){
                resul.innerHTML += ` ${i }, \u{1F449}`
            }
        }else{
            if(p == 0){
                alert(`[Erro] Não é possivel fazer a contagem com o passo ${p}, vou considerar o passo como 1`)
                p = 1
            }
            for(i; f <= i; i = i - p){
                resul.innerHTML += ` ${i }, \u{1F449}	`
            }
        }
        resul.innerHTML += `\u{1F3C1}`
    }
}

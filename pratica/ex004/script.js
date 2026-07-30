function Clicar(){
    let num = document.getElementById('txtn')
    let tab = document.getElementById('seltab')

    if(num.value.length == 0){
        alert('[ERRO] Falta dados!')
    }else{
        let n = Number(num.value)
        let c = 1
        tab.innerHTML = ''
        for(c ; c <= 10; c++){
            let item = document.createElement('option')
            item.text = `${n} X ${c} = ${n*c}`
            tab.appendChild(item)
        }
    }
}
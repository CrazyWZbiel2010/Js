function clicar(){
    var msg = document.getElementById('msg')
    var saudação = document.getElementById('bomdia')
    var agora = new Date()
    var hora = agora.getHours()
    msg.innerHTML = `<p>Agora são ${hora} horas!</p>`

    if(hora < 12){
        bomdia.innerHTML = 'Bom Dia!'
    }else if(hora >= 12 && hora < 18){
        bomdia.innerHTML = 'Boa Tarde!'
    }else{
        saudação.innerHTML = 'Boa Noite!'
    }
}   
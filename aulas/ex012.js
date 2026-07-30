function ParImpar(n){
    if(n % 2 == 0){
        return 'Par'
    }else{
        return 'Impar'
    }
}
let n = ParImpar(3)
console.log(`O numero é ${n}`)
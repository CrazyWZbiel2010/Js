let amigo = {
    nome: "jose",
    sexo: "M",
    peso: 85.4,
    engordar(p=0){
        console.log(`Ando comendo oq? engordou mais ${p}`)
        this.peso += p
    }
}
console.log(amigo.peso)
amigo.engordar(10)
console.log(amigo.peso)